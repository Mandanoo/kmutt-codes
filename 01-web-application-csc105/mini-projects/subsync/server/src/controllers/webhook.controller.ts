import type { Request, Response } from 'express';
import { Receiver } from '@upstash/qstash';
import { env } from '../config/env.js';
import * as reminderService from '../services/reminder.service.js';

const receiver = new Receiver({
    currentSigningKey: env.qstashCurrentSigningKey,
    nextSigningKey: env.qstashNextSigningKey,
});

async function verifyQStashRequest(req: Request, res: Response): Promise<string | null> {
    const rawBody = req.body as string;
    const signature = req.headers['upstash-signature'];

    if (typeof rawBody !== 'string' || typeof signature !== 'string') {
        res.status(400).json({ error: 'Invalid webhook request' });
        return null;
    }

    try {
        await receiver.verify({ signature, body: rawBody });
    } catch {
        res.status(401).json({ error: 'Invalid signature' });
        return null;
    }

    return rawBody;
}

export async function handleQStash(req: Request, res: Response): Promise<void> {
    const rawBody = await verifyQStashRequest(req, res);
    if (rawBody === null) {
        return;
    }

    let reminderId: number;

    try {
        const parsed = JSON.parse(rawBody) as { reminderId?: number };
        if (!Number.isInteger(parsed.reminderId) || parsed.reminderId! <= 0) {
            res.status(400).json({ error: 'Invalid reminder id' });
            return;
        }
        reminderId = parsed.reminderId as number;
    } catch {
        res.status(400).json({ error: 'Invalid JSON body' });
        return;
    }

    try {
        await reminderService.deliverReminderById(reminderId);
        res.status(200).end();
    } catch {
        res.status(500).json({ error: 'Failed to send reminder email' });
    }
}

export async function handleDailyReminderCheck(
    req: Request,
    res: Response,
): Promise<void> {
    const rawBody = await verifyQStashRequest(req, res);
    if (rawBody === null) {
        return;
    }

    try {
        const result = await reminderService.processDueReminders();
        res.status(200).json(result);
    } catch {
        res.status(500).json({ error: 'Failed to process due reminders' });
    }
}
