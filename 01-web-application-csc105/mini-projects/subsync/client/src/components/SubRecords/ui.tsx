import { Pencil, Trash2 } from 'lucide-react';
import { badgeStyles, type BadgeListProps, type IconProps, type PriceHeaderProps } from './config';
import { formatAmountInCurrency } from '../../lib/currency';

const DISPLAY_DATE_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/;

function parseDisplayDate(value: string) {
  const match = value.trim().match(DISPLAY_DATE_PATTERN);

  if (match) {
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);

    if (date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day) {
      return date;
    }
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function startOfLocalDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatCustomIntervalLabel(unit: PriceHeaderProps['customIntervalUnit'], value: PriceHeaderProps['customIntervalValue']) {
  if (!unit || !value) {
    return null;
  }

  const unitLabel =
    unit === 'DAYS'
      ? value === 1 ? 'day' : 'days'
      : unit === 'MONTHS'
        ? value === 1 ? 'month' : 'months'
        : value === 1 ? 'year' : 'years';

  return `in ${value} ${unitLabel}`;
}

function getBillingCycleLabel(
  billingCycle: string,
  endDate: string,
  customIntervalUnit: PriceHeaderProps['customIntervalUnit'],
  customIntervalValue: PriceHeaderProps['customIntervalValue']
) {
  if (billingCycle.trim().toUpperCase() !== 'CUSTOM') {
    return billingCycle;
  }

  const customIntervalLabel = formatCustomIntervalLabel(customIntervalUnit, customIntervalValue);
  if (customIntervalLabel) {
    return customIntervalLabel;
  }

  const nextBillingDate = parseDisplayDate(endDate);
  if (!nextBillingDate) {
    return billingCycle;
  }

  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const daysUntilBilling = Math.ceil(
    (startOfLocalDay(nextBillingDate).getTime() - startOfLocalDay(new Date()).getTime()) / millisecondsPerDay
  );

  if (daysUntilBilling < 0) {
    return 'overdue';
  }

  if (daysUntilBilling === 0) {
    return 'today';
  }

  return `in ${daysUntilBilling} ${daysUntilBilling === 1 ? 'day' : 'days'}`;
}


export function BadgeList({ badges }: BadgeListProps) {
  if (badges.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((badge, index) => {
        const style = badgeStyles[badge];
        if (!style) {
          // Skip unknown badges so stale saved data cannot crash the card list.
          return null;
        }

        return (
          <span
            key={`${badge}-${index}`}
            className={`inline-flex min-h-7 items-center rounded-full px-3.5 py-1.5 text-[0.82rem] font-semibold ring-1 sm:px-3.5 sm:py-1 sm:text-xs ${style.ring} ${style.bg} ${style.text} ${style.weight ?? ''}`}
          >
            {badge}
          </span>
        );
      })}
    </div>
  );
}

export function PriceHeader({ billingCycle, customIntervalUnit, customIntervalValue, cost, currency, preferredCurrency, colorText, endDate }: PriceHeaderProps) {
  const billingCycleLabel = getBillingCycleLabel(billingCycle, endDate, customIntervalUnit, customIntervalValue);

  return (
    <div className="space-y-1 text-center md:text-right">
      <p className="text-[1rem] font-bold leading-none tracking-[0.08em] text-white sm:text-[0.95rem] md:text-[1.02rem] lg:text-[1.15rem]">{billingCycleLabel}:</p>
      <p className={`whitespace-nowrap font-['Jersey_25'] text-[1.65rem] leading-none font-base sm:text-[1.55rem] md:text-[1.72rem] lg:text-[2rem] ${colorText}`}>{formatAmountInCurrency(cost, currency, preferredCurrency)}</p>
    </div>
  );
}

export function IconTrash({ className }: IconProps) {
  return <Trash2 className={className} strokeWidth={2} />;
}

export function IconEdit({ className }: IconProps) {
  return <Pencil className={className} strokeWidth={2} />;
}
