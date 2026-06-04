export const CATEGORY_OPTIONS = [
  "Entertainment",
  "Gaming",
  "Productivity",
  "AI & Tools",
  "Tech & Utilities",
  "Social & Lifestyle",
  "Others",
] as const;

export type CategoryOption = (typeof CATEGORY_OPTIONS)[number];

const CATEGORY_ACCENT_COLOR_MAP: Record<string, string> = {
  entertainment: "#d97bf6",
  gaming: "#17b3a4",
  productivity: "#3f6fae",
  "ai&tools": "#9b7cf7",
  "tech&utilities": "#31c7e8",
  "social&lifestyle": "#3dd7c7",
  others: "#f4b860",
};

const CATEGORY_TEXT_COLOR_MAP: Record<string, string> = {
  entertainment: "text-[#d97bf6]",
  gaming: "text-[#17b3a4]",
  productivity: "text-[#3f6fae]",
  "ai&tools": "text-[#9b7cf7]",
  "tech&utilities": "text-[#31c7e8]",
  "social&lifestyle": "text-[#3dd7c7]",
  others: "text-[#f4b860]",
};

export function normalizeCategory(category: string): string {
  return category.replace(/\s+/g, "").toLowerCase();
}

export function getCategoryTextColor(category: string): string {
  return CATEGORY_TEXT_COLOR_MAP[normalizeCategory(category)] ?? CATEGORY_TEXT_COLOR_MAP.others;
}

export function getCategoryAccentColor(category: string): string {
  return CATEGORY_ACCENT_COLOR_MAP[normalizeCategory(category)] ?? CATEGORY_ACCENT_COLOR_MAP.others;
}
