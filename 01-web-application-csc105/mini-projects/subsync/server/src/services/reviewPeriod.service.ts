import { prisma } from '../database/prisma.js';
import { clearPendingForReviewPeriod, generateForReviewPeriod } from './reminder.service.js';
import type {
    CreateReviewPeriodInput,
    UpdateReviewPeriodInput,
} from '../validations/reviewPeriod.validation.js';

const reviewPeriodInclude = {
    user: {
        select: {
            id: true,
            email: true,
            displayName: true,
        },
    },
} as const;

export async function create(userId: number, data: CreateReviewPeriodInput) {
    const reviewPeriod = await prisma.reviewPeriod.create({
        data: {
            ...data,
            userId,
            startDate: new Date(data.startDate),
            endDate: new Date(data.endDate),
        },
        include: reviewPeriodInclude,
    });

    await generateForReviewPeriod(reviewPeriod);

    return reviewPeriod;
}

export async function getAll(userId: number) {
    return prisma.reviewPeriod.findMany({
        where: { userId },
        orderBy: { startDate: 'asc' },
    });
}

export async function getOne(userId: number, id: number) {
    return prisma.reviewPeriod.findFirst({
        where: { id, userId },
    });
}

export async function update(userId: number, id: number, data: UpdateReviewPeriodInput) {
    const existing = await prisma.reviewPeriod.findFirst({
        where: { id, userId },
    });

    if (!existing) {
        throw { status: 404, message: 'Review period not found' };
    }

    const startDate = data.startDate ? new Date(data.startDate) : existing.startDate;
    const endDate = data.endDate ? new Date(data.endDate) : existing.endDate;

    if (startDate > endDate) {
        throw { status: 400, message: 'startDate must be before or equal to endDate' };
    }

    const reviewPeriod = await prisma.reviewPeriod.update({
        where: { id },
        data: {
            ...data,
            ...(data.startDate ? { startDate } : {}),
            ...(data.endDate ? { endDate } : {}),
        },
        include: reviewPeriodInclude,
    });

    await generateForReviewPeriod(reviewPeriod);

    return reviewPeriod;
}

export async function remove(userId: number, id: number) {
    const existing = await prisma.reviewPeriod.findFirst({
        where: { id, userId },
    });

    if (!existing) {
        throw { status: 404, message: 'Review period not found' };
    }

    await clearPendingForReviewPeriod(id);
    await prisma.reviewPeriod.delete({ where: { id } });
}
