import { prisma } from '../database/prisma.js';
import { scheduleReminder } from '../lib/qstash.js';
import { ReminderType } from '../generated/prisma/enums.js';
import type { ModeReminderSubscription, SubscriptionWithRelations } from '../lib/email.js';
import { sendExamModeReminderEmail, sendRenewalReminderEmail, sendTrialEndingEmail } from '../lib/email.js';

const renewalSchedule = [
    { days: 7, type: ReminderType.RENEWAL_7_DAYS },
    { days: 5, type: ReminderType.RENEWAL_5_DAYS },
    { days: 3, type: ReminderType.RENEWAL_3_DAYS },
    { days: 1, type: ReminderType.RENEWAL_1_DAY },
    { days: 0, type: ReminderType.RENEWAL_TODAY },
] as const;

const trialSchedule = [
    { days: 3, type: ReminderType.TRIAL_ENDING_3_DAYS },
    { days: 1, type: ReminderType.TRIAL_ENDING_1_DAY },
    { days: 0, type: ReminderType.TRIAL_ENDING_TODAY },
] as const;

const QSTASH_MAX_DELAY_MS = 7 * 86_400_000;

type ReminderRecord = { id: number };
type DueReminderRecord = { id: number };
type DeliverableReminder = {
    id: number;
    type: ReminderType;
    dedupeKey: string;
    emailedAt: Date | null;
    subscription: SubscriptionWithRelations | null;
    reviewPeriod: ReviewPeriodWithUser | null;
};

type ReviewPeriodWithUser = {
    id: number;
    userId: number;
    mode: 'EXAM' | 'BREAK';
    startDate: Date;
    endDate: Date;
    note: string | null;
    user: {
        id: number;
        email: string;
        displayName: string;
    };
};

type ReminderUpsertArgs = {
    where: { dedupeKey: string };
    create: {
        userId: number;
        subscriptionId?: number;
        reviewPeriodId?: number;
        type: ReminderType;
        title: string;
        message: string;
        triggerDate: Date;
        targetDate: Date;
        dedupeKey: string;
    };
    update: {
        title: string;
        message: string;
        triggerDate: Date;
        targetDate: Date;
    };
};

type ReminderDelegate = {
    upsert(args: ReminderUpsertArgs): Promise<ReminderRecord>;
    deleteMany(args: unknown): Promise<{ count: number }>;
    findMany(args: unknown): Promise<unknown>;
    findUnique(args: {
        where: { id: number };
        include: {
            subscription: {
                include: {
                    user: true;
                    participants: true;
                    category: true;
                };
            };
            reviewPeriod: {
                include: {
                    user: true;
                };
            };
        };
    }): Promise<DeliverableReminder | null>;
    updateMany(args: {
        where: Record<string, unknown>;
        data: Record<string, unknown>;
    }): Promise<{ count: number }>;
    update(args: {
        where: { id: number };
        data: Record<string, unknown>;
    }): Promise<unknown>;
};

type SubscriptionDelegate = {
    findMany(args: unknown): Promise<unknown>;
};

type ReminderServiceDeps = {
    reminder: ReminderDelegate;
    subscription: SubscriptionDelegate;
    scheduleReminder: (reminderId: number, triggerDate: Date) => Promise<void>;
    sendRenewalReminderEmail: (
        subscription: SubscriptionWithRelations,
        daysUntil: number,
    ) => Promise<void>;
    sendTrialEndingEmail: (
        subscription: SubscriptionWithRelations,
        daysUntil: number,
    ) => Promise<void>;
    sendExamModeReminderEmail: (options: {
        user: { email: string; displayName: string };
        examName: string;
        examStartDate: Date;
        examEndDate: Date;
        phase: 'START' | 'END';
        subscriptions: ModeReminderSubscription[];
    }) => Promise<void>;
    now: () => Date;
};

type ReminderPlan = ReminderUpsertArgs['create'];

type UserReminderQuery = {
    where: {
        userId: number;
        triggerDate: { lte: Date };
        readAt: null;
    };
    orderBy: { triggerDate: 'asc' };
};

type DueReminderQuery = {
    where: {
        triggerDate: { lte: Date };
        emailedAt: null;
    };
    orderBy: { triggerDate: 'asc' };
    select: { id: true };
};

