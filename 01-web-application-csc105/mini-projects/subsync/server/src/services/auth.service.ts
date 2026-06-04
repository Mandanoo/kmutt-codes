import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../database/prisma.js';
import { env } from '../config/env.js';
import type { AuthPayLoad } from "../middlewares/auth.middleware.js";
import type { SignupInput, LoginInput, UpdateUserInput } from "../validations/auth.validation.js";

function generateToken(payload: AuthPayLoad): string {
    return jwt.sign(payload, env.jwtSecret, { expiresIn: '7d' });
}

function sanitizeUser(user: { id: number, email: string, displayName: string, profileImage?: string | null }) {
    return { id: user.id, email: user.email, displayName: user.displayName, profileImage: user.profileImage ?? null };
}

export async function signup(data: SignupInput) {
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) {
        throw { status: 409, message: 'Email already registerd' };
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: { email: data.email, passwordHash, displayName: data.displayName },
    });

    const token = generateToken({ userId: user.id });
    return { token, user: sanitizeUser(user) };
}

export async function login(data: LoginInput) {
    const user = await prisma.user.findUnique({ where: { email: data.email }});
    if (!user) {
        throw { status: 401, message: 'Invalid email or password' };
    }

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) {
        throw { status: 401, message: 'Invalid email or password' };
    }

    const token = generateToken({ userId: user.id });
    return { token, user: sanitizeUser(user) };
}

export async function deleteAccount(userId: number) {
    const user = await prisma.user.findUnique({ where: { id: userId }});
    if (!user) {
        throw { status: 404, message: 'User not found' };
    }

    await prisma.user.delete({ where: { id: userId }});
}

export async function updateUser(userId: number, data: UpdateUserInput) {
    if (data.email) {
        const existing = await prisma.user.findUnique({ where: { email: data.email } });
        if (existing && existing.id !== userId) {
            throw { status: 409, message: 'Email already in use' };
        }
    }

    const updateData: { displayName?: string; email?: string; passwordHash?: string; profileImage?: string | null } = {};
    if (data.displayName) updateData.displayName = data.displayName;
    if (data.email) updateData.email = data.email;
    if (data.profileImage !== undefined) updateData.profileImage = data.profileImage;
    if (data.password) updateData.passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.update({ where: { id: userId }, data: updateData });
    return { user: sanitizeUser(user) };
}

export async function me(userId: number) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            id: true,
            email: true,
            displayName: true,
            profileImage: true,
            createdAt: true
        },
    });

    if (!user) {
        throw { status: 404, message: 'User not found' };
    }

    return { user };
}
