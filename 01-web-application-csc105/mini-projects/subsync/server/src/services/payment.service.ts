import fs from "node:fs/promises";
import path from "node:path";
import { prisma } from "../database/prisma.js";
import type { CreatePaymentInput } from "../validations/payment.validation.js";

async function getAccessibleSubscription(userId: number, subscriptionId: number) {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true },
    });

    if (!user) {
        throw { status: 401, message: "User not found" };
    }

    const subscription = await prisma.subscription.findFirst({
        where: {
            id: subscriptionId,
            OR: [
                { userId },
                { participants: { some: { email: user.email } } },
            ],
        },
    });

    if (!subscription) {
        throw { status: 403, message: "You cannot access this subscription" };
    }

    return subscription;
}

async function checkOwner(userId: number, subscriptionId: number) {
    const subscription = await prisma.subscription.findFirst({
        where: { id: subscriptionId, userId },
    });

    if (!subscription) {
        throw { status: 403, message: "Only the subscription owner can approve payments" };
    }
}

async function checkOwnerOrPayer(userId: number, payment: { subscriptionId: number; paidByUserId: number }) {
    if (payment.paidByUserId === userId) {
        return;
    }

    await checkOwner(userId, payment.subscriptionId);
}

export async function create(userId: number, data: CreatePaymentInput, file?: Express.Multer.File) {
    await getAccessibleSubscription(userId, data.subscriptionId);

    if (!file) {
        throw { status: 400, message: "Receipt file is required" };
    }

    return prisma.payment.create({
        data: {
            subscriptionId: data.subscriptionId,
            paidByUserId: userId,
            amountCents: data.amountCents,
            cycleDate: new Date(data.cycleDate),
            receiptPath: file.filename,
            receiptMimeType: file.mimetype,
        },
        include: { paidBy: true },
    });
}

export async function list(userId: number, subscriptionId: number) {
    await getAccessibleSubscription(userId, subscriptionId);

    return prisma.payment.findMany({
        where: { subscriptionId },
        orderBy: { createdAt: "desc" },
        include: { paidBy: true },
    });
}

export async function approve(userId: number, paymentId: number) {
    const payment = await prisma.payment.findUnique({
        where: { id: paymentId },
    });

    if (!payment) {
        throw { status: 404, message: "Payment not found" };
    }

    await checkOwnerOrPayer(userId, payment);

    return prisma.payment.update({
        where: { id: paymentId },
        data: { status: "APPROVED" },
    });
}

export async function remove(userId: number, paymentId: number) {
    const payment = await prisma.payment.findUnique({
        where: { id: paymentId },
    });

    if (!payment) {
        throw { status: 404, message: "Payment not found" };
    }

    await checkOwnerOrPayer(userId, payment);

    if (payment.receiptPath) {
        await fs.unlink(path.resolve("uploads", "receipts", payment.receiptPath)).catch(() => {});
    }

    return prisma.payment.delete({
        where: { id: paymentId },
    });
}

export async function getReceipt(userId: number, paymentId: number) {
    const payment = await prisma.payment.findUnique({
        where: { id: paymentId },
    });

    if (!payment || !payment.receiptPath) {
        throw { status: 404, message: "Receipt not found" };
    }

    await getAccessibleSubscription(userId, payment.subscriptionId);

    return {
        absolutePath: path.resolve("uploads", "receipts", payment.receiptPath),
        mimeType: payment.receiptMimeType ?? "application/octet-stream",
    };
}
