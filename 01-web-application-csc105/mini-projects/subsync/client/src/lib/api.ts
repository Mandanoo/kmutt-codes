import type { SupportedCurrency } from "./currency";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5001";

export type AuthUser = {
    id: number;
    email: string;
    displayName: string;
    profileImage?: string | null;
    createdAt?: string;
};

export type Category = {
    id: number,
    name: string;
};

export type ReminderType =
    | "RENEWAL_7_DAYS"
    | "RENEWAL_5_DAYS"
    | "RENEWAL_3_DAYS"
    | "RENEWAL_1_DAY"
    | "RENEWAL_TODAY"
    | "TRIAL_ENDING_3_DAYS"
    | "TRIAL_ENDING_1_DAY"
    | "TRIAL_ENDING_TODAY";

export type Reminder = {
    id: number;
    type: ReminderType;
    title: string;
    message: string;
    triggerDate: string;
    targetDate?: string | null;
    readAt?: string | null;
};

export type CreateSubscriptionRequest = {
    categoryId: number;
    appName: string;
    planName?: string;
    priceCents: number;
    currency: SupportedCurrency;
    billingCycle: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "CUSTOM";
    customIntervalUnit?: "DAYS" | "MONTHS" | "YEARS";
    customIntervalValue?: number;
    startDate: string;
    status: "ACTIVE" | "TRIAL" | "PAUSED" | "CANCELLED";
    isAutoPay: boolean;
    usageMode?: "STUDY" | "PLAY" | null;
    trialEndsAt?: string;
    notes?: string;
};

export type UpdateSubscriptionRequest = Partial<Omit<CreateSubscriptionRequest, "trialEndsAt">> & {
    trialEndsAt?: string | null;
};

export type ApiSubscription = {
    id: number;
    categoryId: number;
    appName: string;
    planName?: string | null;
    priceCents: number;
    currency: SupportedCurrency;
    billingCycle: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "CUSTOM";
    customIntervalUnit?: "DAYS" | "MONTHS" | "YEARS" | null;
    customIntervalValue?: number | null;
    startDate: string;
    nextBillingDate: string;
    status: "ACTIVE" | "TRIAL" | "PAUSED" | "CANCELLED";
    isAutoPay: boolean;
    usageMode?: "STUDY" | "PLAY" | null;
    trialEndsAt?: string | null;
    notes?: string | null;
    category?: Category;
    user?: AuthUser;
};

export type ApiSplitPayment = {
    id: number;
    subscriptionId: number;
    appName: string;
    totalMembers: number;
    paidMembers: number;
    yourShareCents: number;
    currency: SupportedCurrency;
    status: "PAID" | "PENDING";
};

export type ReviewPeriod = {
    id: number;
    mode: "EXAM" | "BREAK";
    startDate: string;
    endDate: string;
    note?: string | null;
};

export type ReviewPeriodRequest = {
    mode: "EXAM" | "BREAK";
    startDate: string;
    endDate: string;
    note?: string;
};

export type UpdateReviewPeriodRequest = Partial<ReviewPeriodRequest>;

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...init,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...(init.headers ?? {}),
        },
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const data = isJson ? await response.json() : null;

    if (!response.ok) {
        const fallback = `Request failed: ${response.status}`;
        const message =
            data && typeof data === "object" && "error" in data
                ? formatApiError((data as { error: unknown }).error, fallback)
                : fallback;
        throw new Error(message);
    }
    return data as T;
}

function formatApiError(error: unknown, fallback: string): string {
    if (typeof error === "string") {
        return error;
    }

    if (error && typeof error === "object") {
        const messages: string[] = [];
        for (const value of Object.values(error)) {
            if (Array.isArray(value)) {
                for (const item of value) {
                    if (typeof item === "string") {
                        messages.push(item);
                    }
                }
            } else if (typeof value === "string") {
                messages.push(value);
            }
        }
        if (messages.length > 0) {
            return messages.join(". ");
        }
    }

    return fallback;
}

