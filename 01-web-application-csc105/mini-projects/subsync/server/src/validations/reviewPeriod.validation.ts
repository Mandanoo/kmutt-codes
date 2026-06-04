import { z } from 'zod';

const reviewPeriodBaseSchema = z.object({
    mode: z.enum(['EXAM', 'BREAK']),
    startDate: z.string().datetime({ message: 'Invalid start date format' }),
    endDate: z.string().datetime({ message: 'Invalid end date format' }),
    note: z.string().optional(),
});

function hasValidDateRange(data: { startDate?: string; endDate?: string }) {
    if (!data.startDate || !data.endDate) {
        return true;
    }

    return new Date(data.startDate) <= new Date(data.endDate);
}

export const createReviewPeriodSchema = reviewPeriodBaseSchema.refine(hasValidDateRange, {
    message: 'startDate must be before or equal to endDate',
    path: ['endDate'],
});

export const updateReviewPeriodSchema = reviewPeriodBaseSchema.partial().refine(hasValidDateRange, {
    message: 'startDate must be before or equal to endDate',
    path: ['endDate'],
});

export type CreateReviewPeriodInput = z.infer<typeof createReviewPeriodSchema>;
export type UpdateReviewPeriodInput = z.infer<typeof updateReviewPeriodSchema>;
