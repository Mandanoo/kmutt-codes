import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DeleteSubscriptionButton from '../DeleteSubscriptionButton';
import EditSubscriptionButton from '../EditSubscriptionButton';
import { formatAmountInCurrency } from '../../lib/currency';
import { 
    cx, 
    categoryColors, 
    defaultCategoryColor, 
    filters,
    modeFilters,
    getBadges, 
    type SubRecordsProps, 
    type SubscriptionRecord, 
    withRecordIds 
} from './config';

import {
    BadgeList,
    PriceHeader
} from './ui';
import { deleteSubscriptionRequest } from '../../lib/api';

export type {
  Badge,
  BillingCycle,
  Category,
  FilterValue,
  ModeFilterValue,
  SubRecordsProps,
  Subscription,
} from './config';

export default function SubRecords({
  items = [],
  title = 'Subscription Records',
  allowDelete = true,
  className,
  preferredCurrency,
  onItemsChange,
}: SubRecordsProps) {
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>(() => withRecordIds(items));
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<(typeof filters)[number]>('All categories');
  const [modeFilter, setModeFilter] = useState<(typeof modeFilters)[number]>('All modes');
  const navigate = useNavigate();

  useEffect(() => {
    setSubscriptions(withRecordIds(items));
  }, [items]);

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredSubscriptions = subscriptions.filter((item) => {
    const badges = getBadges(item);
    const matchesSearch =
      normalizedSearch.length === 0 ||
      [item.name, item.category, item.billingCycle, item.startDate, item.endDate, ...badges]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch);
    const matchesCategory =
      categoryFilter === 'All categories'
        ? true
        : categoryFilter === 'Others'
          ? !(item.category in categoryColors)
          : item.category === categoryFilter;
    const matchesMode = modeFilter === 'All modes' ? true : badges.includes(modeFilter);

    return matchesSearch && matchesCategory && matchesMode;
  });

  const hasActiveFilters =
    normalizedSearch.length > 0 || categoryFilter !== 'All categories' || modeFilter !== 'All modes';
  const hasSubscriptions = subscriptions.length > 0;

  const emitItemsChange = (nextItems: SubscriptionRecord[]) =>
    onItemsChange?.(
      nextItems.map((item) => {
        const subscription = { ...item };
        delete (subscription as Partial<SubscriptionRecord>).recordId;
        return subscription;
      })
    );

  async function deleteSubscription(recordId: string, subscriptionId: number) {
    try {
      await deleteSubscriptionRequest(subscriptionId);
      const nextItems = subscriptions.filter((item) => item.recordId !== recordId);
      setSubscriptions(nextItems);
      emitItemsChange(nextItems);
    } catch {
      // delete failed, keep item in list
    }
  }

  function clearFilters() {
    setSearchTerm('');
    setCategoryFilter('All categories');
    setModeFilter('All modes');
  }


  return (
    <section className={cx('w-full rounded-2xl bg-[#1e3a5f] px-4 py-4 sm:px-5 sm:py-6 lg:px-6', className)}>
      <div className="mb-4 flex items-center gap-4 sm:px-2 lg:px-1">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-medium text-white sm:text-xl md:text-2xl">{title}</h2>
          <span className="text-xl font-bold text-cyan-400 sm:text-2xl md:text-3xl">{`\u2022 ${filteredSubscriptions.length}`}</span>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:px-2 lg:px-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.25fr)_minmax(180px,0.68fr)_minmax(180px,0.68fr)_auto]">
        <label className="space-y-2">
          <span className="block text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-white/55 sm:text-xs">Search</span>
          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by subscription name, category, or mode"
            className="w-full cursor-text rounded-lg border border-white/10 bg-[#132843] px-3 py-2.5 text-[0.9rem] text-white outline-none transition-colors placeholder:text-slate-500 focus:border-cyan-400/60 sm:text-sm md:text-[0.95rem]"
          />
        </label>

        <label className="space-y-2">
          <span className="block text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-white/55 sm:text-xs">Category</span>
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value as (typeof filters)[number])}
            className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-[#132843] px-3 py-2.5 text-[0.9rem] text-white outline-none transition-colors focus:border-cyan-400/60 sm:text-sm md:text-[0.95rem]"
          >
            {filters.map((value) => (
              <option key={value} value={value} className="bg-[#132843] text-white">
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="block text-[0.74rem] font-semibold uppercase tracking-[0.22em] text-white/55 sm:text-xs">Mode</span>
          <select
            value={modeFilter}
            onChange={(event) => setModeFilter(event.target.value as (typeof modeFilters)[number])}
            className="w-full cursor-pointer appearance-none rounded-lg border border-white/10 bg-[#132843] px-3 py-2.5 text-[0.9rem] text-white outline-none transition-colors focus:border-cyan-400/60 sm:text-sm md:text-[0.95rem]"
          >
            {modeFilters.map((value) => (
              <option key={value} value={value} className="bg-[#132843] text-white">
                {value}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasActiveFilters}
          className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-[0.9rem] font-medium text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm md:mt-6 md:text-[0.95rem]"
        >
          Clear
        </button>
      </div>


      <div className="flex flex-col gap-5 pb-4 sm:px-4 lg:px-1">
        {filteredSubscriptions.map((item) => {
          const badges = getBadges(item);
          const colors = categoryColors[item.category as keyof typeof categoryColors] ?? defaultCategoryColor;
          const detailRows = [
            { label: 'Monthly Cost', value: formatAmountInCurrency(item.monthlyCost, item.currency, preferredCurrency) },
            { label: 'Start Date', value: item.startDate },
            { label: 'End Date', value: item.endDate },
          ];

          return (
            <article
              key={item.recordId}
              className="group relative mx-auto w-full max-w-[30rem] overflow-hidden rounded-[24px] bg-[#162846] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_30px_rgba(0,0,0,0.18)] sm:px-6 sm:py-5 md:max-w-none lg:px-8"
            >
              {allowDelete && (
                <div className="relative z-20 mb-3 flex items-center justify-end gap-5 pr-1 lg:absolute lg:right-5 lg:top-5 lg:mb-0 lg:gap-2 lg:pr-1">
                  <EditSubscriptionButton subscriptionId={item.id} />
                  <DeleteSubscriptionButton onConfirm={() => deleteSubscription(item.recordId, item.id)} />
                </div>
              )}

              <div className="flex flex-col gap-5">
                <div className="relative flex flex-col gap-5 pr-0 md:grid md:grid-cols-[minmax(0,1fr)_220px] md:items-start md:gap-x-6 md:gap-y-4 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-x-8 lg:pr-0">
                  <div className="min-w-0 text-center md:text-left">
                    <h3 className="text-[1.82rem] font-semibold leading-none text-white sm:text-[1.65rem] md:text-[1.8rem] lg:text-[1.9rem]">{item.name}</h3>
                    <p className={`mt-1.5 text-[1rem] font-medium sm:text-[0.95rem] md:text-[1rem] lg:hidden ${colors.text}`}>{item.category}</p>

                    <div className="mt-2.5 flex justify-center sm:mt-3 md:justify-start">
                      <BadgeList badges={badges} />
                    </div>
                  </div>

                  <div className="pointer-events-none absolute left-1/2 top-1 hidden -translate-x-1/2 lg:block">
                    <p className={`text-center text-[0.85rem] font-medium tracking-[0.18em] ${colors.text}`}>{item.category}</p>
                  </div>

                  <div className="w-full text-center md:mr-0 md:w-full md:justify-self-end md:self-start md:pr-0 md:text-right lg:pr-20">
                    <PriceHeader
                      billingCycle={item.billingCycle}
                      customIntervalUnit={item.customIntervalUnit}
                      customIntervalValue={item.customIntervalValue}
                      cost={item.cost}
                      currency={item.currency}
                      preferredCurrency={preferredCurrency}
                      colorText={colors.text}
                      endDate={item.endDate}
                    />
                  </div>
                </div>

                <div className="mx-auto h-px w-[76%] bg-white/40 md:w-full" />

                <div className="grid gap-4 text-center md:grid-cols-3 md:gap-5">
                  {detailRows.map((row) => (
                    <div key={row.label} className="space-y-1">
                      <p className="text-[1rem] font-medium text-white/60 sm:text-[0.88rem] md:text-[0.94rem] lg:text-[1.02rem]">{row.label}</p>
                      <p className="text-[1.3rem] font-semibold text-white sm:text-[1.08rem] md:text-[1.14rem] lg:text-[1.26rem]">{row.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}

        {filteredSubscriptions.length === 0 && (
          <div className="w-full rounded-[24px] border border-white/10 bg-[#132843] px-6 py-10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-8 sm:py-12">
            <h3 className="mx-auto max-w-[620px] font-display text-[1.45rem] leading-tight tracking-[0.04em] text-white sm:text-[1.9rem]">
              {hasSubscriptions ? 'Nothing matches here' : 'Oops, no subscriptions yet!'}
            </h3>

            <p className="mx-auto mt-3 max-w-[520px] text-sm leading-6 text-slate-300 sm:text-base">
              {hasSubscriptions
                ? 'Try clearing your filters to see every subscription record again.'
                : 'Get started with your first subscription and your records will show up here.'}
            </p>

            <div className="mt-7">
              {hasSubscriptions ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-5 font-display text-[1.05rem] tracking-[0.04em] text-cyan-50 transition-colors hover:bg-cyan-300/20"
                >
                  Clear Filters
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/add-subscription')}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-cyan-300 px-5 font-display text-[1.05rem] tracking-[0.04em] text-[#10243D] transition-colors hover:bg-cyan-200"
                >
                  Add Subscription
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
