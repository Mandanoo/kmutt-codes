import { useEffect, useState } from "react";
import SubRecords, { type Subscription } from "../components/SubRecords";
import { calculateMonthlyCost, formatCurrency, getAverageMonthlyCost, roundCurrency } from "../lib/subscriptions";
import { getSplitPaymentsRequest, getSubscriptionsRequest, type ApiSplitPayment, type ApiSubscription } from "../lib/api";
import { convertCurrency, normalizeCurrency } from "../lib/currency";
import { Info } from "lucide-react";

type SubscriptionsPageProps = {
  preferredCurrency?: string;
};

function formatDisplayDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear());
  return `${day}/${month}/${year}`;
}

function getSubscriptionBadges(subscription: ApiSubscription) {
  const badges: Subscription["badges"] = [];

  if (subscription.isAutoPay) {
    badges.push("AUTO PAY");
  }

  if (subscription.status === "TRIAL") {
    badges.push("FREE TRIAL");
  }

  if (subscription.usageMode === "STUDY") {
    badges.push("STUDY");
  }

  if (subscription.usageMode === "PLAY") {
    badges.push("PLAY");
  }

  return badges;
}

function mapApiSubscription(subscription: ApiSubscription): Subscription {
  const cost = subscription.priceCents / 100;

  return {
    id: subscription.id,
    name: subscription.appName,
    category: subscription.category?.name ?? "Others",
    billingCycle: subscription.billingCycle,
    customIntervalUnit: subscription.customIntervalUnit,
    customIntervalValue: subscription.customIntervalValue,
    cost,
    currency: normalizeCurrency(subscription.currency),
    monthlyCost: roundCurrency(calculateMonthlyCost(cost, subscription.billingCycle)),
    startDate: formatDisplayDate(subscription.startDate),
    endDate: formatDisplayDate(subscription.nextBillingDate),
    badges: getSubscriptionBadges(subscription),
  };
}

function getOverlapNotice(items: Subscription[], preferredCurrency?: string) {
  const grouped = items.reduce<Record<string, Subscription[]>>((accumulator, item) => {
    const key = item.category.trim() || "Others";
    accumulator[key] = [...(accumulator[key] ?? []), item];
    return accumulator;
  }, {});

  const overlaps = Object.entries(grouped)
    .filter(([, subscriptions]) => subscriptions.length > 1)
    .sort((left, right) => right[1].length - left[1].length);

  if (overlaps.length === 0) {
    return null;
  }

  const [category, subscriptions] = overlaps[0];
  const names = subscriptions.map((item) => item.name);
  const savings = Math.max(
    ...subscriptions.map((item) => convertCurrency(item.monthlyCost, item.currency, preferredCurrency))
  );
  const countLabel = subscriptions.length === 2 ? "2 subscriptions" : `${subscriptions.length} subscriptions`;
  const currencyLabel = normalizeCurrency(preferredCurrency);

  return {
    title: "OVERLAP DETECTED",
    description: `You have ${countLabel} in ${category} (${names.join(" + ")}). Consider cancelling one to save ${formatCurrency(savings)} ${currencyLabel}/month.`,
  };
}

