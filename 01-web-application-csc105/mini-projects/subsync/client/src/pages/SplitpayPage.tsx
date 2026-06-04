import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SplitPayCard from "../components/SplitPay";
import type { Member, SplitPayDetails } from "../components/SplitPay";
import { getCategoryTextColor } from "../constants/categories";
import { deleteSubscriptionRequest, getCurrentUser, getSubscriptionsRequest, getParticipantsRequest, removeParticipantRequest } from "../lib/api";
import type { ApiSubscription, Participant } from "../lib/api";

const PAGE_TITLE = "Split Pay";
const PAGE_DESCRIPTION = "Track every shared subscription and payment here.";

type SplitpayPageProps = {
    preferredCurrency?: string;
};

const MEMBER_COLORS = [
    "#8b5cf6", "#06b6d4", "#f59e0b", "#10b981", "#6366f1",
    "#f43f5e", "#84cc16", "#3b82f6", "#ec4899", "#14b8a6",
];

function getInitials(email: string): string {
    const name = email.split("@")[0];
    const parts = name.split(/[._-]/);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
}

type SplitSubscription = {
    id: number;
    name: string;
    category: string;
    totalCost: number;
    currency: string;
    sharePercent: number;
    members: Member[];
    details: SplitPayDetails;
};

function mapToSplitSubscription(
    subscription: ApiSubscription,
    participants: Participant[]
): SplitSubscription {
    const ownerEmail = subscription.user?.email ?? "owner@unknown";
    const totalMembers = 1 + participants.length;
    const sharePercent = Math.round(100 / totalMembers);

    const ownerMember: Member = {
        id: "owner",
        initials: getInitials(ownerEmail),
        color: MEMBER_COLORS[0],
        username: ownerEmail.split("@")[0],
        email: ownerEmail,
    };

    const participantMembers: Member[] = participants.map((p, i) => ({
        id: String(p.id),
        initials: getInitials(p.email),
        color: MEMBER_COLORS[(i + 1) % MEMBER_COLORS.length],
        username: p.email.split("@")[0],
        email: p.email,
    }));

    return {
        id: subscription.id,
        name: subscription.appName,
        category: subscription.category?.name ?? "Others",
        totalCost: subscription.priceCents / 100,
        currency: subscription.currency,
        sharePercent,
        members: [ownerMember, ...participantMembers],
        details: {
            planName: subscription.planName,
            currency: subscription.currency,
            billingCycle: subscription.billingCycle,
            customIntervalUnit: subscription.customIntervalUnit,
            customIntervalValue: subscription.customIntervalValue,
            startDate: subscription.startDate,
            nextBillingDate: subscription.nextBillingDate,
            status: subscription.status,
            isAutoPay: subscription.isAutoPay,
            trialEndsAt: subscription.trialEndsAt,
            notes: subscription.notes,
        },
    };
}