type ClearSubscriptionQuery = {
    where: {
        subscriptionId: number;
        emailedAt: null;
        triggerDate: { gt: Date };
    };
};

type ClearReviewPeriodQuery = {
    where: {
        reviewPeriodId: number;
        emailedAt: null;
    };
};

type MarkReadQuery = {
    where: {
        id: number;
        userId: number;
    };
    data: {
        readAt: Date;
    };
};

type ClaimReminderQuery = {
    where: {
        id: number;
        emailedAt: null;
    };
    data: {
        emailedAt: Date;
    };
};

type ResetEmailQuery = {
    where: { id: number };
    data: { emailedAt: null };
};

export function subtractDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() - days);
    return result;
}

function formatReminderSuffix(days: number): string {
    if (days === 0) {
        return 'today';
    }

    return `in ${days} day${days === 1 ? '' : 's'}`;
}

function getDaysUntilFromType(type: ReminderType): number {
    switch (type) {
        case ReminderType.TRIAL_ENDING_3_DAYS:
        case ReminderType.RENEWAL_3_DAYS:
            return 3;
        case ReminderType.TRIAL_ENDING_1_DAY:
        case ReminderType.RENEWAL_1_DAY:
            return 1;
        case ReminderType.TRIAL_ENDING_TODAY:
        case ReminderType.RENEWAL_TODAY:
            return 0;
        case ReminderType.RENEWAL_5_DAYS:
            return 5;
        case ReminderType.RENEWAL_7_DAYS:
            return 7;
        default:
            return 0;
    }
}

function isTrialReminder(type: ReminderType): boolean {
    return type.startsWith('TRIAL_ENDING');
}

function isWithinSchedulingWindow(triggerDate: Date, now: Date): boolean {
    return triggerDate.getTime() - now.getTime() <= QSTASH_MAX_DELAY_MS;
}

function asDueReminderRecords(value: unknown): DueReminderRecord[] {
    return value as DueReminderRecord[];
}

function asUserReminders<T>(value: unknown): T {
    return value as T;
}

function buildDeliverableReminderInclude() {
    return {
        subscription: {
            include: { user: true, participants: true, category: true },
        },
        reviewPeriod: {
            include: { user: true },
        },
    } as const;
}

function buildDueReminderQuery(now: Date): DueReminderQuery {
    return {
        where: {
            triggerDate: { lte: now },
            emailedAt: null,
        },
        orderBy: { triggerDate: 'asc' },
        select: { id: true },
    };
}

function buildUserReminderQuery(userId: number, now: Date): UserReminderQuery {
    return {
        where: {
            userId,
            triggerDate: { lte: now },
            readAt: null,
        },
        orderBy: { triggerDate: 'asc' },
    };
}

function buildClearSubscriptionQuery(subscriptionId: number, now: Date): ClearSubscriptionQuery {
    return {
        where: {
            subscriptionId,
            emailedAt: null,
            triggerDate: { gt: now },
        },
    };
}

function buildClearReviewPeriodQuery(reviewPeriodId: number): ClearReviewPeriodQuery {
    return {
        where: {
            reviewPeriodId,
            emailedAt: null,
        },
    };
}

function buildMarkReadQuery(id: number, userId: number, now: Date): MarkReadQuery {
    return {
        where: { id, userId },
        data: { readAt: now },
    };
}

function buildClaimReminderQuery(id: number, now: Date): ClaimReminderQuery {
    return {
        where: {
            id,
            emailedAt: null,
        },
        data: {
            emailedAt: now,
        },
    };
}

function buildResetEmailQuery(id: number): ResetEmailQuery {
    return {
        where: { id },
        data: { emailedAt: null },
    };
}

function buildReminderPlan(
    subscription: SubscriptionWithRelations,
    days: number,
    type: ReminderType,
    targetDate: Date,
    prefix: 'renews' | 'free trial ends',
): ReminderPlan {
    const { id: subscriptionId, userId, appName } = subscription;
    const timingSuffix = formatReminderSuffix(days);

    return {
        userId,
        subscriptionId,
        type,
        title: `${appName} ${prefix} ${timingSuffix}`,
        message: `Your ${appName} ${prefix} ${timingSuffix}.`,
        triggerDate: subtractDays(targetDate, days),
        targetDate,
        dedupeKey: `sub-${subscriptionId}-${type}`,
    };
}

