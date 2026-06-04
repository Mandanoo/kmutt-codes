import type { Request, Response } from "express";
import { createSubscriptionSchema, updateSubscriptionSchema } from "../validations/subscription.validation.js";
import * as subscriptionService from "../services/subscription.service.js";

export async function create(req: Request, res: Response): Promise<void> {
    const result = createSubscriptionSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const subscription = await subscriptionService.create(
            req.user!.userId,
            result.data
        );
        res.status(201).json(subscription);
    } catch (err) {
        const error = err as { status?: number, message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function getAll(req: Request, res: Response): Promise<void> {
    try {
        const includeShared = req.query.includeShared === 'true';
        const subscriptions = await subscriptionService.getAll(req.user!.userId, includeShared);
        res.json(subscriptions);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function getOne(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid subscription id' });
        return;
    }

    try {
        const subscription = await subscriptionService.getOne(req.user!.userId, id);

        if (!subscription) {
            res.status(404).json({ error: 'Subscription not found' });
            return;
        }

        res.json(subscription);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function update(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid subscription id' });
        return;
    }

    const result = updateSubscriptionSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const subscription = await subscriptionService.update(
            req.user!.userId,
            id,
            result.data,
        );
        res.json(subscription);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function remove(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid subscription id' });
        return;
    }

    try {
        await subscriptionService.remove(req.user!.userId, id);
        res.status(204).send();
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}
