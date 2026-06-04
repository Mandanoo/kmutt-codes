-- CreateEnum
CREATE TABLE "new_Subscription" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "userId" INTEGER NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "appName" TEXT NOT NULL,
    "planName" TEXT,
    "priceCents" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'THB',
    "billingCycle" TEXT NOT NULL,
    "customIntervalUnit" TEXT,
    "customIntervalValue" INTEGER,
    "startDate" DATETIME NOT NULL,
    "nextBillingDate" DATETIME NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "isAutoPay" BOOLEAN NOT NULL DEFAULT false,
    "usageMode" TEXT,
    "trialEndsAt" DATETIME,
    "notes" TEXT,
    "cancelledAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Subscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Subscription_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

INSERT INTO "new_Subscription" (
    "id",
    "userId",
    "categoryId",
    "appName",
    "planName",
    "priceCents",
    "currency",
    "billingCycle",
    "customIntervalUnit",
    "customIntervalValue",
    "startDate",
    "nextBillingDate",
    "status",
    "isAutoPay",
    "trialEndsAt",
    "notes",
    "cancelledAt",
    "createdAt",
    "updatedAt"
)
SELECT
    "id",
    "userId",
    "categoryId",
    "appName",
    "planName",
    "priceCents",
    "currency",
    "billingCycle",
    "customIntervalUnit",
    "customIntervalValue",
    "startDate",
    "nextBillingDate",
    "status",
    "isAutoPay",
    "trialEndsAt",
    "notes",
    "cancelledAt",
    "createdAt",
    "updatedAt"
FROM "Subscription";

DROP TABLE "Subscription";
ALTER TABLE "new_Subscription" RENAME TO "Subscription";

CREATE INDEX "Subscription_userId_status_idx" ON "Subscription"("userId", "status");
CREATE INDEX "Subscription_userId_nextBillingDate_idx" ON "Subscription"("userId", "nextBillingDate");
CREATE INDEX "Subscription_categoryId_idx" ON "Subscription"("categoryId");
CREATE INDEX "Subscription_userId_usageMode_status_idx" ON "Subscription"("userId", "usageMode", "status");
