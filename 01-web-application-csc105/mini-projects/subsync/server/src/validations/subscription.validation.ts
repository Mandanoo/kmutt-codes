import { z } from 'zod';

const subscriptionBaseSchema = z.object({
    categoryId: z.number().int().positive(),
    appName: z.string().min(1, 'App name is required'),
    planName: z.string().optional(),
    priceCents: z.number().int().min(0, 'Price cannot be negative'),
    currency: z.enum(['THB', 'MMK', 'IDR', 'USD']).default('THB'),
    billingCycle: z.enum(['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY', 'CUSTOM']),
    customIntervalUnit: z.enum(['DAYS', 'MONTHS', 'YEARS']).optional(),
    customIntervalValue: z.number().int().positive().optional(),
    startDate: z.string().datetime({ message: 'Invalid date format' }),
    status: z.enum(['ACTIVE', 'TRIAL', 'PAUSED', 'CANCELLED']).default('ACTIVE'),
    isAutoPay: z.boolean().default(false),
    usageMode: z.enum(['STUDY', 'PLAY']).nullable().optional(),
    trialEndsAt: z.string().datetime().optional(),
    notes: z.string().optional(),
});

export const createSubscriptionSchema = subscriptionBaseSchema.refine(
    (data) => {
        if (data.billingCycle === 'CUSTOM') {
            return data.customIntervalUnit !== undefined && data.customIntervalValue !== undefined;
        }
        return true;
    },
    {
        message: 'customIntervalUnit and customIntervalValue is required when billingCycle is CUSTOM',
        path: ['customIntervalUnit'],
    }
);

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;

export const updateSubscriptionSchema = subscriptionBaseSchema
    .omit({ trialEndsAt: true })
    .partial()
    .extend({
        trialEndsAt: z.string().datetime().nullable().optional(),
    })
    .refine(
    (data) => {
        if (data.billingCycle === 'CUSTOM') {
            return data.customIntervalUnit !== undefined && data.customIntervalValue !== undefined;
        }
        return true;
    },
    {
        message: 'customIntervalUnit and customIntervalValue is required when billingCycle is CUSTOM',
        path: ['customIntervalUnit'],
    }
);

export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;
