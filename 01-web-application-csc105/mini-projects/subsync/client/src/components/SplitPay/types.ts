//one member in grp subs
export interface Member {
    id: string;
    initials: string;
    color: string;
    username: string;
    email?: string;
}
//one payment history
export interface PaymentRecord {
    id: string;
    paidByUserId?: number;
    amount: number;
    method: string;
    date: string;
    status: 'Approved' | 'Pending' | 'Rejected';
    paidBy?: string;
    currency?: string;
    subscriptionName?: string;
    fileUrl?: string;
    fileName?: string;
    fileType?: string;
}

export interface SplitPayDetails {
    planName?: string | null;
    currency: string;
    billingCycle: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY" | "CUSTOM";
    customIntervalUnit?: "DAYS" | "MONTHS" | "YEARS" | null;
    customIntervalValue?: number | null;
    startDate: string;
    nextBillingDate: string;
    status: "ACTIVE" | "TRIAL" | "PAUSED" | "CANCELLED";
    isAutoPay: boolean;
    trialEndsAt?: string | null;
    notes?: string | null;
}

//props for SplitPay card
export interface SplitPayCardProps {
    name: string;
    category: string;
    totalCost: number;
    currency?: string;
    preferredCurrency?: string;
    sharePercent: number;
    members: Member[];
    categoryColor?: string;
    accentColor?: string;
    subscriptionId?: number;
    currentUserId?: number;
    historySubscriptions?: Array<{ id: number; name: string; currency?: string }>;
    details?: SplitPayDetails;
    onDeleteSubscription?: () => Promise<void> | void;
    onRemoveParticipant?: (participantId: number) => Promise<void> | void;
}