function SubscriptionsPage({ preferredCurrency }: SubscriptionsPageProps) {
  const headingText = "Your average monthly total is...";
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [totalSubscriptions, setTotalSubscriptions] = useState<ApiSubscription[]>([]);
  const [splitPayments, setSplitPayments] = useState<ApiSplitPayment[]>([]);
  const totalCurrencyLabel = normalizeCurrency(preferredCurrency);
  const [typedHeading, setTypedHeading] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const totalMonthlySpend = getAverageMonthlyCost(totalSubscriptions, splitPayments, preferredCurrency);
  const overlapNotice = getOverlapNotice(subscriptions, preferredCurrency);

  useEffect(() => {
    let currentIndex = 0;

    const headingTimer = setInterval(() => {
      currentIndex += 1;
      setTypedHeading(headingText.slice(0, currentIndex));

      if (currentIndex >= headingText.length) {
        clearInterval(headingTimer);
      }
    }, 40);

    return () => clearInterval(headingTimer);
  }, [headingText]);

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      getSubscriptionsRequest({ includeShared: true }),
      getSplitPaymentsRequest(),
    ])
      .then(([items, splitPayments]) => {
        if (!isMounted) return;
        const splitSubscriptionIds = new Set(splitPayments.map((payment) => payment.subscriptionId));
        const visibleSubscriptions = items
            .filter((subscription) => !splitSubscriptionIds.has(subscription.id))
            .map(mapApiSubscription);
        setSubscriptions(visibleSubscriptions);
        setTotalSubscriptions(items);
        setSplitPayments(splitPayments);
        setLoadError("");
      })
      .catch((err) => {
        if (!isMounted) return;
        setLoadError(err instanceof Error ? err.message : "Failed to load subscriptions");
        setTotalSubscriptions([]);
        setSplitPayments([]);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [preferredCurrency]);

  function handleItemsChange(nextItems: Subscription[]) {
    setSubscriptions(nextItems);
    setTotalSubscriptions((currentSubscriptions) => {
      const splitSubscriptionIds = new Set(splitPayments.map((payment) => payment.subscriptionId));
      const visibleSubscriptionIds = new Set(nextItems.map((item) => item.id));

      return currentSubscriptions.filter(
        (subscription) =>
          splitSubscriptionIds.has(subscription.id) || visibleSubscriptionIds.has(subscription.id)
      );
    });
  }

  return (
    <div className="min-h-screen bg-[#1E3A5F] px-12 pb-14 pt-10 text-white sm:px-8 sm:pb-16 sm:pt-14 lg:px-12">
      <div className="mx-auto w-full max-w-[1350px]">
        <section className="flex flex-col gap-4 px-3 sm:gap-5 sm:px-10 lg:px-24 xl:px-36">
          <div>
            <h1 className="font-['JetBrains_Mono'] text-[2rem] leading-tight sm:text-[2rem] md:text-[2.2rem] lg:text-[2.4rem]">
              {typedHeading.includes("average") ? (
                <>
                  {typedHeading.split("average")[0]}
                  <i>average</i>
                  {typedHeading.slice(typedHeading.indexOf("average") + "average".length)}
                </>
              ) : (
                typedHeading
              )}
              <span className="animate-pulse opacity-70">|</span>
            </h1>
          </div>

          <div className="grid w-full grid-cols-[auto_auto] items-end justify-end gap-x-2 self-start sm:w-auto sm:gap-x-3 sm:self-end">
            <span className="font-display text-[2.8rem] leading-none text-white sm:text-[4rem] md:text-[4.4rem] lg:text-[4.6rem] xl:text-[5.3rem]">
              {formatCurrency(totalMonthlySpend)}
            </span>
            <span className="whitespace-nowrap pb-1.5 font-display text-base font-semibold uppercase tracking-[0.04em] text-white/95 sm:pb-2 sm:text-xl md:text-2xl lg:pb-3 lg:text-[1.7rem]">
              {totalCurrencyLabel}/month
            </span>
          </div>
        </section>

        <div className="mt-8">
          {loadError ? (
            <div className="mx-3 mb-6 rounded-2xl border border-red-300/50 bg-red-500/10 px-4 py-3 text-sm text-red-100 sm:mx-10 lg:mx-24 xl:mx-36">
              {loadError}
            </div>
          ) : null}

          {isLoading ? (
            <div className="mx-3 mb-6 rounded-2xl border border-white/10 bg-[#132843] px-4 py-8 text-center text-sm text-slate-300 sm:mx-10 lg:mx-24 xl:mx-36">
              Loading subscriptions...
            </div>
          ) : null}

          {overlapNotice && (
            <section className="mx-3 mb-6 mt-6 rounded-[20px] border border-amber-300 bg-amber-300/10 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_30px_rgba(0,0,0,0.18)] sm:mx-10 sm:px-4 sm:py-4 lg:mx-24 xl:mx-36">
              <div className="flex items-start gap-2 p-1 sm:gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-300/12 ring-1 ring-amber-200/30">
                  <Info className="h-5 w-5 text-amber-200" strokeWidth={2.1} />
                </div>

                <div className="pt-1">
                  <h2 className="font-['JetBrains_Mono'] text-[0.85rem] font-semibold uppercase leading-none text-white sm:text-[0.98rem] md:text-[1.05rem] lg:text-[1.12rem]">
                    {overlapNotice.title}
                  </h2>
                  <p className="mt-1.5 max-w-[760px] text-[0.72rem] leading-5 text-slate-300 sm:text-[0.84rem] sm:leading-6 md:text-[0.9rem] lg:text-[1rem]">
                    {overlapNotice.description}
                  </p>
                </div>
              </div>
            </section>
          )}

          <SubRecords
            items={subscriptions}
            preferredCurrency={preferredCurrency}
            onItemsChange={handleItemsChange}
            className="px-3 sm:px-10 lg:px-24 xl:px-36"
          />
        </div>
      </div>
    </div>
  );
}

export default SubscriptionsPage;
