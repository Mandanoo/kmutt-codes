import type { Request, Response } from "express";
import { signUpSchema, loginSchema, updateUserSchema } from "../validations/auth.validation.js";
import * as authService from '../services/auth.service.js';

const AUTH_COOKIE_NAME = "token";

const authCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
};

export async function signup(req: Request, res: Response): Promise<void> {
    const result = signUpSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const data = await authService.signup(result.data);

        res.cookie(AUTH_COOKIE_NAME, data.token, authCookieOptions);

        res.status(201).json({
            user: data.user,
            message: "Signup successful",
        });

    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function login(req: Request, res: Response): Promise<void> {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const data = await authService.login(result.data);

        res.cookie(AUTH_COOKIE_NAME, data.token, authCookieOptions);

        res.json({
            user: data.user,
            message: "Login successful",
        });

    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function logout(_req: Request, res: Response): Promise<void> {
    res.clearCookie(AUTH_COOKIE_NAME, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });

    res.json({ message: "Logged out" });
}


export async function deleteAccount(req: Request, res: Response): Promise<void> {
    try {
        await authService.deleteAccount(req.user!.userId);
        res.status(204).end();
    } catch (err) {
        const error = err as { status?: number, message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function updateUser(req: Request, res: Response): Promise<void> {
    const result = updateUserSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const data = await authService.updateUser(req.user!.userId, result.data);
        res.json({ user: data.user, message: "Profile updated" });
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function me(req: Request, res: Response): Promise<void> {
    try {
        const data = await authService.me(req.user!.userId);
        res.json(data);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}