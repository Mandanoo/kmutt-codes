import { z } from 'zod';

export const addParticipantSchema = z.object({
    email: z.string().email('Invalid email address'),
});

export type AddParticipantInput = z.infer<typeof addParticipantSchema>;
