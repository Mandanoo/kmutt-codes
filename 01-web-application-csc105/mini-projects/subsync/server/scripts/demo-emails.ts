// Demo script: sends every email template variant to DEMO_EMAIL via real SMTP.
// Bypasses the reminder/QStash flow — calls send functions directly with fixture data.
//
// Usage:
//   1. Ensure .env has SMTP_USER, SMTP_PASS, FROM_EMAIL set
//   2. Optionally set DEMO_EMAIL (defaults to FROM_EMAIL)
//   3. From server/, run: npm run demo:emails
//
// Today's reference date in fixtures: 2026-04-30

import 'dotenv/config';
import { env } from '../src/config/env.js';
import {
    sendConfirmationEmail,
    sendRenewalReminderEmail,
    sendParticipantAddedEmail,
    sendTrialEndingEmail,
    sendExamModeReminderEmail,
    type SubscriptionWithRelations,
} from '../src/lib/email.js';

const demoTo = process.env.DEMO_EMAIL || env.fromEmail;

if (!env.smtpUser || !env.smtpPass || !env.fromEmail) {
    console.error('Missing SMTP_USER / SMTP_PASS / FROM_EMAIL in .env. Aborting.');
    process.exit(1);
}

if (!demoTo) {
    console.error('No demo recipient. Set DEMO_EMAIL or FROM_EMAIL in .env.');
    process.exit(1);
}

console.log(`\nSending demo emails to: ${demoTo}\n`);

const TODAY = new Date('2026-04-30T12:00:00Z');
const daysAfter = (days: number) => new Date(TODAY.getTime() + days * 86_400_000);

const sharedUser = {
    id: 1,
    name: 'Demo Owner',
    email: demoTo,
    passwordHash: '',
    createdAt: TODAY,
    updatedAt: TODAY,
};

const category = {
    id: 1,
    name: 'Streaming',
    icon: null,
    createdAt: TODAY,
    updatedAt: TODAY,
};

function makeParticipant(id: number, email: string, subscriptionId: number) {
    return {
        id,
        subscriptionId,
        email,
        name: null,
        createdAt: TODAY,
        updatedAt: TODAY,
    };
}

const baseSub = {
    userId: 1,
    categoryId: 1,
    customIntervalUnit: null,
    customIntervalValue: null,
    notes: null,
    cancelledAt: null,
    createdAt: TODAY,
    updatedAt: TODAY,
    user: sharedUser,
    category,
};

// 1. Confirmation - active sub with shared participants
const confirmActive: SubscriptionWithRelations = {
    ...baseSub,
    id: 101,
    appName: 'YouTube Premium',
    planName: 'Family (5 members)',
    priceCents: 25900,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: TODAY,
    nextBillingDate: daysAfter(30),
    status: 'ACTIVE',
    isAutoPay: true,
    trialEndsAt: null,
    participants: [
        makeParticipant(1, 'alice@example.com', 101),
        makeParticipant(2, 'bob@example.com', 101),
    ],
} as SubscriptionWithRelations;

// 2. Confirmation - trial state
const confirmTrial: SubscriptionWithRelations = {
    ...baseSub,
    id: 102,
    appName: 'Figma Pro',
    planName: 'Pro (1 editor)',
    priceCents: 54000,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: TODAY,
    nextBillingDate: daysAfter(15),
    status: 'TRIAL',
    isAutoPay: true,
    trialEndsAt: daysAfter(15),
    participants: [],
} as SubscriptionWithRelations;

// 3. Renewal - shared sub (fires owner + participant variants)
const renewalShared: SubscriptionWithRelations = {
    ...baseSub,
    id: 103,
    appName: 'YouTube Premium',
    planName: 'Family (5 members)',
    priceCents: 25900,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: daysAfter(-180),
    nextBillingDate: daysAfter(7),
    status: 'ACTIVE',
    isAutoPay: true,
    trialEndsAt: null,
    participants: [makeParticipant(10, demoTo, 103)],
} as SubscriptionWithRelations;

// 4. Renewal - manual pay (Heads-up callout)
const renewalManual: SubscriptionWithRelations = {
    ...baseSub,
    id: 104,
    appName: 'Notion Team',
    planName: 'Team Plus',
    priceCents: 80000,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: daysAfter(-90),
    nextBillingDate: daysAfter(3),
    status: 'ACTIVE',
    isAutoPay: false,
    trialEndsAt: null,
    participants: [],
} as SubscriptionWithRelations;

// 5. Participant added - shared with demo address
const participantSub: SubscriptionWithRelations = {
    ...baseSub,
    id: 105,
    appName: 'Notion Team',
    planName: 'Team Plus',
    priceCents: 80000,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: daysAfter(-30),
    nextBillingDate: daysAfter(15),
    status: 'ACTIVE',
    isAutoPay: true,
    trialEndsAt: null,
    participants: [
        makeParticipant(20, 'alice@example.com', 105),
        makeParticipant(21, 'bob@example.com', 105),
        makeParticipant(22, 'carol@example.com', 105),
    ],
} as SubscriptionWithRelations;

// 6. Trial ending - 1 day, auto-pay (matches design 05)
const trialEndingAuto: SubscriptionWithRelations = {
    ...baseSub,
    id: 106,
    appName: 'Figma Pro',
    planName: 'Pro (1 editor)',
    priceCents: 54000,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: daysAfter(-13),
    nextBillingDate: daysAfter(1),
    status: 'TRIAL',
    isAutoPay: true,
    trialEndsAt: daysAfter(1),
    participants: [],
} as SubscriptionWithRelations;

