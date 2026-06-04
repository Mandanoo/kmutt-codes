import type { Request, Response } from 'express';
import * as reminderService from '../services/reminder.service.js';

export async function getAll(req: Request, res: Response): Promise<void> {
    try {
        const reminders = await reminderService.getAll(req.user!.userId);
        res.json(reminders);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}

export async function markAsRead(req: Request, res: Response): Promise<void> {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            res.status(400).json({ error: 'Invalid reminder id' });
            return;
        }

        await reminderService.markAsRead(id, req.user!.userId);
        res.status(204).end();
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' });
    }
}