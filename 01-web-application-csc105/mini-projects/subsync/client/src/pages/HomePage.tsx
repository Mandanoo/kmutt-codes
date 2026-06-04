import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RenewalsTable } from "../components/RenewalsTable";
import { WarningBanner } from "../components/WarningBanner";
import ZubiAnimation from "../components/ZubiAnimation";
import {
      getSplitPaymentsRequest,
      getSubscriptionsRequest,
      type ApiSplitPayment,
      type ApiSubscription,
} from "../lib/api";
import { convertCurrency, formatAmountInCurrency, normalizeCurrency } from "../lib/currency";
import { getHomePageRenewalsPreview } from "../lib/homepageRenewals";
import { formatCurrency, getAverageMonthlyCost } from "../lib/subscriptions";

type HomePageProps = {
      preferredCurrency?: string;
};

type Metric = {
      label: string;
      value: string;
      tone: "default" | "cyan" | "violet";
};

type Renewal = {
      service: string;
      cost: string;
      costNote: string;
      nextBilling: string;
      billingNote: string;
      daysUntilBilling: number;
      status: string;
      tone: "amber" | "green" | "violet" | "coral";
};

type SplitPayment = {
      service: string;
      members: string;
      share: string;
      amount: string;
      tone: "green" | "amber";
      state: string;
};

const metricToneClass = {
      default: "text-white",
      cyan: "text-accent-cyan",
      violet: "text-accent-violet"
} as const;

function startOfToday(): Date {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      return date;
}

function daysBetween(from: Date, to: Date): number {
      const msPerDay = 1000 * 60 * 60 * 24;
      return Math.max(0, Math.round((to.getTime() - from.getTime()) / msPerDay));
}

function formatBillingNote(daysUntil: number): string {
      if (daysUntil <= 0) return "today";
      if (daysUntil === 1) return "1 day";
      if (daysUntil < 14) return `${daysUntil} days`;
      if (daysUntil < 60) {
            const weeks = Math.round(daysUntil / 7);
            return `${weeks} week${weeks === 1 ? "" : "s"}`;
      }
      const months = Math.round(daysUntil / 30);
      return `${months} month${months === 1 ? "" : "s"}`;
}

function formatNextBillingLabel(date: Date): string {
      return date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
}

function deriveStatus(sub: ApiSubscription): { status: string; tone: Renewal["tone"] } {
      if (sub.status === "TRIAL") return { status: "TRIAL", tone: "amber" };
      if (sub.status === "PAUSED") return { status: "PAUSED", tone: "coral" };
      if (sub.status === "CANCELLED") return { status: "CANCELLED", tone: "coral" };
      if (sub.isAutoPay) return { status: "AUTO PAY", tone: "green" };
      return { status: "ACTIVE", tone: "green" };
}

function deriveCostNote(sub: ApiSubscription): string {
      if (sub.status === "TRIAL") return "after trial";
      return sub.billingCycle.toLowerCase();
}

function mapApiSplitPaymentToDisplay(item: ApiSplitPayment, preferredCurrency?: string): SplitPayment {
      const amount = item.yourShareCents / 100;
      return {
            service: item.appName,
            members: `${item.paidMembers}/${item.totalMembers} members`,
            share: "Your share",
            amount: formatAmountInCurrency(amount, item.currency, preferredCurrency),
            tone: item.status === "PAID" ? "green" : "amber",
            state: item.status,
      };
}

function mapApiSubscriptionToRenewal(sub: ApiSubscription, preferredCurrency?: string): Renewal {
      const cost = sub.priceCents / 100;
      const nextBillingDate = new Date(sub.nextBillingDate);
      const daysUntilBilling = daysBetween(startOfToday(), nextBillingDate);
      const { status, tone } = deriveStatus(sub);

      return {
            service: sub.appName,
            cost: formatAmountInCurrency(cost, sub.currency, preferredCurrency),
            costNote: deriveCostNote(sub),
            nextBilling: formatNextBillingLabel(nextBillingDate),
            billingNote: formatBillingNote(daysUntilBilling),
            daysUntilBilling,
            status,
            tone,
      };
}

