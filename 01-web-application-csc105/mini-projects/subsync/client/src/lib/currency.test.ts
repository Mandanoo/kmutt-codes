import assert from "node:assert/strict";
import test from "node:test";

import { convertCurrency } from "./currency";
import { getAverageMonthlyCost, getConvertedTotalMonthlySpend } from "./subscriptions";

test("convertCurrency converts USD to THB using the fixed project rate", () => {
  assert.equal(convertCurrency(10, "USD", "THB"), 310);
});

test("convertCurrency converts THB to USD using the fixed project rate", () => {
  assert.equal(convertCurrency(310, "THB", "USD"), 10);
});

test("convertCurrency converts MMK to THB using the fixed project rate", () => {
  assert.equal(convertCurrency(60, "MMK", "THB"), 1);
});

test("convertCurrency converts IDR to THB using the fixed project rate", () => {
  assert.equal(convertCurrency(500, "IDR", "THB"), 1);
});

test("getConvertedTotalMonthlySpend sums mixed currencies into one preferred currency", () => {
  const total = getConvertedTotalMonthlySpend(
    [
      { monthlyCost: 10, currency: "USD" },
      { monthlyCost: 60, currency: "MMK" },
      { monthlyCost: 500, currency: "IDR" },
    ],
    "THB"
  );

  assert.equal(total, 312);
});

test("getAverageMonthlyCost normalizes split shares by billing cycle", () => {
  const total = getAverageMonthlyCost(
    [
      {
        id: 1,
        priceCents: 12000,
        currency: "THB",
        billingCycle: "YEARLY",
        status: "ACTIVE",
      },
      {
        id: 2,
        priceCents: 9000,
        currency: "THB",
        billingCycle: "QUARTERLY",
        status: "ACTIVE",
      },
    ],
    [{ subscriptionId: 2, yourShareCents: 4500, currency: "THB" }],
    "THB"
  );

  assert.equal(total, 25);
});
