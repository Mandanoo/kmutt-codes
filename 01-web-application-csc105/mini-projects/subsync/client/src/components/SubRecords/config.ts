export const categoryList = ['Entertainment', 'Productivity', 'Gaming', 'AI & Tools', 'Tech & Utilities', 'Social & Lifestyle'] as const;
export const modeList = ['AUTO PAY', 'STUDY', 'PLAY', 'FREE TRIAL'] as const;

export type Category = (typeof categoryList)[number];
export type Badge = (typeof modeList)[number];
export type BillingCycle = string;
export type FilterValue = 'All categories' | Category | 'Others';
export type ModeFilterValue = 'All modes' | Badge;

export interface Subscription {
  id: number;
  name: string;
  category: string;
  billingCycle: BillingCycle;
  customIntervalUnit?: 'DAYS' | 'MONTHS' | 'YEARS' | null;
  customIntervalValue?: number | null;
  cost: number;
  currency?: string;
  monthlyCost: number;
  startDate: string;
  endDate: string;
  badge?: Badge;
  badges?: Badge[];
}

export type SubscriptionRecord = Subscription & { recordId: string };
export type BadgeStyle = { bg: string; text: string; ring: string; weight?: string };

export interface SubRecordsProps {
  items?: Subscription[];
  title?: string;
  allowDelete?: boolean;
  className?: string;
  preferredCurrency?: string;
  onItemsChange?: (items: Subscription[]) => void;
}

export type BadgeListProps = { badges: Badge[] };
export type PriceHeaderProps = {
  billingCycle: BillingCycle;
  customIntervalUnit?: Subscription['customIntervalUnit'];
  customIntervalValue?: Subscription['customIntervalValue'];
  cost: number;
  currency?: Subscription['currency'];
  preferredCurrency?: string;
  colorText: string;
  endDate: string;
};
export type IconProps = { className?: string };

export const filters: FilterValue[] = ['All categories', ...categoryList, 'Others'];
export const modeFilters: ModeFilterValue[] = ['All modes', ...modeList];

export const categoryColors: Record<Category, { text: string }> = {
  Entertainment: { text: 'text-fuchsia-400' },
  Gaming: { text: 'text-emerald-400' },
  Productivity: { text: 'text-blue-300' },
  'AI & Tools': { text: 'text-violet-400' },
  'Tech & Utilities': { text: 'text-cyan-400' },
  'Social & Lifestyle': { text: 'text-teal-400' },
};

export const defaultCategoryColor = { text: 'text-slate-300' };

export const badgeStyles: Record<Badge, BadgeStyle> = {
  'AUTO PAY': { bg: 'bg-rose-400/25', text: 'text-rose-100', ring: 'ring-rose-200/35' },
  STUDY: { bg: 'bg-emerald-400/25', text: 'text-emerald-100', ring: 'ring-emerald-200/35' },
  PLAY: { bg: 'bg-sky-400/25', text: 'text-sky-100', ring: 'ring-sky-200/35' },
  'FREE TRIAL': { bg: 'bg-orange-300/25', text: 'text-orange-400', ring: 'ring-orange-400/45', weight: 'font-bold' },
};

export const cx = (...values: Array<string | undefined | false>) => values.filter(Boolean).join(' ');

export const withRecordIds = (items: Subscription[]): SubscriptionRecord[] =>
  items.map((item, index) => ({ ...item, recordId: `${item.id}-${index}` }));

export const getBadges = (item: Subscription): Badge[] => (item.badges?.length ? item.badges : item.badge ? [item.badge] : []);
