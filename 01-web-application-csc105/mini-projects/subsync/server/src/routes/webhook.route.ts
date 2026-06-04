import { Router } from 'express';
import express from 'express';
import * as webhookController from '../controllers/webhook.controller.js';

const webhookRouter = Router();

webhookRouter.post('/qstash', express.text({ type: 'application/json' }), webhookController.handleQStash);
webhookRouter.post(
    '/qstash/daily-reminders',
    express.text({ type: 'application/json' }),
    webhookController.handleDailyReminderCheck,
);

export default webhookRouter;