export function loginRequest(body: { email: string; password: string }) {
    return apiFetch<{ user: AuthUser; message: string }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export function signupRequest(body: {
    email: string;
    password: string;
    displayName: string;
}) {
    return apiFetch<{ user: AuthUser; message: string }>("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export function updateUserRequest(body: { displayName?: string; email?: string; password?: string; profileImage?: string | null }) {
    return apiFetch<{ user: AuthUser; message: string }>("/api/auth/me", {
        method: "PATCH",
        body: JSON.stringify(body),
    });
}

export function getCurrentUser() {
    return apiFetch<{ user: AuthUser }>("/api/auth/me");
}

export function logoutRequest() {
    return apiFetch<{ message: string }>("/api/auth/logout", {
        method: "POST",
    });
}

export function getCategories() {
    return apiFetch<Category[]>("/api/categories");
}

export function getReminders() {
    return apiFetch<Reminder[]>("/api/reminders");
}

export function createSubscriptionRequest(body: CreateSubscriptionRequest) {
    return apiFetch<ApiSubscription>("/api/subscriptions", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export function addParticipantRequest(subscriptionId: number, email: string) {
    return apiFetch<Participant>(`/api/subscriptions/${subscriptionId}/participants`, {
        method: "POST",
        body: JSON.stringify({ email }),
    });
}

export function removeParticipantRequest(subscriptionId: number, participantId: number) {
    return apiFetch<void>(`/api/subscriptions/${subscriptionId}/participants/${participantId}`, {
        method: "DELETE",
    });
}

export function getSubscriptionsRequest(options: { includeShared?: boolean } = {}) {
    const query = options.includeShared ? "?includeShared=true" : "";
    return apiFetch<ApiSubscription[]>(`/api/subscriptions${query}`);
}

export function getSubscriptionRequest(id: number) {
    return apiFetch<ApiSubscription>(`/api/subscriptions/${id}`);
}

export function updateSubscriptionRequest(id: number, body: UpdateSubscriptionRequest) {
    return apiFetch<ApiSubscription>(`/api/subscriptions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
    });
}

export function deleteSubscriptionRequest(id: number) {
    return apiFetch<void>(`/api/subscriptions/${id}`, {
        method: "DELETE",
    });
}

export type Participant = {
    id: number;
    subscriptionId: number;
    email: string;
    createdAt: string;
};

export function getParticipantsRequest(subscriptionId: number) {
    return apiFetch<Participant[]>(`/api/subscriptions/${subscriptionId}/participants`);
}

export async function getSplitPaymentsRequest(): Promise<ApiSplitPayment[]> {
    const subscriptions = await getSubscriptionsRequest({ includeShared: true });

    const withParticipants = await Promise.all(
        subscriptions.map(async (sub) => ({
            sub,
            participants: await getParticipantsRequest(sub.id),
        }))
    );

    return withParticipants
        .filter(({ participants }) => participants.length > 0)
        .map(({ sub, participants }) => {
            const totalMembers = 1 + participants.length;
            return {
                id: sub.id,
                subscriptionId: sub.id,
                appName: sub.appName,
                totalMembers,
                paidMembers: 0,
                yourShareCents: Math.round(sub.priceCents / totalMembers),
                currency: sub.currency,
                status: "PENDING",
            };
        });
}

export function getReviewPeriods() {
    return apiFetch<ReviewPeriod[]>("/api/review-periods");
}

export function createReviewPeriod(body: ReviewPeriodRequest) {
    return apiFetch<ReviewPeriod>("/api/review-periods", {
        method: "POST",
        body: JSON.stringify(body),
    });
}

export function updateReviewPeriod(id: number, body: UpdateReviewPeriodRequest) {
    return apiFetch<ReviewPeriod>(`/api/review-periods/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
    });
}

export function deleteReviewPeriod(id: number) {
    return apiFetch<void>(`/api/review-periods/${id}`, {
        method: "DELETE",
    });
}

export type PaymentStatus = "PENDING" | "APPROVED" | "REJECTED";

export type ApiPayment = {
    id: number;
    subscriptionId: number;
    paidByUserId: number;
    amountCents: number;
    cycleDate: string;
    status: PaymentStatus;
    receiptPath?: string | null;
    receiptMimeType?: string | null;
    createdAt: string;
    paidBy?: AuthUser;
};

export async function createPaymentRequest(body: {
    subscriptionId: number;
    amountCents: number;
    cycleDate: string;
    receipt: File;
}) {
    const formData = new FormData();
    formData.append("subscriptionId", String(body.subscriptionId));
    formData.append("amountCents", String(body.amountCents));
    formData.append("cycleDate", body.cycleDate);
    formData.append("receipt", body.receipt);

    const response = await fetch(`${API_BASE_URL}/api/payments`, {
        method: "POST",
        credentials: "include",
        body: formData,
    });

    const isJson = response.headers.get("content-type")?.includes("application/json");
    const data = isJson ? await response.json() : null;

    if (!response.ok) {
        const fallback = `Upload failed: ${response.status}`;
        const message =
            data && typeof data === "object" && "error" in data
                ? formatApiError((data as { error: unknown }).error, fallback)
                : fallback;
        throw new Error(message);
    }

    return data as ApiPayment;
}

export function getPaymentsRequest(subscriptionId: number) {
    return apiFetch<ApiPayment[]>(`/api/payments?subscriptionId=${subscriptionId}`);
}

export function approvePaymentRequest(paymentId: number) {
    return apiFetch<ApiPayment>(`/api/payments/${paymentId}/approve`, {
        method: "PATCH",
    });
}

export function deletePaymentRequest(paymentId: number) {
    return apiFetch<void>(`/api/payments/${paymentId}`, {
        method: "DELETE",
    });
}

export function getPaymentReceiptUrl(paymentId: number) {
    return `${API_BASE_URL}/api/payments/${paymentId}/receipt`;
}
