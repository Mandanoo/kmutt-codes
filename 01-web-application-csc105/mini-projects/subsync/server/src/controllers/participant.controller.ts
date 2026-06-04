import type { Request, Response } from 'express';
import { addParticipantSchema } from '../validations/participant.validation.js';
import * as participantService from '../services/participant.service.js';

export async function getAll(req: Request, res: Response): Promise<void> {
    const subscriptionId = Number(req.params.id);
    if (!Number.isInteger(subscriptionId) || subscriptionId <= 0) {
        res.status(400).json({ error: 'Invalid subscription id' });
        return;
    }
    try {
        const participants = await participantService.getAll(req.user!.userId, subscriptionId);
        res.json(participants);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function add(req: Request, res: Response): Promise<void> {
    const subscriptionId = Number(req.params.id);
    if (!Number.isInteger(subscriptionId) || subscriptionId <= 0) {
        res.status(400).json({ error: 'Invalid subscription id' });
        return;
    }
    const result = addParticipantSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }
    try {
        const participant = await participantService.add(req.user!.userId, subscriptionId, result.data);
        res.status(201).json(participant);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function remove(req: Request, res: Response): Promise<void> {
    const subscriptionId = Number(req.params.id);
    const participantId = Number(req.params.participantId);
    if (!Number.isInteger(subscriptionId) || subscriptionId <= 0 ||
        !Number.isInteger(participantId) || participantId <= 0) {
        res.status(400).json({ error: 'Invalid id' });
        return;
    }
    try {
        await participantService.remove(req.user!.userId, subscriptionId, participantId);
        res.status(204).send();
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}
