const FORM_DATE_PATTERN = /^(\d{2})\s-\s(\d{2})\s-\s(\d{4})$/;

export function formDateToIso(value: string): string | null {
    const match = value.match(FORM_DATE_PATTERN);
    if (!match) return null;

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
    ) {
        return null;
    }
    return date.toISOString();
}

export function mapBillingCycle(value: string): {
    billingCycle: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "CUSTOM";
    customIntervalUnit?: "DAYS" | "MONTHS" | "YEARS";
    customIntervalValue?: number;
} {
    const normalized = value.trim().toLowerCase();

    if (normalized === "monthly") return {billingCycle: "MONTHLY"};
    if (normalized === "quarterly") return {billingCycle: "QUARTERLY"};
    if (normalized === "yearly") return {billingCycle: "YEARLY"};
    if (normalized === "weekly") return {billingCycle: "WEEKLY"};

    return {billingCycle: "MONTHLY"};
}