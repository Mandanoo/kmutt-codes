export const HOMEPAGE_RENEWAL_LIMIT = 5;

export function getHomePageRenewalsPreview<T>(
      renewals: readonly T[],
      limit = HOMEPAGE_RENEWAL_LIMIT
) {
      const visibleRenewals = renewals.slice(0, limit);

      return {
            visibleRenewals,
            hasMoreRenewals: renewals.length > visibleRenewals.length,
            totalRenewalCount: renewals.length,
      };
}