function buildReminderPlans(
    subscription: SubscriptionWithRelations,
    now: Date,
): ReminderPlan[] {
    const plans: ReminderPlan[] = [];

    for (const { days, type } of renewalSchedule) {
        const plan = buildReminderPlan(
            subscription,
            days,
            type,
            subscription.nextBillingDate,
            'renews',
        );

        if (plan.triggerDate > now) {
            plans.push(plan);
        }
    }

    if (subscription.trialEndsAt) {
        for (const { days, type } of trialSchedule) {
            const plan = buildReminderPlan(
                subscription,
                days,
                type,
                subscription.trialEndsAt,
                'free trial ends',
            );

            if (plan.triggerDate > now) {
                plans.push(plan);
            }
        }
    }

    return plans;
}

function startOfDay(date: Date): Date {
    const result = new Date(date);
    result.setHours(0, 0, 0, 0);
    return result;
}

function getExamName(reviewPeriod: ReviewPeriodWithUser): string {
    return reviewPeriod.note?.trim() || 'Exam Period';
}

function buildReviewPeriodReminderPlans(
    reviewPeriod: ReviewPeriodWithUser,
    now: Date,
): ReminderPlan[] {
    if (reviewPeriod.mode !== 'EXAM') {
        return [];
    }

    const today = startOfDay(now);
    const plans: ReminderPlan[] = [];
    const examName = getExamName(reviewPeriod);
    const startDate = new Date(reviewPeriod.startDate);
    const endDate = new Date(reviewPeriod.endDate);

    if (startDate >= today) {
        plans.push({
            userId: reviewPeriod.userId,
            reviewPeriodId: reviewPeriod.id,
            type: ReminderType.REVIEW_PROMPT,
            title: `${examName} starts today`,
            message: 'Review Play Mode subscriptions and consider unsubscribing during exam period.',
            triggerDate: startDate,
            targetDate: startDate,
            dedupeKey: `review-${reviewPeriod.id}-exam-start`,
        });
    }

    if (endDate >= today) {
        plans.push({
            userId: reviewPeriod.userId,
            reviewPeriodId: reviewPeriod.id,
            type: ReminderType.REVIEW_PROMPT,
            title: `${examName} ends today`,
            message: 'Review Study Mode subscriptions after exam period.',
            triggerDate: endDate,
            targetDate: endDate,
            dedupeKey: `review-${reviewPeriod.id}-exam-end`,
        });
    }

    return plans;
}

function getReviewPhase(reminder: DeliverableReminder): 'START' | 'END' {
    return reminder.dedupeKey.endsWith('exam-end') ? 'END' : 'START';
}

function buildModeSubscriptionQuery(
    userId: number,
    phase: 'START' | 'END',
) {
    return {
        where: {
            userId,
            status: 'ACTIVE',
            usageMode: phase === 'START' ? 'PLAY' : 'STUDY',
        },
        orderBy: { appName: 'asc' },
        include: { category: true },
    };
}

