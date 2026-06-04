
import { z } from "zod";

export const createPaymentSchema = z.object({
    subscriptionId: z.coerce.number().int().positive(),
    amountCents: z.coerce.number().int().positive(),
    cycleDate: z.string().datetime(),
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
