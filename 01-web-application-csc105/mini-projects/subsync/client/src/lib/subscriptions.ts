import { convertCurrency } from "./currency";

export function calculateMonthlyCost(cost: number, billingCycle: string) {
  const normalized = billingCycle.trim().toLowerCase();

  if (normalized === "monthly") {
    return cost;
  }

  if (normalized === "quarterly") {
    return cost / 3;
  }

  if (normalized === "yearly" || normalized === "annually") {
    return cost / 12;
  }

  if (normalized === "weekly") {
    return (cost * 52) / 12;
  }

  return cost;
}

export function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}

export function formatCurrency(value: number) {
  return roundCurrency(value).toFixed(2);
}

export function getTotalMonthlySpend(items: { monthlyCost: number }[]) {
  return roundCurrency(items.reduce((sum, item) => sum + item.monthlyCost, 0));
}

export function getConvertedTotalMonthlySpend(
  items: Array<{ monthlyCost: number; currency?: string | null }>,
  preferredCurrency?: string | null
) {
  return roundCurrency(
    items.reduce(
      (sum, item) => sum + convertCurrency(item.monthlyCost, item.currency, preferredCurrency),
      0
    )
  );
}

type MonthlyTotalSubscription = {
  id: number;
  priceCents?: number;
  monthlyCost?: number;
  currency?: string | null;
  billingCycle: string;
  status?: string | null;
};

type MonthlyTotalSplitPayment = {
  subscriptionId: number;
  yourShareCents: number;
  currency?: string | null;
};

function isBillableSubscription(subscription: MonthlyTotalSubscription) {
  return !subscription.status || subscription.status === "ACTIVE" || subscription.status === "TRIAL";
}

function getSubscriptionMonthlyAmount(subscription: MonthlyTotalSubscription) {
  if (typeof subscription.monthlyCost === "number") {
    return subscription.monthlyCost;
  }

  return calculateMonthlyCost((subscription.priceCents ?? 0) / 100, subscription.billingCycle);
}

export function getAverageMonthlyCost(
  subscriptions: MonthlyTotalSubscription[],
  splitPayments: MonthlyTotalSplitPayment[],
  preferredCurrency?: string | null
) {
  const splitPaymentBySubscriptionId = new Map(
    splitPayments.map((payment) => [payment.subscriptionId, payment])
  );

  return roundCurrency(
    subscriptions
      .filter(isBillableSubscription)
      .reduce((sum, subscription) => {
        const splitPayment = splitPaymentBySubscriptionId.get(subscription.id);

        if (splitPayment) {
          const monthlyShare = calculateMonthlyCost(
            splitPayment.yourShareCents / 100,
            subscription.billingCycle
          );
          return sum + convertCurrency(monthlyShare, splitPayment.currency, preferredCurrency);
        }

        return (
          sum +
          convertCurrency(
            getSubscriptionMonthlyAmount(subscription),
            subscription.currency,
            preferredCurrency
          )
        );
      }, 0)
  );
}
