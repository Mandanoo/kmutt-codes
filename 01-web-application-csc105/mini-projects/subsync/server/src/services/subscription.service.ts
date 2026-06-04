import { prisma } from '../database/prisma.js';
import type { CreateSubscriptionInput, UpdateSubscriptionInput } from "../validations/subscription.validation.js";
import { sendConfirmationEmail } from "../lib/email.js";
import { clearPendingForSubscription, generateForSubscription } from "./reminder.service.js";

async function getCurrentUserEmail(userId: number): Promise<string | null> {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true },
    });

    return user?.email ?? null;
}

function calculateNextBillingDate(
    startDate: Date,
    billingCycle: string,
    customIntervalUnit?: string,
    customIntervalValue?: number
): Date {
    const next = new Date(startDate);

    switch (billingCycle) {
        case "WEEKLY":
            next.setDate(next.getDate() + 7);
            break;
        case "MONTHLY":
            addMonthsSafe(next, 1);
            break;
        case "QUARTERLY":
            addMonthsSafe(next, 3);
            break;
        case "YEARLY":
            addMonthsSafe(next, 12);
            break;
        case "CUSTOM":
            if (!customIntervalUnit || !customIntervalValue) {
                throw new Error('Custom interval unit and value are required for CUSTOM billing cycle')
            }
            switch (customIntervalUnit) {
                case "DAYS":
                    next.setDate(next.getDate() + customIntervalValue);
                    break;
                case "MONTHS":
                    addMonthsSafe(next, customIntervalValue);
                    break;
                case "YEARS":
                    addMonthsSafe(next, customIntervalValue * 12);
                    break;
            }
            break;
        default:
            throw new Error(`Unsupported billing cycle: ${billingCycle}`);
    }
    return next;
}

function addMonthsSafe(date: Date, months: number): void {
    const originalDay = date.getDate();

    date.setDate(1);
    date.setMonth(date.getMonth() + months);

    const maxDay = daysInMonth(date.getFullYear(), date.getMonth());
    date.setDate(Math.min(originalDay, maxDay));
}

function daysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
}

export async function create(userId: number, data: CreateSubscriptionInput) {
    const category = await prisma.category.findUnique({
        where: { id: data.categoryId },
    });
    if (!category) {
        throw { status: 404, message: 'Category not found' };
    }

    const startDate = new Date(data.startDate);
    const nextBillingDate = calculateNextBillingDate(
        startDate,
        data.billingCycle,
        data.customIntervalUnit,
        data.customIntervalValue
    );

    const subscription = await prisma.subscription.create({
        data: {
            ...data,
            userId,
            startDate,
            nextBillingDate,
            trialEndsAt: data.trialEndsAt ? new Date(data.trialEndsAt) : undefined,
        },
        include: { category: true },
    });

    const subscriptionWithRelations = await prisma.subscription.findUnique({
        where: { id: subscription.id },
        include: { user: true, participants: true, category: true },
    });

    if (subscriptionWithRelations) {
        await sendConfirmationEmail(subscriptionWithRelations, 'created');
        await generateForSubscription(subscriptionWithRelations);
    }

    return subscription;
}

export async function getAll(userId: number, includeShared = false) {
    const currentUserEmail = includeShared ? await getCurrentUserEmail(userId) : null;

    return prisma.subscription.findMany({
        where: {
            ...(includeShared && currentUserEmail
                ? {
                    OR: [
                        { userId },
                        { participants: { some: { email: currentUserEmail } } },
                    ],
                }
                : { userId }),
        },
        orderBy: { nextBillingDate: 'asc' },
        include: { category: true, user: true },
    });
}

export async function getOne(userId: number, id: number) {
    return prisma.subscription.findFirst({
        where: {
            id,
            userId,
        },
        include: { category: true },
    });
}

export async function update(userId: number, id: number, data: UpdateSubscriptionInput) {
    const { categoryId, ...rest } = data;

    const existing = await prisma.subscription.findFirst({
        where: { id, userId },
    });

    if (!existing) {
        throw { status: 404, message: 'Subscription not found' };
    }

    if (categoryId !== undefined) {
        const category = await prisma.category.findUnique({
            where: { id: categoryId },
        });

        if (!category) {
            throw { status: 404, message: 'Category not found' };
        }
    }

    const startDate = data.startDate ? new Date(data.startDate) : existing.startDate;
    const billingCycle = data.billingCycle ?? existing.billingCycle;
    const customIntervalUnit = data.customIntervalUnit ?? existing.customIntervalUnit ?? undefined;
    const customIntervalValue = data.customIntervalValue ?? existing.customIntervalValue ?? undefined;
    const shouldRecalculateNextBillingDate =
        data.startDate !== undefined ||
        data.billingCycle !== undefined ||
        data.customIntervalUnit !== undefined ||
        data.customIntervalValue !== undefined;

    const subscription = await prisma.subscription.update({
        where: { id },
        data: {
            ...rest,
            ...(categoryId !== undefined ? { category: { connect: { id: categoryId } } } : {}),
            ...(data.startDate ? { startDate } : {}),
            ...(data.trialEndsAt !== undefined
                ? { trialEndsAt: data.trialEndsAt ? new Date(data.trialEndsAt) : null }
                : {}),
            ...(data.billingCycle && data.billingCycle !== 'CUSTOM'
                ? { customIntervalUnit: null, customIntervalValue: null }
                : {}),
            ...(shouldRecalculateNextBillingDate
                ? {
                    nextBillingDate: calculateNextBillingDate(
                        startDate,
                        billingCycle,
                        customIntervalUnit,
                        customIntervalValue,
                    ),
                }
                : {}),
        },
        include: { category: true },
    });

    const subscriptionWithRelations = await prisma.subscription.findUnique({
        where: { id: subscription.id },
        include: { user: true, participants: true, category: true },
    });

    if (subscriptionWithRelations) {
        await clearPendingForSubscription(subscription.id);
        await generateForSubscription(subscriptionWithRelations);
    }

    return subscription;
}

export async function remove(userId: number, id: number) {
    const subscription = await prisma.subscription.findFirst({
        where: { id, userId },
    });
    if (!subscription) {
        throw { status: 404, message: 'Subscription not found' };
    }
    await prisma.subscription.delete({ where: { id } });
}
