import { z } from 'zod';

export const signUpSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[a-z]/, "Password must include a lowercase letter")
        .regex(/[A-Z]/, "Password must include an uppercase letter")
        .regex(/\d/, "Password must include a digit")
        .regex(/[^A-Za-z0-9]/, "Password must include a special character"),
    displayName: z.string().min(1, "Display name is required"),
});

export const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(1, "Password is required"),
});

export const updateUserSchema = z.object({
    displayName: z.string().min(1, "Display name is required").optional(),
    email: z.string().email("Invalid email format").optional(),
    profileImage: z.string().max(4_500_000, "Profile image is too large").nullable().optional(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(/[a-z]/, "Password must include a lowercase letter")
        .regex(/[A-Z]/, "Password must include an uppercase letter")
        .regex(/\d/, "Password must include a digit")
        .regex(/[^A-Za-z0-9]/, "Password must include a special character")
        .optional(),
});

export type SignupInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
