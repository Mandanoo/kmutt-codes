export const SUPPORTED_CURRENCIES = ["THB", "MMK", "IDR", "USD"] as const;

export type SupportedCurrency = (typeof SUPPORTED_CURRENCIES)[number];

const THB_PER_UNIT: Record<SupportedCurrency, number> = {
  THB: 1,
  USD: 31,
  MMK: 1 / 135,
  IDR: 1 / 500,
};

export const currencyOptions = [
  { label: "Baht (THB)", value: "THB" },
  { label: "Kyat (MMK)", value: "MMK" },
  { label: "Rupiah (IDR)", value: "IDR" },
  { label: "US Dollar (USD)", value: "USD" },
];

export function normalizeCurrency(value?: string | null): SupportedCurrency {
  const normalized = value?.trim().toUpperCase();
  return SUPPORTED_CURRENCIES.includes(normalized as SupportedCurrency)
    ? (normalized as SupportedCurrency)
    : "THB";
}

export function formatAmountWithCurrency(value: number, currency?: string | null) {
  const rounded = Math.round(value * 100) / 100;
  return `${rounded.toFixed(2)} ${normalizeCurrency(currency)}`;
}

export function convertCurrency(
  amount: number,
  fromCurrency?: string | null,
  toCurrency?: string | null
) {
  const from = normalizeCurrency(fromCurrency);
  const to = normalizeCurrency(toCurrency);
  const amountInThb = amount * THB_PER_UNIT[from];

  return amountInThb / THB_PER_UNIT[to];
}

export function formatAmountInCurrency(
  amount: number,
  fromCurrency?: string | null,
  preferredCurrency?: string | null
) {
  return formatAmountWithCurrency(
    convertCurrency(amount, fromCurrency, preferredCurrency),
    preferredCurrency
  );
}