// 7. Trial ending - 3 days, manual pay (Heads-up callout variant)
const trialEndingManual: SubscriptionWithRelations = {
    ...baseSub,
    id: 107,
    appName: 'Adobe Creative Cloud',
    planName: 'All Apps',
    priceCents: 199000,
    currency: 'THB',
    billingCycle: 'MONTHLY',
    startDate: daysAfter(-11),
    nextBillingDate: daysAfter(3),
    status: 'TRIAL',
    isAutoPay: false,
    trialEndsAt: daysAfter(3),
    participants: [],
} as SubscriptionWithRelations;

// 8. Exam mode reminder - START phase (review Play Mode subs)
const playModeSubs: SubscriptionWithRelations[] = [
    {
        ...baseSub,
        id: 108,
        appName: 'Netflix',
        planName: 'Standard',
        priceCents: 41900,
        currency: 'THB',
        billingCycle: 'MONTHLY',
        startDate: daysAfter(-60),
        nextBillingDate: daysAfter(10),
        status: 'ACTIVE',
        isAutoPay: true,
        usageMode: 'PLAY',
        trialEndsAt: null,
        participants: [],
    } as SubscriptionWithRelations,
    {
        ...baseSub,
        id: 109,
        appName: 'Spotify',
        planName: 'Premium',
        priceCents: 14900,
        currency: 'THB',
        billingCycle: 'MONTHLY',
        startDate: daysAfter(-90),
        nextBillingDate: daysAfter(5),
        status: 'ACTIVE',
        isAutoPay: true,
        usageMode: 'PLAY',
        trialEndsAt: null,
        participants: [],
    } as SubscriptionWithRelations,
];

// 9. Exam mode reminder - END phase (review Study Mode subs)
const studyModeSubs: SubscriptionWithRelations[] = [
    {
        ...baseSub,
        id: 110,
        appName: 'Notion',
        planName: 'Plus',
        priceCents: 40000,
        currency: 'THB',
        billingCycle: 'MONTHLY',
        startDate: daysAfter(-120),
        nextBillingDate: daysAfter(20),
        status: 'ACTIVE',
        isAutoPay: true,
        usageMode: 'STUDY',
        trialEndsAt: null,
        participants: [],
    } as SubscriptionWithRelations,
    {
        ...baseSub,
        id: 111,
        appName: 'GitHub Copilot',
        planName: 'Pro',
        priceCents: 36500,
        currency: 'THB',
        billingCycle: 'MONTHLY',
        startDate: daysAfter(-60),
        nextBillingDate: daysAfter(15),
        status: 'ACTIVE',
        isAutoPay: true,
        usageMode: 'STUDY',
        trialEndsAt: null,
        participants: [],
    } as SubscriptionWithRelations,
];

const demoUser = { email: demoTo, displayName: 'Demo Owner' };

type Step = { label: string; run: () => Promise<void> };

const steps: Step[] = [
    {
        label: '1/9  Confirmation — created (active, shared)',
        run: () => sendConfirmationEmail(confirmActive, 'created'),
    },
    {
        label: '2/9  Confirmation — created (trial state)',
        run: () => sendConfirmationEmail(confirmTrial, 'created'),
    },
    {
        label: '3/9  Renewal reminder — owner + participant (7 days, auto-pay)',
        run: () => sendRenewalReminderEmail(renewalShared, 7),
    },
    {
        label: '4/9  Renewal reminder — owner (3 days, manual pay)',
        run: () => sendRenewalReminderEmail(renewalManual, 3),
    },
    {
        label: '5/9  Participant added (design 04)',
        run: () => sendParticipantAddedEmail(participantSub, demoTo),
    },
    {
        label: '6/9  Trial ending — 1 day, auto-pay (design 05)',
        run: () => sendTrialEndingEmail(trialEndingAuto, 1),
    },
    {
        label: '7/9  Trial ending — 3 days, manual pay',
        run: () => sendTrialEndingEmail(trialEndingManual, 3),
    },
    {
        label: '8/9  Exam mode — START (review Play Mode subs)',
        run: () => sendExamModeReminderEmail({
            user: demoUser,
            examName: 'Final Exams Week',
            examStartDate: TODAY,
            examEndDate: daysAfter(7),
            phase: 'START',
            subscriptions: playModeSubs,
        }),
    },
    {
        label: '9/9  Exam mode — END (review Study Mode subs)',
        run: () => sendExamModeReminderEmail({
            user: demoUser,
            examName: 'Midterm Review',
            examStartDate: daysAfter(-7),
            examEndDate: TODAY,
            phase: 'END',
            subscriptions: studyModeSubs,
        }),
    },
];

let sent = 0;
for (const step of steps) {
    process.stdout.write(`${step.label} ... `);
    try {
        await step.run();
        sent += 1;
        console.log('sent');
    } catch (err) {
        console.log('FAILED');
        console.error(err);
    }
}

console.log(`\nDone. Sent ${sent}/${steps.length} emails to ${demoTo}.`);
console.log('\nCompare against design files:');
console.log('  Step 3 participant variant → 03-renewal-reminder-participant.html');
console.log('  Step 5                     → 04-participant-invitation.html');
console.log('  Step 6                     → 05-trial-ending.html');
console.log('  Steps 8, 9                 → exam mode (Study/Play) reminders');
console.log('  Steps 1, 2, 3-owner, 4, 7  → extrapolated from the design system\n');