function HomePage({ preferredCurrency }: HomePageProps) {
      const navigate = useNavigate();
      const [subscriptions, setSubscriptions] = useState<ApiSubscription[]>([]);
      const [splitPayments, setSplitPayments] = useState<ApiSplitPayment[]>([]);
      const [isLoading, setIsLoading] = useState(true);
      const [loadError, setLoadError] = useState("");

      useEffect(() => {
            let isMounted = true;

            getSubscriptionsRequest({ includeShared: true })
                  .then((items) => {
                        if (!isMounted) return;
                        setSubscriptions(items);
                        setLoadError("");
                  })
                  .catch((err) => {
                        if (!isMounted) return;
                        setLoadError(err instanceof Error ? err.message : "Failed to load subscriptions");
                  })
                  .finally(() => {
                        if (isMounted) setIsLoading(false);
                  });

            getSplitPaymentsRequest()
                  .then((items) => {
                        if (!isMounted) return;
                        setSplitPayments(items);
                  })
                  .catch(() => {
                        if (!isMounted) return;
                        setSplitPayments([]);
                  });

            return () => {
                  isMounted = false;
            };
      }, []);

      const splitPaymentItems = useMemo(
            () => splitPayments.map((payment) => mapApiSplitPaymentToDisplay(payment, preferredCurrency)),
            [splitPayments, preferredCurrency]
      );
      const visibleSplitPaymentItems = splitPaymentItems.slice(0, 3);
      const hasMoreSplitPayments = splitPaymentItems.length > visibleSplitPaymentItems.length;

      const splitPaymentSummary = useMemo(
            () =>
                  splitPayments.reduce(
                        (summary, payment) => {
                              const amount = payment.yourShareCents / 100;
                              const convertedAmount = convertCurrency(amount, payment.currency, preferredCurrency);
                              if (payment.status === "PAID") {
                                    return { ...summary, paid: summary.paid + convertedAmount };
                              }

                              return { ...summary, pending: summary.pending + convertedAmount };
                        },
                        { pending: 0, paid: 0 }
                  ),
            [splitPayments, preferredCurrency]
      );
      const preferredCurrencyLabel = normalizeCurrency(preferredCurrency);

      const renewals = useMemo(
            () => {
                  const splitPaymentSubscriptionIds = new Set(
                        splitPayments.map((payment) => payment.subscriptionId)
                  );

                  return subscriptions
                        .filter((sub) => sub.status === "ACTIVE" || sub.status === "TRIAL")
                        .filter((sub) => !splitPaymentSubscriptionIds.has(sub.id))
                        .map((sub) => mapApiSubscriptionToRenewal(sub, preferredCurrency))
                        .sort((a, b) => a.daysUntilBilling - b.daysUntilBilling);
            },
            [subscriptions, splitPayments, preferredCurrency]
      );
      const renewalPreview = useMemo(
            () => getHomePageRenewalsPreview(renewals),
            [renewals]
      );

      const metrics: Metric[] = useMemo(() => {
            const active = subscriptions.filter((s) => s.status === "ACTIVE").length;
            const trials = subscriptions.filter((s) => s.status === "TRIAL").length;
            return [
                  { label: "Active", value: String(active), tone: "default" },
                  { label: "Trials", value: String(trials), tone: "cyan" },
                  { label: "Splits", value: String(splitPayments.length), tone: "violet" },
            ];
      }, [subscriptions, splitPayments]);

      const monthlyTotal = useMemo(
            () => getAverageMonthlyCost(subscriptions, splitPayments, preferredCurrency),
            [subscriptions, splitPayments, preferredCurrency]
      );

      return (
            <div className="relative min-h-screen overflow-hidden text-white animate-fade-in-page">
                  <main className="relative mx-auto max-w-[1200px] px-12 pb-14 pt-8 sm:px-10 sm:pb-16 sm:pt-12 lg:px-8">
                        <section className="flex flex-col items-center">
                              <ZubiAnimation />
                              <WarningBanner />
                        </section>

                        <section className="mt-10 flex flex-col gap-6 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
                              <div className="w-full text-center lg:w-auto lg:text-left">
                                    <p className="font-display text-base uppercase tracking-[0.18em] text-slate-200/70 sm:text-[1.35rem]">
                                          Average Monthly Total
                                    </p>

                                    <div className="mt-3 flex flex-wrap items-end justify-center gap-2 sm:mt-5 sm:gap-6 lg:justify-start">
                                          <span className="font-display text-[3rem] leading-none text-white sm:text-[4.6rem]">{formatCurrency(monthlyTotal)}</span>
                                          <span className="pb-1 font-display text-lg uppercase text-slate-300/80 sm:pb-3 sm:text-[1.9rem]">
                                                {preferredCurrencyLabel}/month
                                          </span>
                                    </div>
                              </div>

                              <div className="grid w-full grid-cols-3 overflow-hidden rounded-[20px] sm:mx-auto sm:w-auto lg:mx-0">
                                    {metrics.map((metric, index) => (
                                          <div
                                                key={metric.label}
                                                className={`px-4 py-4 text-center sm:min-w-[112px] sm:px-5 sm:py-3 ${
                                                      index < metrics.length - 1 ? "border-r border-white" : ""
                                                }`}
                                          >
                                                <div className="font-display text-sm tracking-[0.1em] text-slate-200/85 sm:text-[1.2rem]">{metric.label}</div>
                                                <div className={`mt-2 font-display text-[1.5rem] font-bold sm:text-[2.4rem] ${metricToneClass[metric.tone]}`}>
                                                      {metric.value}
                                                </div>
                                          </div>
                                    ))}
                              </div>
                        </section>

                        <section className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.35fr)_340px] lg:items-start lg:gap-10">
                              <div className="min-w-0">
                                    <h2 className="font-display text-[1.7rem] leading-tight tracking-[0.06em] text-white sm:text-[2.45rem]">
                                          Upcoming Renewals
                                    </h2>

                                    <div className="mt-5">
                                          {loadError ? (
                                                <div className="rounded-2xl border border-red-300/50 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                                                      {loadError}
                                                </div>
                                          ) : isLoading ? (
                                                <div className="rounded-2xl border border-white/10 bg-[#132843] px-4 py-8 text-center text-sm text-slate-300">
                                                      Loading subscriptions...
                                                </div>
                                          ) : renewals.length === 0 ? (
                                                <div className="rounded-2xl border border-white/10 bg-[#132843] px-4 py-8 text-center text-sm text-slate-300">
                                                      No upcoming renewals.
                                                </div>
                                          ) : (
                                                <>
                                                      <RenewalsTable renewals={renewalPreview.visibleRenewals} />

                                                      {renewalPreview.hasMoreRenewals ? (
                                                            <div className="mt-3 flex justify-end">
                                                                  <button
                                                                        type="button"
                                                                        onClick={() => navigate("/subscriptions")}
                                                                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1f36]/80 px-4 py-2 text-sm font-semibold text-accent-cyan transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent-cyan/60 sm:text-base"
                                                                  >
                                                                        See all {renewalPreview.totalRenewalCount} subscriptions
                                                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                                                  </button>
                                                            </div>
                                                      ) : null}
                                                </>
                                          )}
                                    </div>
                              </div>

                              <aside className="w-full">
                                    <h2 className="font-display text-[1.7rem] leading-tight tracking-[0.06em] text-white sm:text-[2.45rem]">
                                          Split Payments
                                    </h2>
                                    <div className="mt-5">
                                          {splitPaymentItems.length === 0 ? (
                                                <div className="rounded-2xl border border-white/10 bg-[#132843] px-4 py-8 text-center text-sm text-slate-300">
                                                      No split payments yet.
                                                </div>
                                          ) : (
                                                <div className="rounded-2xl border border-white/15 bg-[#0d1f36]/80 px-5 py-5 shadow-soft backdrop-blur-xl sm:px-6">
                                                      <div className="space-y-2 font-display text-[1.1rem] tracking-[0.04em] text-slate-200 sm:text-[1.25rem]">
                                                            <div className="flex items-center justify-between gap-4">
                                                                  <span>You owe</span>
                                                                  <span className="text-accent-amber">{formatCurrency(splitPaymentSummary.pending)} {preferredCurrencyLabel}</span>
                                                            </div>
                                                            <div className="flex items-center justify-between gap-4">
                                                                  <span>Paid</span>
                                                                  <span className="text-accent-lime">{formatCurrency(splitPaymentSummary.paid)} {preferredCurrencyLabel}</span>
                                                            </div>
                                                      </div>

                                                      <div className="my-4 h-px bg-white/20" />

                                                      <div className="space-y-1.5">
                                                            {visibleSplitPaymentItems.map((item) => (
                                                                  <button
                                                                        key={`${item.service}-${item.amount}`}
                                                                        type="button"
                                                                        onClick={() => navigate("/split-pay")}
                                                                        className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-white/5"
                                                                  >
                                                                        <span className="truncate text-sm font-semibold text-white sm:text-base">{item.service}</span>
                                                                        <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.08em] ${item.tone === "green" ? "bg-[#2C9A68]/20 text-accent-lime" : "bg-[#B59B28]/20 text-accent-amber"}`}>
                                                                              {item.state}
                                                                        </span>
                                                                        <span className="whitespace-nowrap text-sm font-semibold text-slate-100 sm:text-base">
                                                                              {item.amount} →
                                                                        </span>
                                                                  </button>
                                                            ))}
                                                      </div>

                                                      {hasMoreSplitPayments ? (
                                                            <>
                                                                  <div className="my-4 h-px bg-white/20" />
                                                                  <button
                                                                        type="button"
                                                                        onClick={() => navigate("/split-pay")}
                                                                        className="w-full rounded-xl px-2 py-2 text-left text-sm font-semibold text-accent-cyan transition hover:bg-white/5 sm:text-base"
                                                                  >
                                                                        See all {splitPaymentItems.length} splits →
                                                                  </button>
                                                            </>
                                                      ) : null}
                                                </div>
                                          )}
                                    </div>
                              </aside>
                        </section>
                  </main>
            </div>
      );
}

export default HomePage;
