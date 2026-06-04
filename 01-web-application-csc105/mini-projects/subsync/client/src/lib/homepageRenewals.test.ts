import assert from "node:assert/strict";
import test from "node:test";

import { HOMEPAGE_RENEWAL_LIMIT, getHomePageRenewalsPreview } from "./homepageRenewals";

test("getHomePageRenewalsPreview limits dashboard renewals to the first five and reports overflow", () => {
      const renewals = ["Netflix", "Spotify", "Figma", "Adobe", "Notion", "GitHub"];

      const preview = getHomePageRenewalsPreview(renewals);

      assert.deepEqual(preview.visibleRenewals, renewals.slice(0, HOMEPAGE_RENEWAL_LIMIT));
      assert.equal(preview.hasMoreRenewals, true);
      assert.equal(preview.totalRenewalCount, renewals.length);
});

test("getHomePageRenewalsPreview keeps every renewal when the list fits on the dashboard", () => {
      const renewals = ["Netflix", "Spotify", "Figma"];

      const preview = getHomePageRenewalsPreview(renewals);

      assert.deepEqual(preview.visibleRenewals, renewals);
      assert.equal(preview.hasMoreRenewals, false);
});
