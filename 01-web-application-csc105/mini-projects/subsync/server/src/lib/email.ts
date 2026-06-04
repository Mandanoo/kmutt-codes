import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import type { Prisma } from '../generated/prisma/client.js';

export type SubscriptionWithRelations = Prisma.SubscriptionGetPayload<{
    include: {
        user: true;
        participants: true,
        category: true;
    };
}>;

export type ModeReminderSubscription = Prisma.SubscriptionGetPayload<{
    include: {
        category: true;
    };
}>;

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
    },
});

function canSendEmail(): boolean {
    return Boolean(env.smtpUser && env.smtpPass && env.fromEmail);
}

function formatPrice(priceCents: number, currency: string): string {
    return `${(priceCents / 100).toFixed(2)} ${currency}`;
}

function formatDate(date: Date): string {
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatReminderLabel(daysUntil: number): string {
    if (daysUntil === 0) {
        return 'today';
    }
    return daysUntil === 1 ? '1 day' : `${daysUntil} days`;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

const BRAND_NAVY = '#1B2B4B';
const ACCENT_CYAN = '#2DD4BF';
const TEXT_BODY = '#374151';
const TEXT_MUTED = '#6b7280';
const TEXT_FOOTER = '#9ca3af';
const BORDER = '#e5e7eb';
const PAGE_BG = '#f6f8fb';
const FONT_STACK = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
const DEFAULT_FOOTER = 'Sent by SubSync - your subscription tracker.';
const HEADER_GRADIENT_FROM = '#1e3a8a';
const HEADER_GRADIENT_TO = '#5b21b6';
const HEADER_GRADIENT_FALLBACK = '#3730a3';
const HEADER_TAG_COLOR = '#c4b5fd';
const CTA_PURPLE = '#8b5cf6';
const FOOTER_BG = '#fafbfc';
const CALLOUT_TEXT = '#0f1b2d';
const HERO_DARK_EYEBROW = '#c4b5fd';
const HERO_DARK_SUBTEXT = '#9ca3af';

type EmailRow = { label: string; value: string };

type StatusPill = {
    label: string;
    bg: string;
    border: string;
    text: string;
    dot?: string;
};

type HeroDuoCell = {
    eyebrow: string;
    eyebrowColor: string;
    bg: string;
    border: string;
    big: string;
    sub: string;
};

type HeroCard =
    | { kind: 'dark'; eyebrow: string; amount: string; unit: string; subtext: string }
    | { kind: 'duo'; left: HeroDuoCell; right: HeroDuoCell };

type Callout = {
    bg: string;
    border: string;
    leadColor?: string;
    lead?: string;
    body: string;
};

type CTA = { label: string; href: string };

type BuildEmailOptions = {
    title: string;
    preheader?: string;
    headerTag?: string;
    accentColor?: string;
    statusPill?: StatusPill;
    intro?: string;
    heroCard?: HeroCard;
    rows?: EmailRow[];
    callout?: Callout;
    cta?: CTA;
    secondary?: string;
    footer?: string;
    footerLine?: string;
};

function renderHeroDuoCell(cell: HeroDuoCell): string {
    return `<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:${cell.bg}; border:1px solid ${cell.border}; border-radius:10px;">
        <tr>
            <td style="padding:18px 18px;">
                <div style="font-family:${FONT_STACK}; font-size:11px; font-weight:600; letter-spacing:0.6px; text-transform:uppercase; color:${cell.eyebrowColor}; padding-bottom:6px;">${escapeHtml(cell.eyebrow)}</div>
                <div style="font-family:${FONT_STACK}; font-size:22px; line-height:1.2; font-weight:700; color:${BRAND_NAVY};">${escapeHtml(cell.big)}</div>
                <div style="font-family:${FONT_STACK}; font-size:13px; color:${TEXT_MUTED}; padding-top:2px;">${escapeHtml(cell.sub)}</div>
            </td>
        </tr>
    </table>`;
}

function buildEmail(opts: BuildEmailOptions): { html: string; text: string } {
    const {
        title,
        preheader,
        headerTag,
        accentColor = ACCENT_CYAN,
        statusPill,
        intro,
        heroCard,
        rows = [],
        callout,
        cta,
        secondary,
        footer = DEFAULT_FOOTER,
        footerLine,
    } = opts;

    // ---------- Plain-text rendering ----------
    const textParts: string[] = [title, '='.repeat(title.length)];
    if (statusPill) {
        textParts.push('', `[${statusPill.label}]`);
    }
    if (intro) {
        textParts.push('', intro);
    }
    if (heroCard) {
        textParts.push('');
        if (heroCard.kind === 'dark') {
            textParts.push(`${heroCard.eyebrow}: ${heroCard.amount} ${heroCard.unit} (${heroCard.subtext})`);
        } else {
            textParts.push(`${heroCard.left.eyebrow}: ${heroCard.left.big} (${heroCard.left.sub})`);
            textParts.push(`${heroCard.right.eyebrow}: ${heroCard.right.big} (${heroCard.right.sub})`);
        }
    }
    if (rows.length > 0) {
        textParts.push('');
        for (const row of rows) {
            textParts.push(`${row.label}: ${row.value}`);
        }
    }
    if (callout) {
        textParts.push('');
        textParts.push(callout.lead ? `${callout.lead} ${callout.body}` : callout.body);
    }
    if (cta) {
        textParts.push('', `${cta.label}: ${cta.href}`);
    }
    if (secondary) {
        textParts.push('', secondary);
    }
    textParts.push('', '---', footer);
    if (footerLine) {
        textParts.push(footerLine);
    }
    const text = textParts.join('\n');

    // ---------- HTML rendering ----------
    const preheaderHtml = preheader
        ? `<div style="display:none; max-height:0; overflow:hidden; opacity:0; visibility:hidden; mso-hide:all; font-size:1px; line-height:1px; color:${PAGE_BG};">${escapeHtml(preheader)}</div>`
        : '';

    const headerTagHtml = headerTag
        ? `<td align="right" style="font-family:${FONT_STACK}; font-size:11px; font-weight:600; letter-spacing:1px; text-transform:uppercase; color:${HEADER_TAG_COLOR};">${escapeHtml(headerTag)}</td>`
        : '';

    const headerHtml = `<tr>
        <td style="background:linear-gradient(135deg, ${HEADER_GRADIENT_FROM} 0%, ${HEADER_GRADIENT_TO} 100%); background-color:${HEADER_GRADIENT_FALLBACK}; padding:26px 32px; border-bottom:3px solid ${accentColor};">
            <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                    <td align="left" style="font-family:${FONT_STACK}; font-size:20px; font-weight:700; letter-spacing:-0.3px; color:#ffffff;">
                        <span style="color:#ffffff;">Sub</span><span style="color:${ACCENT_CYAN};">Sync</span>
                    </td>
                    ${headerTagHtml}
                </tr>
            </table>
        </td>
    </tr>`;

    const pillRow = statusPill
        ? `<tr>
            <td style="padding-bottom:16px;">
                <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                    <tr>
                        <td style="background-color:${statusPill.bg}; color:${statusPill.text}; font-family:${FONT_STACK}; font-size:11px; font-weight:600; letter-spacing:0.6px; text-transform:uppercase; padding:6px 10px; border-radius:999px; border:1px solid ${statusPill.border};">${statusPill.dot ? `<span style="display:inline-block; width:6px; height:6px; background-color:${statusPill.dot}; border-radius:50%; vertical-align:middle; margin-right:6px;">&nbsp;</span>` : ''}${escapeHtml(statusPill.label)}</td>
                    </tr>
                </table>
            </td>
        </tr>`
        : '';

    const titleRow = `<tr>
        <td style="font-family:${FONT_STACK}; font-size:22px; line-height:1.3; font-weight:700; color:${BRAND_NAVY}; padding-bottom:12px;">${escapeHtml(title)}</td>
    </tr>`;

    const introRow = intro
        ? `<tr>
            <td style="font-family:${FONT_STACK}; font-size:15px; line-height:1.6; color:${TEXT_BODY}; padding-bottom:8px;">${escapeHtml(intro)}</td>
        </tr>`
        : '';

    const openingHtml = `<tr>
        <td style="padding:36px 32px 0 32px;">
            <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                ${pillRow}
                ${titleRow}
                ${introRow}
            </table>
        </td>
    </tr>`;

    let heroHtml = '';
    if (heroCard) {
        if (heroCard.kind === 'dark') {
            heroHtml = `<tr>
                <td style="padding:20px 32px 8px 32px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:${BRAND_NAVY}; border-radius:10px;">
                        <tr>
                            <td style="padding:20px 22px;">
                                <div style="font-family:${FONT_STACK}; font-size:11px; font-weight:600; letter-spacing:0.6px; text-transform:uppercase; color:${HERO_DARK_EYEBROW}; padding-bottom:8px;">${escapeHtml(heroCard.eyebrow)}</div>
                                <div style="font-family:${FONT_STACK}; font-size:34px; line-height:1; font-weight:700; color:#ffffff; padding-bottom:6px;">${escapeHtml(heroCard.amount)} <span style="font-size:16px; font-weight:500; color:${HERO_DARK_EYEBROW};">${escapeHtml(heroCard.unit)}</span></div>
                                <div style="font-family:${FONT_STACK}; font-size:13px; color:${HERO_DARK_SUBTEXT};">${escapeHtml(heroCard.subtext)}</div>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>`;
        } else {
            heroHtml = `<tr>
                <td style="padding:20px 32px 8px 32px;">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td width="50%" style="padding-right:6px;">${renderHeroDuoCell(heroCard.left)}</td>
                            <td width="50%" style="padding-left:6px;">${renderHeroDuoCell(heroCard.right)}</td>
                        </tr>
                    </table>
                </td>
            </tr>`;
        }
    }

    let rowsHtml = '';
    if (rows.length > 0) {
        const rowsPadTop = heroCard ? 8 : 20;
        const innerRows = rows.map((row, i) => {
            const isLast = i === rows.length - 1;
            const borderStyle = isLast ? '' : ` border-bottom:1px solid ${BORDER};`;
            return `<tr>
                <td style="padding:14px 18px;${borderStyle}">
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="left" style="font-family:${FONT_STACK}; font-size:13px; color:${TEXT_MUTED};">${escapeHtml(row.label)}</td>
                            <td align="right" style="font-family:${FONT_STACK}; font-size:14px; font-weight:600; color:${BRAND_NAVY};">${escapeHtml(row.value)}</td>
                        </tr>
                    </table>
                </td>
            </tr>`;
        }).join('');
        rowsHtml = `<tr>
            <td style="padding:${rowsPadTop}px 32px 8px 32px;">
                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="border:1px solid ${BORDER}; border-radius:10px; background-color:#ffffff;">
                    ${innerRows}
                </table>
            </td>
        </tr>`;
    }

    const calloutHtml = callout
        ? `<tr>
            <td style="padding:20px 32px 8px 32px;">
                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:${callout.bg}; border-left:3px solid ${callout.border}; border-radius:6px;">
                    <tr>
                        <td style="padding:14px 16px; font-family:${FONT_STACK}; font-size:14px; line-height:1.55; color:${CALLOUT_TEXT};">${callout.lead ? `<strong style="color:${callout.leadColor ?? CALLOUT_TEXT};">${escapeHtml(callout.lead)}</strong> ` : ''}${escapeHtml(callout.body)}</td>
                    </tr>
                </table>
            </td>
        </tr>`
        : '';

    const ctaHtml = cta
        ? `<tr>
            <td align="left" style="padding:24px 32px 8px 32px;">
                <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                    <tr>
                        <td align="center" bgcolor="${CTA_PURPLE}" style="border-radius:8px;">
                            <a href="${cta.href}" target="_blank" style="display:inline-block; padding:13px 26px; font-family:${FONT_STACK}; font-size:15px; font-weight:600; color:#ffffff; text-decoration:none; border-radius:8px; background-color:${CTA_PURPLE};">${escapeHtml(cta.label)}</a>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>`
        : '';

    const secondaryHtml = secondary
        ? `<tr>
            <td style="padding:18px 32px 28px 32px; font-family:${FONT_STACK}; font-size:13px; line-height:1.6; color:${TEXT_MUTED};">${escapeHtml(secondary)}</td>
        </tr>`
        : `<tr><td style="padding-bottom:20px; line-height:1px; font-size:1px;">&nbsp;</td></tr>`;

    const footerHtml = `<tr>
        <td style="background-color:${FOOTER_BG}; border-top:1px solid ${BORDER}; padding:20px 32px;">
            <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                    <td align="center" style="font-family:${FONT_STACK}; font-size:12px; line-height:1.6; color:${TEXT_FOOTER};">${escapeHtml(footer)}${footerLine ? `<br/>${escapeHtml(footerLine)}` : ''}</td>
                </tr>
            </table>
        </td>
    </tr>`;

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>${escapeHtml(title)}</title>
</head>
<body style="margin:0; padding:0; background-color:${PAGE_BG}; font-family:${FONT_STACK}; -webkit-font-smoothing:antialiased; color:${TEXT_BODY};">
${preheaderHtml}
<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:${PAGE_BG};">
    <tr>
        <td align="center" style="padding:32px 16px;">
            <table role="presentation" width="600" border="0" cellspacing="0" cellpadding="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 1px 3px rgba(15,27,45,0.06), 0 4px 16px rgba(15,27,45,0.06);">
                ${headerHtml}
                ${openingHtml}
                ${heroHtml}
                ${rowsHtml}
                ${calloutHtml}
                ${ctaHtml}
                ${secondaryHtml}
                ${footerHtml}
            </table>
        </td>
    </tr>
</table>
</body>
</html>`;

    return { html, text };
}

export async function sendConfirmationEmail(
    subscription: SubscriptionWithRelations,
    action: 'created' | 'updated',
): Promise<void> {
    if (!canSendEmail()) {
        console.warn('SMTP is not configured; skipping subscription confirmation email.');
        return;
    }

    const {
        appName,
        priceCents,
        currency,
        billingCycle,
        startDate,
        nextBillingDate,
        isAutoPay,
        trialEndsAt,
        participants,
    } = subscription;

    const verbPast = action === 'created' ? 'created' : 'updated';
    const verbProper = action === 'created' ? 'Created' : 'Updated';
    const cycleLabel = billingCycle.toLowerCase();
    const subject = `${appName} ${verbPast} on SubSync`;

    const rows: EmailRow[] = [
        { label: 'Plan', value: appName },
        { label: 'Amount', value: `${formatPrice(priceCents, currency)} per ${cycleLabel}` },
        { label: 'Start date', value: formatDate(startDate) },
        { label: 'Next billing', value: formatDate(nextBillingDate) },
        { label: 'Auto-pay', value: isAutoPay ? 'Enabled' : 'Disabled' },
    ];

    if (trialEndsAt) {
        rows.push({ label: 'Trial ends', value: formatDate(trialEndsAt) });
    }

    if (participants.length > 0) {
        rows.push({
            label: 'Shared with',
            value: participants.map((participant) => participant.email).join(', '),
        });
    }

    const calloutBody = trialEndsAt
        ? `Your free trial runs until ${formatDate(trialEndsAt)}. We'll remind you before it ends.`
        : `We'll remind you a few days before the next billing date on ${formatDate(nextBillingDate)}.`;

    const { html, text } = buildEmail({
        title: `${appName} ${verbPast}.`,
        preheader: `${appName} ${verbPast} on SubSync.`,
        headerTag: verbProper,
        accentColor: ACCENT_CYAN,
        statusPill: {
            label: `Subscription ${verbPast}`,
            bg: '#ecfeff',
            border: '#a5f3fc',
            text: '#0e7490',
        },
        intro: `Your subscription has been ${verbPast} on SubSync. Here's a quick summary.`,
        rows,
        callout: {
            bg: '#f0fdf4',
            border: '#10b981',
            leadColor: '#065f46',
            lead: "You're all set —",
            body: calloutBody,
        },
        secondary: 'Need to make changes? Open the subscription on your SubSync dashboard at any time.',
        footerLine: `You're getting this because a subscription was ${verbPast} on your SubSync account.`,
    });

    await transporter.sendMail({
        from: env.fromEmail,
        to: subscription.user.email,
        subject,
        text,
        html,
    });
}

export async function sendRenewalReminderEmail(
    subscription: SubscriptionWithRelations,
    daysUntil: number,
): Promise<void> {
    if (!canSendEmail()) {
        console.warn('SMTP is not configured; skipping renewal reminder email.');
        return;
    }

    const {
        appName,
        priceCents,
        currency,
        billingCycle,
        nextBillingDate,
        isAutoPay,
        status,
        trialEndsAt,
        participants,
        user,
    } = subscription;

    const price = formatPrice(priceCents, currency);
    const cycleLabel = billingCycle.toLowerCase();
    const renewalDate = formatDate(nextBillingDate);
    const dayLabel = formatReminderLabel(daysUntil);
    const subject = daysUntil === 0 ? `${appName} renews today` : `${appName} renews in ${dayLabel}`;
    const ownerEmail = user.email;
    const preheader = daysUntil === 0
        ? `${appName} renews today.`
        : `${appName} renews in ${dayLabel}.`;
    const renewalPillLabel = daysUntil === 0 ? 'Renews today' : `Renews in ${dayLabel}`;
    const renewalAccent = '#6366f1';
    const cyanPill: StatusPill = {
        label: renewalPillLabel,
        bg: '#ecfeff',
        border: '#a5f3fc',
        text: '#0e7490',
    };

    const ownerRows: EmailRow[] = [
        { label: 'Plan', value: appName },
        { label: 'Renews on', value: renewalDate },
        { label: 'Amount', value: `${price} per ${cycleLabel}` },
        { label: 'Auto-pay', value: isAutoPay ? 'Enabled' : 'Disabled' },
    ];

    let ownerCallout: Callout;
    if (status === 'TRIAL' && trialEndsAt) {
        ownerCallout = {
            bg: '#fffbeb',
            border: '#f59e0b',
            leadColor: '#92400e',
            lead: 'Trial ending —',
            body: `your free trial ends on ${formatDate(trialEndsAt)}. After that you'll be charged ${price} per ${cycleLabel}.`,
        };
    } else if (isAutoPay) {
        ownerCallout = {
            bg: '#f0fdf4',
            border: '#10b981',
            leadColor: '#065f46',
            lead: 'Auto-pay enabled —',
            body: `this subscription will auto-renew on ${renewalDate} for ${price}. No action needed.`,
        };
    } else {
        ownerCallout = {
            bg: '#fffbeb',
            border: '#f59e0b',
            leadColor: '#92400e',
            lead: 'Heads up —',
            body: `your subscription renews on ${renewalDate} for ${price}. Please make sure your payment is ready.`,
        };
    }

    const ownerEmailContent = buildEmail({
        title: `${appName} renews on ${renewalDate}.`,
        preheader,
        headerTag: 'Renewal',
        accentColor: renewalAccent,
        statusPill: cyanPill,
        intro: `Just a heads-up — ${appName} is up for renewal on ${renewalDate}.`,
        rows: ownerRows,
        callout: ownerCallout,
        secondary: `Want to cancel? Update or cancel ${appName} from your SubSync dashboard before ${renewalDate}.`,
        footerLine: `You're getting this because ${appName} is set up on SubSync with renewal reminders.`,
    });

    await transporter.sendMail({
        from: env.fromEmail,
        to: ownerEmail,
        subject,
        text: ownerEmailContent.text,
        html: ownerEmailContent.html,
    });

    await Promise.all(
        participants.map(async (participant) => {
            const participantContent = buildEmail({
                title: `${appName} renews on ${renewalDate}.`,
                preheader: `Your shared ${appName} with ${ownerEmail} renews on ${renewalDate}. Just an FYI.`,
                headerTag: 'Shared · FYI',
                accentColor: renewalAccent,
                statusPill: cyanPill,
                intro: `You are sharing ${appName} with ${ownerEmail}. They handle the payment — this note is just so you know what's happening on the account.`,
                rows: [
                    { label: 'Plan', value: appName },
                    { label: 'Renews on', value: renewalDate },
                    { label: 'Total cost', value: `${price} per ${cycleLabel}` },
                    { label: 'Owner', value: ownerEmail },
                ],
                callout: {
                    bg: '#ecfeff',
                    border: ACCENT_CYAN,
                    body: `Want to step out of this share? Reach out to ${ownerEmail} before ${renewalDate} so they can update the member list before the next charge.`,
                },
                secondary: 'No action needed from you — this email is informational. SubSync will not charge you for this subscription.',
                footerLine: `You're getting this because you're sharing a subscription with ${ownerEmail} on SubSync.`,
            });

            await transporter.sendMail({
                from: env.fromEmail,
                to: participant.email,
                subject,
                text: participantContent.text,
                html: participantContent.html,
            });
        }),
    );
}

export async function sendParticipantAddedEmail(
    subscription: SubscriptionWithRelations,
    participantEmail: string,
): Promise<void> {
    if (!canSendEmail()) {
        console.warn('SMTP is not configured; skipping participant added email.');
        return;
    }

    const {
        appName,
        priceCents,
        currency,
        billingCycle,
        nextBillingDate,
        participants,
        user,
    } = subscription;

    const totalMembers = 1 + participants.length;
    const sharePerMember = Math.round(priceCents / totalMembers);
    const shareAmount = (sharePerMember / 100).toFixed(2);
    const totalCost = formatPrice(priceCents, currency);
    const shareCost = formatPrice(sharePerMember, currency);
    const cycleLabel = billingCycle.toLowerCase();
    const ownerEmail = user.email;
    const subject = `You've been added to ${appName}`;

    const { html, text } = buildEmail({
        title: `You've been added to ${appName}.`,
        preheader: `${ownerEmail} added you to a shared ${appName} subscription on SubSync. Your share is ${shareCost}.`,
        headerTag: 'Invitation',
        accentColor: '#a855f7',
        statusPill: {
            label: "You're invited",
            bg: '#f5f3ff',
            border: '#ddd6fe',
            text: '#5b21b6',
        },
        intro: `${ownerEmail} added you to a shared subscription on SubSync. Here's what your seat looks like.`,
        heroCard: {
            kind: 'dark',
            eyebrow: 'Your share',
            amount: shareAmount,
            unit: currency,
            subtext: `per ${cycleLabel} · split between ${totalMembers} members`,
        },
        rows: [
            { label: 'Plan', value: appName },
            { label: 'Total cost', value: `${totalCost} per ${cycleLabel}` },
            { label: 'Your share', value: shareCost },
            { label: 'Members', value: `${totalMembers} ${totalMembers === 1 ? 'person' : 'people'}` },
            { label: 'Next billing', value: formatDate(nextBillingDate) },
        ],
        callout: {
            bg: '#fffbeb',
            border: '#f59e0b',
            leadColor: '#92400e',
            lead: 'Heads up —',
            body: `your share may change if more members are added or removed. Contact ${ownerEmail} if you did not expect this invitation.`,
        },
        secondary: 'You can leave the share at any time from your SubSync dashboard. No payments will be drawn from you by SubSync directly.',
        footerLine: `You're getting this because ${ownerEmail} added you to a shared subscription on SubSync.`,
    });

    await transporter.sendMail({
        from: env.fromEmail,
        to: participantEmail,
        subject,
        text,
        html,
    });
}

export async function sendTrialEndingEmail(
    subscription: SubscriptionWithRelations,
    daysUntil: number,
): Promise<void> {
    if (!canSendEmail()) {
        console.warn('SMTP is not configured; skipping trial ending email.');
        return;
    }

    const {
        appName,
        priceCents,
        currency,
        billingCycle,
        trialEndsAt,
        isAutoPay,
        user,
    } = subscription;

    const price = formatPrice(priceCents, currency);
    const dayLabel = formatReminderLabel(daysUntil);
    const trialEndDate = formatDate(trialEndsAt!);
    const cycleLabel = billingCycle.toLowerCase();
    const subject = daysUntil === 0
        ? `${appName} free trial ends today`
        : `${appName} free trial ends in ${dayLabel}`;

    const pillLabel = daysUntil === 0
        ? 'Trial ends today'
        : daysUntil === 1
            ? 'Trial ends tomorrow'
            : `Trial ends in ${dayLabel}`;
    const headerTag = daysUntil === 0 ? 'Trial · today' : `Trial · ${dayLabel} left`;
    const trialSub = daysUntil === 0 ? 'today' : daysUntil === 1 ? 'tomorrow' : `in ${dayLabel}`;
    const intro = daysUntil === 0
        ? `A friendly nudge — your free trial wraps up today. If you'd like to keep using it, you don't have to do anything. If not, you can cancel from your dashboard before the day ends.`
        : `A friendly nudge — your free trial wraps up on ${trialEndDate}. If you'd like to keep using it, you don't have to do anything. If not, you can cancel from your dashboard anytime before then.`;

    const callout: Callout = isAutoPay
        ? {
            bg: '#f0fdf4',
            border: '#10b981',
            leadColor: '#065f46',
            lead: 'Auto-pay enabled —',
            body: "you'll be charged automatically when the trial ends. No action needed if you want to keep the plan.",
        }
        : {
            bg: '#fffbeb',
            border: '#f59e0b',
            leadColor: '#92400e',
            lead: 'Heads up —',
            body: 'please ensure your payment method is ready to avoid service interruption.',
        };

    const { html, text } = buildEmail({
        title: daysUntil === 0
            ? `Your ${appName} trial ends today.`
            : `Your ${appName} trial ends ${trialSub}.`,
        preheader: daysUntil === 0
            ? `${appName} trial ends today. After that you'll be charged ${price} ${cycleLabel}.`
            : `${appName} trial ends ${trialSub}. After that you'll be charged ${price} ${cycleLabel}.`,
        headerTag,
        accentColor: '#f59e0b',
        statusPill: {
            label: pillLabel,
            bg: '#fffbeb',
            border: '#fde68a',
            text: '#92400e',
            dot: '#f59e0b',
        },
        intro,
        heroCard: {
            kind: 'duo',
            left: {
                eyebrow: 'Trial ends',
                eyebrowColor: '#92400e',
                bg: '#fffbeb',
                border: '#fde68a',
                big: trialEndDate,
                sub: trialSub,
            },
            right: {
                eyebrow: 'After trial',
                eyebrowColor: TEXT_MUTED,
                bg: PAGE_BG,
                border: BORDER,
                big: price,
                sub: cycleLabel,
            },
        },
        rows: [
            { label: 'Plan', value: appName },
            { label: 'Trial ends', value: trialEndDate },
            { label: 'After-trial cost', value: `${price} per ${cycleLabel}` },
        ],
        callout,
        secondary: `Not planning to keep it? Cancel anytime before ${trialEndDate} from your dashboard and you won't be charged.`,
        footerLine: `You're getting this because ${appName} is in a free-trial period tracked on SubSync.`,
    });

    await transporter.sendMail({
        from: env.fromEmail,
        to: user.email,
        subject,
        text,
        html,
    });
}

export async function sendExamModeReminderEmail(options: {
    user: { email: string; displayName: string };
    examName: string;
    examStartDate: Date;
    examEndDate: Date;
    phase: 'START' | 'END';
    subscriptions: ModeReminderSubscription[];
}): Promise<void> {
    if (!canSendEmail()) {
        console.warn('SMTP is not configured; skipping exam mode reminder email.');
        return;
    }

    const { user, examName, examStartDate, examEndDate, phase, subscriptions } = options;
    const isStart = phase === 'START';
    const targetModeLabel = isStart ? 'Play Mode' : 'Study Mode';
    const targetModeText = isStart ? 'play mode' : 'study mode';
    const dateLabel = isStart ? formatDate(examStartDate) : formatDate(examEndDate);
    const subject = isStart
        ? `${examName} starts today - review Play Mode subscriptions`
        : `${examName} ends today - review Study Mode subscriptions`;

    const rows: EmailRow[] = subscriptions.length > 0
        ? subscriptions.map((subscription) => ({
            label: subscription.appName,
            value: `${formatPrice(subscription.priceCents, subscription.currency)} · ${subscription.billingCycle.toLowerCase()} · ${subscription.category?.name ?? 'Others'}`,
        }))
        : [{ label: targetModeLabel, value: `No active ${targetModeText} subscriptions found.` }];

    const title = isStart
        ? `${examName} starts today.`
        : `${examName} ends today.`;
    const intro = isStart
        ? `Exam period is starting, so here are your active ${targetModeText} subscriptions. Consider pausing or unsubscribing from anything that could distract you while you study.`
        : `Exam period is finishing today, so here are your active ${targetModeText} subscriptions. Consider whether you still need them before the next renewal.`;
    const secondary = isStart
        ? 'Tiny cleanup now can make the next few weeks quieter. Open SubSync to update or cancel anything you do not need during exams.'
        : 'You can keep your setup lean after exams too. Open SubSync to update or cancel subscriptions that no longer fit your routine.';

    const { html, text } = buildEmail({
        title,
        preheader: isStart
            ? `Your exam period starts today. Review active Play Mode subscriptions.`
            : `Your exam period ends today. Review active Study Mode subscriptions.`,
        headerTag: isStart ? 'Exam Mode · Starts' : 'Exam Mode · Ends',
        accentColor: isStart ? '#f59e0b' : '#14b8a6',
        statusPill: {
            label: isStart ? 'Exam starts today' : 'Exam ends today',
            bg: isStart ? '#fffbeb' : '#ecfdf5',
            border: isStart ? '#fde68a' : '#a7f3d0',
            text: isStart ? '#92400e' : '#047857',
            dot: isStart ? '#f59e0b' : '#10b981',
        },
        intro: `Hi ${user.displayName}, ${intro}`,
        heroCard: {
            kind: 'duo',
            left: {
                eyebrow: 'Exam period',
                eyebrowColor: '#92400e',
                bg: '#fffbeb',
                border: '#fde68a',
                big: dateLabel,
                sub: isStart ? 'first day' : 'last day',
            },
            right: {
                eyebrow: 'Review list',
                eyebrowColor: TEXT_MUTED,
                bg: PAGE_BG,
                border: BORDER,
                big: `${subscriptions.length}`,
                sub: `${targetModeLabel} active`,
            },
        },
        rows,
        callout: {
            bg: isStart ? '#fffbeb' : '#ecfeff',
            border: isStart ? '#f59e0b' : ACCENT_CYAN,
            leadColor: isStart ? '#92400e' : '#0e7490',
            lead: isStart ? 'Focus window —' : 'Reset window —',
            body: isStart
                ? 'play-mode subscriptions are often the easiest distractions to pause during exams.'
                : 'study-mode subscriptions can be reviewed now that the exam period has finished.',
        },
        secondary,
        footerLine: `You're getting this because ${examName} is saved as an exam period on SubSync.`,
    });

    await transporter.sendMail({
        from: env.fromEmail,
        to: user.email,
        subject,
        text,
        html,
    });
}
