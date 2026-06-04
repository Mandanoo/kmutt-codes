import type { Request, Response } from 'express';
import {
    createReviewPeriodSchema,
    updateReviewPeriodSchema,
} from '../validations/reviewPeriod.validation.js';
import * as reviewPeriodService from '../services/reviewPeriod.service.js';

function getIdParam(value: string | string[] | undefined): number | null {
    if (Array.isArray(value)) {
        return null;
    }

    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}

export async function create(req: Request, res: Response): Promise<void> {
    const result = createReviewPeriodSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const reviewPeriod = await reviewPeriodService.create(req.user!.userId, result.data);
        res.status(201).json(reviewPeriod);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function getAll(req: Request, res: Response): Promise<void> {
    try {
        const reviewPeriods = await reviewPeriodService.getAll(req.user!.userId);
        res.json(reviewPeriods);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function getOne(req: Request, res: Response): Promise<void> {
    const id = getIdParam(req.params.id);
    if (!id) {
        res.status(400).json({ error: 'Invalid review period id' });
        return;
    }

    try {
        const reviewPeriod = await reviewPeriodService.getOne(req.user!.userId, id);

        if (!reviewPeriod) {
            res.status(404).json({ error: 'Review period not found' });
            return;
        }

        res.json(reviewPeriod);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function update(req: Request, res: Response): Promise<void> {
    const id = getIdParam(req.params.id);
    if (!id) {
        res.status(400).json({ error: 'Invalid review period id' });
        return;
    }

    const result = updateReviewPeriodSchema.safeParse(req.body);
    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const reviewPeriod = await reviewPeriodService.update(req.user!.userId, id, result.data);
        res.json(reviewPeriod);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function remove(req: Request, res: Response): Promise<void> {
    const id = getIdParam(req.params.id);
    if (!id) {
        res.status(400).json({ error: 'Invalid review period id' });
        return;
    }

    try {
        await reviewPeriodService.remove(req.user!.userId, id);
        res.status(204).end();
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}
