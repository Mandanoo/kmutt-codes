import { prisma } from '../database/prisma.js';
import type { AddParticipantInput } from '../validations/participant.validation.js';
import { sendParticipantAddedEmail } from '../lib/email.js';

async function getCurrentUserEmail(userId: number): Promise<string | null> {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true },
    });

    return user?.email ?? null;
}

async function checkOwnership(userId: number, subscriptionId: number) {
    const subscription = await prisma.subscription.findFirst({
        where: { id: subscriptionId, userId },
    });
    if (!subscription) {
        throw { status: 404, message: 'Subscription not found' };
    }
}

async function canAccessSubscription(userId: number, subscriptionId: number) {
    const currentUserEmail = await getCurrentUserEmail(userId);

    const subscription = await prisma.subscription.findFirst({
        where: currentUserEmail
            ? {
                id: subscriptionId,
                OR: [
                    { userId },
                    { participants: { some: { email: currentUserEmail } } },
                ],
            }
            : { id: subscriptionId, userId },
    });

    if (!subscription) {
        throw { status: 404, message: 'Subscription not found' };
    }
}

export async function getAll(userId: number, subscriptionId: number) {
    await canAccessSubscription(userId, subscriptionId);
    return prisma.subscriptionParticipant.findMany({
        where: { subscriptionId },
    });
}

export async function add(userId: number, subscriptionId: number, data: AddParticipantInput) {
    await checkOwnership(userId, subscriptionId);
    const existing = await prisma.subscriptionParticipant.findUnique({
        where: { subscriptionId_email: { subscriptionId, email: data.email } },
    });
    if (existing) {
        throw { status: 409, message: 'Participant already added' };
    }
    const participant = await prisma.subscriptionParticipant.create({
        data: { subscriptionId, email: data.email },
    });

    const subscriptionWithRelations = await prisma.subscription.findUnique({
        where: { id: subscriptionId },
        include: { user: true, participants: true, category: true },
    });

    if (subscriptionWithRelations) {
        try {
            await sendParticipantAddedEmail(subscriptionWithRelations, data.email);
        } catch (err) {
            console.error('Failed to send participant added email:', err);
        }
    }

    return participant;
}

export async function remove(userId: number, subscriptionId: number, participantId: number) {
    await checkOwnership(userId, subscriptionId);
    const participant = await prisma.subscriptionParticipant.findFirst({
        where: { id: participantId, subscriptionId },
    });
    if (!participant) {
        throw { status: 404, message: 'Participant not found' };
    }
    await prisma.subscriptionParticipant.delete({ where: { id: participantId } });
}