export function createReminderService(deps: ReminderServiceDeps) {
    async function deliverReviewPeriodReminder(reminder: DeliverableReminder): Promise<boolean> {
        if (!reminder.reviewPeriod) {
            return false;
        }

        const phase = getReviewPhase(reminder);
        const subscriptions = await deps.subscription.findMany(
            buildModeSubscriptionQuery(reminder.reviewPeriod.userId, phase),
        ) as ModeReminderSubscription[];

        await deps.sendExamModeReminderEmail({
            user: reminder.reviewPeriod.user,
            examName: getExamName(reminder.reviewPeriod),
            examStartDate: reminder.reviewPeriod.startDate,
            examEndDate: reminder.reviewPeriod.endDate,
            phase,
            subscriptions,
        });

        return true;
    }

    async function deliverReminder(reminderId: number): Promise<boolean> {
        const reminder = await deps.reminder.findUnique({
            where: { id: reminderId },
            include: buildDeliverableReminderInclude(),
        });

        if (!reminder) {
            return false;
        }

        const claimed = await deps.reminder.updateMany(
            buildClaimReminderQuery(reminderId, deps.now()),
        );

        if (claimed.count === 0) {
            return false;
        }

        try {
            if (reminder.type === ReminderType.REVIEW_PROMPT) {
                return deliverReviewPeriodReminder(reminder);
            }

            if (!reminder.subscription) {
                return false;
            }

            const daysUntil = getDaysUntilFromType(reminder.type);

            if (isTrialReminder(reminder.type)) {
                await deps.sendTrialEndingEmail(reminder.subscription, daysUntil);
            } else {
                await deps.sendRenewalReminderEmail(reminder.subscription, daysUntil);
            }

            return true;
        } catch (error) {
            await deps.reminder.update(buildResetEmailQuery(reminderId));
            throw error;
        }
    }

    return {
        async generateForSubscription(
            subscription: SubscriptionWithRelations,
        ): Promise<void> {
            const now = deps.now();
            const plans = buildReminderPlans(subscription, now);

            for (const plan of plans) {
                const reminder = await deps.reminder.upsert({
                    where: { dedupeKey: plan.dedupeKey },
                    create: plan,
                    update: {
                        title: plan.title,
                        message: plan.message,
                        triggerDate: plan.triggerDate,
                        targetDate: plan.targetDate,
                    },
                });

                if (isWithinSchedulingWindow(plan.triggerDate, now)) {
                    await deps.scheduleReminder(reminder.id, plan.triggerDate);
                }
            }
        },

        async clearPendingForSubscription(subscriptionId: number): Promise<void> {
            await deps.reminder.deleteMany(
                buildClearSubscriptionQuery(subscriptionId, deps.now()),
            );
        },

        async generateForReviewPeriod(reviewPeriod: ReviewPeriodWithUser): Promise<void> {
            const now = deps.now();
            const plans = buildReviewPeriodReminderPlans(reviewPeriod, now);

            await deps.reminder.deleteMany(buildClearReviewPeriodQuery(reviewPeriod.id));

            for (const plan of plans) {
                const reminder = await deps.reminder.upsert({
                    where: { dedupeKey: plan.dedupeKey },
                    create: plan,
                    update: {
                        title: plan.title,
                        message: plan.message,
                        triggerDate: plan.triggerDate,
                        targetDate: plan.targetDate,
                    },
                });

                if (isWithinSchedulingWindow(plan.triggerDate, now)) {
                    await deps.scheduleReminder(reminder.id, plan.triggerDate);
                }
            }
        },

        async clearPendingForReviewPeriod(reviewPeriodId: number): Promise<void> {
            await deps.reminder.deleteMany(buildClearReviewPeriodQuery(reviewPeriodId));
        },

        async getAll(userId: number) {
            return asUserReminders(
                await deps.reminder.findMany(buildUserReminderQuery(userId, deps.now())),
            );
        },

        async markAsRead(id: number, userId: number): Promise<void> {
            const result = await deps.reminder.updateMany(
                buildMarkReadQuery(id, userId, deps.now()),
            );

            if (result.count === 0) {
                throw { status: 404, message: 'Reminder not found' };
            }
        },

        async deliverReminderById(reminderId: number): Promise<boolean> {
            return deliverReminder(reminderId);
        },

        async processDueReminders(): Promise<{ processed: number; sent: number }> {
            const reminders = asDueReminderRecords(
                await deps.reminder.findMany(buildDueReminderQuery(deps.now())),
            );

            let sent = 0;

            for (const reminder of reminders) {
                if (await deliverReminder(reminder.id)) {
                    sent++;
                }
            }

            return { processed: reminders.length, sent };
        },
    };
}

const reminderService = createReminderService({
    reminder: prisma.reminder,
    subscription: prisma.subscription,
    scheduleReminder,
    sendRenewalReminderEmail,
    sendTrialEndingEmail,
    sendExamModeReminderEmail,
    now: () => new Date(),
});

export const generateForSubscription = reminderService.generateForSubscription;
export const clearPendingForSubscription = reminderService.clearPendingForSubscription;
export const generateForReviewPeriod = reminderService.generateForReviewPeriod;
export const clearPendingForReviewPeriod = reminderService.clearPendingForReviewPeriod;
export const getAll = reminderService.getAll;
export const markAsRead = reminderService.markAsRead;
export const deliverReminderById = reminderService.deliverReminderById;
export const processDueReminders = reminderService.processDueReminders;
