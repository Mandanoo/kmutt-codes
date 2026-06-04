import { Client } from '@upstash/qstash';
import { env } from '../config/env.js';

const qstash = new Client({
    token: env.qstashToken,
    baseUrl: env.qstashBaseUrl,
});

export async function scheduleReminder(reminderId: number, triggerDate: Date):
    Promise<void> {
        if (!env.qstashToken) {
            console.warn(`QStash token is not configured; skipping schedule for reminder ${reminderId}.`);
            return;
        }

        const delaySeconds = Math.max(0, Math.floor((triggerDate.getTime() - Date.now()) / 1000));

        await qstash.publishJSON({
            url: `${env.appUrl}/api/webhooks/qstash`,
            body: { reminderId },
            delay: delaySeconds,
        });
}
