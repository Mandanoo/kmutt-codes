import test from 'node:test';
import assert from 'node:assert/strict';

import { ReminderType } from '../generated/prisma/enums.js';
import { createReminderService, subtractDays } from './reminder.service.js';

function createSubscription(overrides: Partial<{
    id: number;
    userId: number;
    appName: string;
    nextBillingDate: Date;
    trialEndsAt: Date | null;
}> = {}) {
    return {
        id: 42,
        userId: 7,
        appName: 'Netflix',
        nextBillingDate: new Date('2026-04-20T00:00:00.000Z'),
        trialEndsAt: null,
        ...overrides,
    };
}

test('subtractDays returns a new date without mutating the input', () => {
    const original = new Date('2026-04-20T00:00:00.000Z');

    const result = subtractDays(original, 3);

    assert.equal(original.toISOString(), '2026-04-20T00:00:00.000Z');
    assert.equal(result.toISOString(), '2026-04-17T00:00:00.000Z');
});

test('generateForSubscription upserts future reminders and only queues ones inside the qstash window', async () => {
    const upsertCalls: Array<{
        where: { dedupeKey: string };
        create: { type: ReminderType; triggerDate: Date; targetDate: Date };
        update: { title: string; message: string; triggerDate: Date; targetDate: Date };
    }> = [];
    const scheduled: Array<{ id: number; triggerDate: Date }> = [];
    let nextReminderId = 100;

    const service = createReminderService({
        reminder: {
            async upsert(args) {
                upsertCalls.push(args);
                return { id: nextReminderId++ };
            },
            async deleteMany() {
                return { count: 0 };
            },
            async findMany() {
                return [];
            },
            async findUnique() {
                return null;
            },
            async updateMany() {
                return { count: 0 };
            },
            async update() {
                return { id: 1 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async (id, triggerDate) => {
            scheduled.push({ id, triggerDate });
        },
        sendRenewalReminderEmail: async () => undefined,
        sendTrialEndingEmail: async () => undefined,
        sendExamModeReminderEmail: async () => undefined,
    });

    await service.generateForSubscription(createSubscription({
        trialEndsAt: new Date('2026-04-14T00:00:00.000Z'),
    }) as never);

    assert.deepEqual(
        upsertCalls.map((call) => call.where.dedupeKey),
        [
            'sub-42-RENEWAL_7_DAYS',
            'sub-42-RENEWAL_5_DAYS',
            'sub-42-RENEWAL_3_DAYS',
            'sub-42-RENEWAL_1_DAY',
            'sub-42-RENEWAL_TODAY',
            'sub-42-TRIAL_ENDING_3_DAYS',
            'sub-42-TRIAL_ENDING_1_DAY',
            'sub-42-TRIAL_ENDING_TODAY',
        ],
    );
    assert.deepEqual(
        upsertCalls.map((call) => call.create.type),
        [
            ReminderType.RENEWAL_7_DAYS,
            ReminderType.RENEWAL_5_DAYS,
            ReminderType.RENEWAL_3_DAYS,
            ReminderType.RENEWAL_1_DAY,
            ReminderType.RENEWAL_TODAY,
            ReminderType.TRIAL_ENDING_3_DAYS,
            ReminderType.TRIAL_ENDING_1_DAY,
            ReminderType.TRIAL_ENDING_TODAY,
        ],
    );
    assert.equal(upsertCalls.length, 8);
    assert.equal(scheduled.length, 6);
    assert.deepEqual(
        scheduled.map(({ id }) => id),
        [100, 101, 102, 105, 106, 107],
    );
    assert.deepEqual(
        scheduled.map(({ triggerDate }) => triggerDate.toISOString()),
        [
            '2026-04-13T00:00:00.000Z',
            '2026-04-15T00:00:00.000Z',
            '2026-04-17T00:00:00.000Z',
            '2026-04-11T00:00:00.000Z',
            '2026-04-13T00:00:00.000Z',
            '2026-04-14T00:00:00.000Z',
        ],
    );
});

test('generateForSubscription skips reminders whose trigger date is now or in the past', async () => {
    const upsertCalls: Array<{ where: { dedupeKey: string } }> = [];

    const service = createReminderService({
        reminder: {
            async upsert(args) {
                upsertCalls.push(args);
                return { id: 1 };
            },
            async deleteMany() {
                return { count: 0 };
            },
            async findMany() {
                return [];
            },
            async findUnique() {
                return null;
            },
            async updateMany() {
                return { count: 0 };
            },
            async update() {
                return { id: 1 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async () => undefined,
        sendRenewalReminderEmail: async () => undefined,
        sendTrialEndingEmail: async () => undefined,
        sendExamModeReminderEmail: async () => undefined,
    });

    await service.generateForSubscription(createSubscription({
        nextBillingDate: new Date('2026-04-13T00:00:00.000Z'),
    }) as never);

    assert.deepEqual(
        upsertCalls.map((call) => call.where.dedupeKey),
        ['sub-42-RENEWAL_1_DAY', 'sub-42-RENEWAL_TODAY'],
    );
});

test('clearPendingForSubscription only deletes future unsent reminders', async () => {
    const deleteManyCalls: unknown[] = [];

    const service = createReminderService({
        reminder: {
            async upsert() {
                return { id: 1 };
            },
            async deleteMany(args) {
                deleteManyCalls.push(args);
                return { count: 3 };
            },
            async findMany() {
                return [];
            },
            async findUnique() {
                return null;
            },
            async updateMany() {
                return { count: 0 };
            },
            async update() {
                return { id: 1 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async () => undefined,
        sendRenewalReminderEmail: async () => undefined,
        sendTrialEndingEmail: async () => undefined,
        sendExamModeReminderEmail: async () => undefined,
    });

    await service.clearPendingForSubscription(42);

    assert.deepEqual(deleteManyCalls, [
        {
            where: {
                subscriptionId: 42,
                emailedAt: null,
                triggerDate: { gt: new Date('2026-04-10T00:00:00.000Z') },
            },
        },
    ]);
});

test('markAsRead updates only the current user reminder and throws when none matched', async () => {
    const updateManyCalls: unknown[] = [];
    let count = 1;

    const service = createReminderService({
        reminder: {
            async upsert() {
                return { id: 1 };
            },
            async deleteMany() {
                return { count: 0 };
            },
            async findMany() {
                return [];
            },
            async findUnique() {
                return null;
            },
            async updateMany(args) {
                updateManyCalls.push(args);
                return { count };
            },
            async update() {
                return { id: 1 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async () => undefined,
        sendRenewalReminderEmail: async () => undefined,
        sendTrialEndingEmail: async () => undefined,
        sendExamModeReminderEmail: async () => undefined,
    });

    await service.markAsRead(9, 7);

    assert.deepEqual(updateManyCalls[0], {
        where: { id: 9, userId: 7 },
        data: { readAt: new Date('2026-04-10T00:00:00.000Z') },
    });

    count = 0;
    await assert.rejects(
        () => service.markAsRead(9, 7),
        (error: unknown) => {
            assert.deepEqual(error, { status: 404, message: 'Reminder not found' });
            return true;
        },
    );
});

test('processDueReminders sends due unsent reminders from the database', async () => {
    const sent: Array<{ kind: string; daysUntil: number }> = [];

    const subscription = {
        ...createSubscription({
            nextBillingDate: new Date('2026-04-13T00:00:00.000Z'),
        }),
        user: {
            id: 7,
            email: 'owner@example.com',
            displayName: 'Owner',
            passwordHash: 'hashed-password',
            createdAt: new Date('2026-04-01T00:00:00.000Z'),
            updatedAt: new Date('2026-04-01T00:00:00.000Z'),
        },
        participants: [],
        category: { id: 1, name: 'Streaming', createdAt: new Date('2026-04-01T00:00:00.000Z') },
    };

    const service = createReminderService({
        reminder: {
            async upsert() {
                return { id: 1 };
            },
            async deleteMany() {
                return { count: 0 };
            },
            async findMany() {
                return [{ id: 10 }];
            },
            async findUnique() {
                return {
                    id: 10,
                    type: ReminderType.RENEWAL_3_DAYS,
                    emailedAt: null,
                    subscription,
                } as never;
            },
            async updateMany() {
                return { count: 1 };
            },
            async update() {
                return { id: 10 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async () => undefined,
        sendRenewalReminderEmail: async (_subscription, daysUntil) => {
            sent.push({ kind: 'renewal', daysUntil });
        },
        sendTrialEndingEmail: async (_subscription, daysUntil) => {
            sent.push({ kind: 'trial', daysUntil });
        },
        sendExamModeReminderEmail: async () => undefined,
    });

    const result = await service.processDueReminders();

    assert.deepEqual(result, { processed: 1, sent: 1 });
    assert.deepEqual(sent, [{ kind: 'renewal', daysUntil: 3 }]);
});

test('processDueReminders sends trial reminders due today with daysUntil 0', async () => {
    const sent: Array<{ kind: string; daysUntil: number }> = [];

    const subscription = {
        ...createSubscription({
            trialEndsAt: new Date('2026-04-10T00:00:00.000Z'),
        }),
        user: {
            id: 7,
            email: 'owner@example.com',
            displayName: 'Owner',
            passwordHash: 'hashed-password',
            createdAt: new Date('2026-04-01T00:00:00.000Z'),
            updatedAt: new Date('2026-04-01T00:00:00.000Z'),
        },
        participants: [],
        category: { id: 1, name: 'Streaming', createdAt: new Date('2026-04-01T00:00:00.000Z') },
    };

    const service = createReminderService({
        reminder: {
            async upsert() {
                return { id: 1 };
            },
            async deleteMany() {
                return { count: 0 };
            },
            async findMany() {
                return [{ id: 11 }];
            },
            async findUnique() {
                return {
                    id: 11,
                    type: ReminderType.TRIAL_ENDING_TODAY,
                    emailedAt: null,
                    subscription,
                } as never;
            },
            async updateMany() {
                return { count: 1 };
            },
            async update() {
                return { id: 11 };
            },
        },
        subscription: {
            async findMany() {
                return [];
            },
        },
        now: () => new Date('2026-04-10T00:00:00.000Z'),
        scheduleReminder: async () => undefined,
        sendRenewalReminderEmail: async (_subscription, daysUntil) => {
            sent.push({ kind: 'renewal', daysUntil });
        },
        sendTrialEndingEmail: async (_subscription, daysUntil) => {
            sent.push({ kind: 'trial', daysUntil });
        },
        sendExamModeReminderEmail: async () => undefined,
    });

    const result = await service.processDueReminders();

    assert.deepEqual(result, { processed: 1, sent: 1 });
    assert.deepEqual(sent, [{ kind: 'trial', daysUntil: 0 }]);
});
