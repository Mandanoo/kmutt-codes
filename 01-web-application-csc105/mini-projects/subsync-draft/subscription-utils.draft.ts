import { Subscription } from "../types";

// ─── 1. normalizeToMonthly ────────────────────────────────────────────────────
// Converts any billing cycle price into its monthly equivalent.
// weekly  → multiply by 52 weeks then divide by 12 months
// yearly  → divide by 12
// monthly → no change
export function normalizeToMonthly(
  price: number,
  billingCycle: Subscription["billingCycle"]
): number {
  switch (billingCycle) {
    case "weekly":
      return (price * 52) / 12;
    case "yearly":
      return price / 12;
    case "monthly":
    default:
      return price;
  }
}

// ─── 2. calculateTotalMonthlyCost ────────────────────────────────────────────
// Sums the normalised monthly cost of every subscription in the list.
// Free-trial subscriptions are excluded — they cost nothing right now.
export function calculateTotalMonthlyCost(subscriptions: Subscription[]): number {
  return subscriptions
    .filter((sub) => !sub.isFreeTrial)
    .reduce((total, sub) => total + normalizeToMonthly(sub.price, sub.billingCycle), 0);
}

// ─── 3. suggestCategory ──────────────────────────────────────────────────────
// Guesses a category from the subscription name using simple keyword matching.
// The name is lowercased first so matching is case-insensitive.
// Falls back to "Other" when no keyword matches.
export function suggestCategory(name: string): string {
  const lower = name.toLowerCase();

  const rules: { keywords: string[]; category: string }[] = [
    // 1. Entertainment — streaming and music
    { keywords: ["netflix", "hulu", "disney", "hbo", "prime video", "apple tv", "crunchyroll", "peacock", "paramount", "spotify", "apple music", "tidal", "deezer", "youtube music", "soundcloud", "youtube premium"], category: "Entertainment" },
    // 2. Gaming — game subscription services students pay for monthly
    { keywords: ["playstation", "ps plus", "xbox", "game pass", "nintendo", "ea play", "ubisoft", "steam", "twitch", "humble bundle"], category: "Gaming" },
    // 3. Productivity & Education — study, work, and learning platforms
    { keywords: ["notion", "zoom", "slack", "microsoft", "office", "google workspace", "github", "adobe", "figma", "canva", "trello", "linear", "duolingo", "coursera", "udemy", "skillshare", "masterclass", "linkedin learning", "brilliant", "chegg", "quizlet"], category: "Productivity & Education" },
    // 4. AI & Tools — AI assistants and tools heavily used by students in 2026
    { keywords: ["chatgpt", "openai", "github copilot", "copilot", "midjourney", "grammarly", "notion ai", "claude", "perplexity", "cursor", "runway", "elevenlabs"], category: "AI & Tools" },
    // 5. Tech & Utilities — cloud storage, VPN, password managers
    { keywords: ["icloud", "google one", "onedrive", "dropbox", "backblaze", "nordvpn", "expressvpn", "surfshark", "vpn", "1password", "lastpass", "dashlane", "bitwarden"], category: "Tech & Utilities" },
    // 6. Social & Lifestyle — social platform extras and lifestyle perks
    { keywords: ["discord", "snapchat", "amazon prime", "amazon", "tinder", "bumble", "medium", "substack", "patreon"], category: "Social & Lifestyle" },
  ];

  for (const rule of rules) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.category;
    }
  }

  return "Other";
}

// ─── 4. getSpendingByCategory ────────────────────────────────────────────────
// Groups subscriptions by their category field and, for each group,
// calculates the total normalised monthly spend.
// Returns a plain object: { [categoryName]: totalMonthlyCost }
export function getSpendingByCategory(
  subscriptions: Subscription[]
): Record<string, number> {
  const result: Record<string, number> = {};

  for (const sub of subscriptions) {
    const category = sub.category || "Other";
    const monthlyCost = normalizeToMonthly(sub.price, sub.billingCycle);

    if (result[category] === undefined) {
      result[category] = 0;
    }
    result[category] += monthlyCost;
  }

  return result;
}

// ─── 5. detectDuplicateCategories ────────────────────────────────────────────
// Finds categories where the user has MORE than one active subscription.
// Builds the same grouping as getSpendingByCategory but counts items instead,
// then keeps only the categories whose count exceeds 1.
// Returns an array of category name strings.
export function detectDuplicateCategories(subscriptions: Subscription[]): string[] {
  const countByCategory: Record<string, number> = {};

  for (const sub of subscriptions) {
    const category = sub.category || "Other";
    countByCategory[category] = (countByCategory[category] ?? 0) + 1;
  }

  return Object.entries(countByCategory)
    .filter(([, count]) => count > 1)
    .map(([category]) => category);
}

// ─── 6. calculateBudgetStatus ────────────────────────────────────────────────
// Compares the user's monthly budget against their actual monthly spend.
// spent  = calculateTotalMonthlyCost() — reuses function #2
// remaining = budget - spent  (negative means over budget)
// percentUsed = (spent / budget) * 100, capped at meaningful precision
// isOverBudget = true when spent exceeds the budget
export function calculateBudgetStatus(
  subscriptions: Subscription[],
  budget: number
): {
  budget: number;
  spent: number;
  remaining: number;
  percentUsed: number;
  isOverBudget: boolean;
} {
  const spent = calculateTotalMonthlyCost(subscriptions);
  const remaining = budget - spent;
  const percentUsed = budget > 0 ? (spent / budget) * 100 : 0;

  return {
    budget,
    spent,
    remaining,
    percentUsed: Math.round(percentUsed * 100) / 100, // 2 decimal places
    isOverBudget: spent > budget,
  };
}