function SplitpayPage({ preferredCurrency }: SplitpayPageProps) {
    const navigate = useNavigate();
    const [typedTitle, setTypedTitle] = useState("");
    const [typedDescription, setTypedDescription] = useState("");
    const [showCards, setShowCards] = useState(false);
    const [splitSubscriptions, setSplitSubscriptions] = useState<SplitSubscription[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentUserId, setCurrentUserId] = useState<number | undefined>();

    useEffect(() => {
        let titleIndex = 0;
        let descriptionIndex = 0;
        let descriptionTimeout: ReturnType<typeof setTimeout> | undefined;

        const titleTimer = setInterval(() => {
            titleIndex += 1;
            setTypedTitle(PAGE_TITLE.slice(0, titleIndex));

            if (titleIndex >= PAGE_TITLE.length) {
                clearInterval(titleTimer);
                descriptionTimeout = setInterval(() => {
                    descriptionIndex += 1;
                    setTypedDescription(PAGE_DESCRIPTION.slice(0, descriptionIndex));

                    if (descriptionIndex >= PAGE_DESCRIPTION.length) {
                        clearInterval(descriptionTimeout);
                    }
                }, 18);
            }
        }, 85);

        return () => {
            clearInterval(titleTimer);
            if (descriptionTimeout) {
                clearInterval(descriptionTimeout);
            }
        };
    }, []);

    useEffect(() => {
        const fadeTimer = setTimeout(() => {
            setShowCards(true);
        }, 120);

        return () => clearTimeout(fadeTimer);
    }, []);

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            try {
                const [{ user }, subscriptions] = await Promise.all([
                    getCurrentUser(),
                    getSubscriptionsRequest({ includeShared: true }),
                ]);

                const withParticipants = await Promise.all(
                    subscriptions.map(async (sub) => {
                        const participants = await getParticipantsRequest(sub.id);
                        return { sub, participants };
                    })
                );

                const splitOnly = withParticipants
                    .filter(({ participants }) => participants.length > 0)
                    .map(({ sub, participants }) =>
                        mapToSplitSubscription(sub, participants)
                    );

                if (isMounted) {
                    setCurrentUserId(user.id);
                    setSplitSubscriptions(splitOnly);
                }
            } catch {
                // silently fail, show empty state
            } finally {
                if (isMounted) setIsLoading(false);
            }
        }

        loadData();
        return () => {
            isMounted = false;
        };
    }, []);

    const historySubscriptions = splitSubscriptions.map((subscription) => ({
        id: subscription.id,
        name: subscription.name,
        currency: subscription.currency,
    }));

    return(
        <div className="min-h-screen px-12 pb-14 pt-13 sm:px-12 sm:pb-16 sm:pt-15 xl:px-14">
            <div className="mx-auto w-full max-w-[1200px]">
                <div className="flex flex-col gap-4 md:gap-5 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-h-[116px] sm:min-h-[126px]">
                        <h1 className="text-4xl font-bold text-white sm:text-5xl">{typedTitle}</h1>
                        <p className="mt-4 text-base text-white/60 sm:text-lg">
                            {typedDescription}
                        </p>
                    </div>
                </div>

                <div className={`mt-6 grid grid-cols-1 gap-5 transition-opacity duration-500 md:mt-8 md:grid-cols-2 md:gap-6 xl:gap-7 ${showCards ? "opacity-100" : "opacity-0"}`}>
                    {isLoading ? null : splitSubscriptions.map((subscription) => (
                        <SplitPayCard
                            key={subscription.id}
                            name={subscription.name}
                            category={subscription.category}
                            totalCost={subscription.totalCost}
                            currency={subscription.currency}
                            preferredCurrency={preferredCurrency}
                            sharePercent={subscription.sharePercent}
                            members={subscription.members}
                            categoryColor={getCategoryTextColor(subscription.category)}
                            subscriptionId={subscription.id}
                            currentUserId={currentUserId}
                            historySubscriptions={historySubscriptions}
                            details={subscription.details}
                            onDeleteSubscription={async () => {
                                await deleteSubscriptionRequest(subscription.id);
                                setSplitSubscriptions((current) =>
                                    current.filter((sub) => sub.id !== subscription.id)
                                );
                            }}
                            onRemoveParticipant={async (participantId) => {
                                await removeParticipantRequest(subscription.id, participantId);
                                setSplitSubscriptions((current) =>
                                    current
                                        .map((sub) => {
                                            if (sub.id !== subscription.id) return sub;
                                            const nextMembers = sub.members.filter((m) => m.id !== String(participantId));
                                            const totalMembers = nextMembers.length;
                                            return {
                                                ...sub,
                                                members: nextMembers,
                                                sharePercent: totalMembers > 0 ? Math.round(100 / totalMembers) : 100,
                                            };
                                        })
                                        .filter((sub) => sub.members.length > 1)
                                );
                            }}
                        />
                    ))}

                    {!isLoading && splitSubscriptions.length === 0 && (
                        <div className="flex min-h-[360px] items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#162240]/45 p-6 text-center text-white/50 sm:min-h-[380px]">
                            No shared subscriptions yet. Add a split to get started.
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={() => navigate("/add-subscription")}
                        className="group flex min-h-[360px] h-full w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-400/70 bg-[#162240]/45 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-[#1b2a4a]/75 hover:shadow-[0_14px_32px_rgba(34,211,238,0.12)] sm:min-h-[380px] sm:p-6 xl:min-h-[400px] xl:p-8"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/25 text-indigo-300 transition-all duration-300 group-hover:scale-105">
                            <Plus className="h-8 w-8" strokeWidth={2.2} />
                        </div>
                        <h2 className="mt-5 text-xl font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-cyan-100 sm:mt-6 sm:text-2xl">Add Split</h2>
                        <p className="mt-2 text-s text-white/60 transition-colors duration-300 group-hover:text-white/75">Click to share a subscription</p>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SplitpayPage;
