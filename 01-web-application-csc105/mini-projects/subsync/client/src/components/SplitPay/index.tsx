import { TriangleAlert, Upload, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import PaymentHistoryModal from './PaymentHistory';
import UploadReceiptModal from './UploadReceipt';
import type { Member, PaymentRecord, SplitPayCardProps, SplitPayDetails } from './types';
import { formatAmountInCurrency } from '../../lib/currency';
import { getCategoryTextColor } from '../../constants/categories';
import {
  type ApiPayment,
  approvePaymentRequest,
  createPaymentRequest,
  deletePaymentRequest,
  getPaymentReceiptUrl,
  getPaymentsRequest,
} from '../../lib/api';
import DeleteSubscriptionButton from '../DeleteSubscriptionButton';
import EditSubscriptionButton from '../EditSubscriptionButton';

// member avatar row in split
function MemberAvatars({ members, onRemoveParticipant } : { members: Member[]; onRemoveParticipant?: (participantId: number) => Promise<void> | void }){
  const [isListOpen, setIsListOpen] = useState(false);

  return (
      <div className='relative flex w-full flex-wrap items-center justify-start gap-1.5'>
          <button
            type="button"
            className="flex cursor-pointer items-center gap-1.5 rounded-lg px-1 py-1 transition-colors hover:bg-white/5"
            aria-expanded={isListOpen}
            onClick={() => setIsListOpen((current) => !current)}
          >
          <Users className='h-[14px] w-[14px] shrink-0 text-white/40' strokeWidth={1.5} />
          <span className='mr-1 text-s text-white/40'>{members.length}</span>
          </button>
          <div className="flex -space-x-1.5 overflow-visible">
            {members.map((member) => (
              <div
                  key={member.id}
                  className="group cursor-pointer relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#0f1b2d] text-[10px] font-semibold text-white"
                  style={{ background: member.color }}
                  onClick={() => setIsListOpen((current) => !current)}
              >
                  <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0f1b2d] px-2 py-1 text-[13px] font-medium text-white opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-opacity duration-150 group-hover:opacity-100">
                    {member.email ?? member.username}
                  </div>
                  {member.initials}
              </div>
          ))}
      </div>

      {isListOpen ? (
        <div className="absolute left-0 top-9 z-30 w-full min-w-[260px] max-w-[360px] rounded-xl border border-white/10 bg-[#101d35] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col gap-2">
            {members.map((member) => {
              const memberText = member.email ?? member.username;

              return (
                <div
                  key={`member-row-${member.id}`}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-white/5 px-2.5 py-2"
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0f1b2d] text-[10px] font-semibold text-white"
                    style={{ background: member.color }}
                  >
                    {member.initials}
                  </span>
                  <span className="min-w-0 truncate text-sm font-medium text-white/85" title={memberText}>
                    {memberText}
                  </span>
                  {member.id !== 'owner' && onRemoveParticipant ? (
                    <DeleteSubscriptionButton
                      onConfirm={() => onRemoveParticipant(Number(member.id))}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center text-sm font-bold leading-none text-red-200 transition-colors hover:text-white"
                    >
                      x
                    </DeleteSubscriptionButton>
                  ) : (
                    <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold uppercase text-emerald-300">
                      Owner
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
  </div>
  );
}
export type { Member, PaymentRecord, SplitPayCardProps, SplitPayDetails } from './types';

function mapPaymentToRecord(
  payment: ApiPayment,
  subscriptionName: string,
  fallbackPaidBy?: string,
  currency?: string
): PaymentRecord {
  return {
    id: String(payment.id),
    paidByUserId: payment.paidByUserId,
    amount: payment.amountCents / 100,
    method: 'Receipt Upload',
    date: new Date(payment.createdAt).toLocaleDateString('en-GB'),
    status:
      payment.status === 'APPROVED'
        ? 'Approved'
        : payment.status === 'REJECTED'
          ? 'Rejected'
          : 'Pending',
    paidBy: payment.paidBy?.displayName ?? fallbackPaidBy,
    currency,
    subscriptionName,
    fileUrl: getPaymentReceiptUrl(payment.id),
    fileName: 'Receipt',
    fileType: payment.receiptMimeType ?? undefined,
  };
}

function formatDate(value?: string | null) {
  if (!value) {
    return 'Not set';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('en-GB');
}

function formatBillingCycle(details?: SplitPayDetails) {
  if (!details) {
    return 'Not set';
  }

  if (details.billingCycle !== 'CUSTOM') {
    return details.billingCycle.charAt(0) + details.billingCycle.slice(1).toLowerCase();
  }

  const value = details.customIntervalValue ?? 1;
  const unit = details.customIntervalUnit === 'DAYS'
    ? 'day'
    : details.customIntervalUnit === 'MONTHS'
      ? 'month'
      : 'year';

  return `Every ${value} ${unit}${value === 1 ? '' : 's'}`;
}

function formatStatus(status?: SplitPayDetails['status']) {
  if (!status) {
    return 'Not set';
  }

  return status.charAt(0) + status.slice(1).toLowerCase();
}

function isSameDate(left?: string | null, right?: string | null) {
  if (!left || !right) {
    return false;
  }

  const leftDate = new Date(left);
  const rightDate = new Date(right);

  if (Number.isNaN(leftDate.getTime()) || Number.isNaN(rightDate.getTime())) {
    return left === right;
  }

  return leftDate.toDateString() === rightDate.toDateString();
}

export default function SplitPayCard({
  name,
  category,
  totalCost,
  sharePercent,
  members,
  categoryColor,
  subscriptionId,
  currentUserId,
  details,
  currency: currencyProp,
  preferredCurrency,
  onDeleteSubscription,
  onRemoveParticipant,
}: SplitPayCardProps) {
    const currency = details?.currency ?? currencyProp;
    const yourShare = (sharePercent / 100) * totalCost;
    const resolvedCategoryColor = categoryColor ?? getCategoryTextColor(category);

    const [paid, setPaid] = useState(false); // whether this cycle is already paid
    const [showUpload, setShowUpload] = useState(false); // controls upload modal
    const [showHistory, setShowHistory] = useState(false); // controls payment history modal
    const [records, setRecords] = useState<PaymentRecord[]>([]); // uploaded receipts + payment records
    const [historyRecords, setHistoryRecords] = useState<PaymentRecord[]>([]);
    const [showWarning, setShowWarning] = useState(false); // reminder to upload receipt first
    const [paymentError, setPaymentError] = useState('');
    const [showUndoConfirm, setShowUndoConfirm] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [isUndoing, setIsUndoing] = useState(false);

    const ownRecords = currentUserId
      ? records.filter((record) => record.paidByUserId === currentUserId)
      : [];
    const approvedPayerCount = new Set(
      records
        .filter((record) => record.status === 'Approved' && typeof record.paidByUserId === 'number')
        .map((record) => record.paidByUserId)
    ).size;
    const hasPendingReceipt = ownRecords.some((record) => record.status === 'Pending' && record.fileUrl); // check if a pending receipt exists
    const hasTrialInfo = details?.status === 'TRIAL' || Boolean(details?.trialEndsAt);
    const shouldHideNextBilling = hasTrialInfo && isSameDate(details?.nextBillingDate, details?.trialEndsAt);
    const membersLeft = Math.max(members.length - approvedPayerCount, 0); // update badge after payment
    const cardTone = 'border-white/10 bg-[#3f5598]/60 hover:shadow-[0_0_22px_rgba(255,255,255,0.08)]';
    const panelTone = 'border-white/20 bg-[#1A2848]/58';

  useEffect(() => {
    if (!subscriptionId) {
      return;
    }

    getPaymentsRequest(subscriptionId)
      .then((payments) => {
        setRecords(payments.map((payment) => mapPaymentToRecord(payment, name, undefined, currency)));
        setPaid(payments.some((payment) => payment.status === 'APPROVED' && payment.paidByUserId === currentUserId));
      })
      .catch(() => {});
  }, [subscriptionId, currentUserId, name, currency]);

  // save uploaded receipt as a pending payment record
  const handleUpload = async (file: File) => {
    if (!subscriptionId) {
      return;
    }

    setPaymentError('');
    const payment = await createPaymentRequest({
      subscriptionId,
      amountCents: Math.round(yourShare * 100),
      cycleDate: new Date().toISOString(),
      receipt: file,
    });

    const record: PaymentRecord = {
      id: String(payment.id),
      paidByUserId: payment.paidByUserId,
      amount: payment.amountCents / 100,
      method: 'Receipt Upload',
      date: new Date(payment.createdAt).toLocaleDateString('en-GB'),
      status: 'Pending',
      paidBy: payment.paidBy?.displayName ?? members[0]?.username,
      currency,
      subscriptionName: name,
      fileUrl: getPaymentReceiptUrl(payment.id),
      fileName: file.name,
      fileType: payment.receiptMimeType ?? file.type,
    };

    setRecords((prev) => [record, ...prev]);
  };

  const openPaymentHistory = async () => {
    if (!subscriptionId) {
      return;
    }

    const payments = await getPaymentsRequest(subscriptionId);

    setHistoryRecords(
      payments.map((payment) => mapPaymentToRecord(payment, name, undefined, currency))
    );
    setShowHistory(true);
  };
  // mark current cycle as paid and approve latest pending receipt 
  const handleMarkPaid = async () => {
    const pending = ownRecords.find((record) => record.status === 'Pending');

    if (!pending) {
      return;
    }

    const updated = await approvePaymentRequest(Number(pending.id));

    setPaid(true);
    setRecords((prev) =>
      prev.map((record) =>
        record.id === String(updated.id)
          ? {
            ...record,
            status: 'Approved',
          }
          : record
      )
    );
  };
  //block payment confirmation until a receipt is uploaded
  const handleMarkPaidClick = async () => {
    if(!hasPendingReceipt) {
      setPaymentError('');
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000); //hide warning after a short delay
      return;
    }

    try {
      setPaymentError('');
      await handleMarkPaid();
    } catch {
      setPaymentError('Could not confirm this payment. Please try again.');
    }
  };

  const handleUndoPaid = async () => {
    if (isUndoing) {
      return;
    }

    setIsUndoing(true);

    try {
      const payments = subscriptionId ? await getPaymentsRequest(subscriptionId) : [];
      const paymentIds = payments
        .filter((payment) => payment.paidByUserId === currentUserId)
        .map((payment) => payment.id);

      await Promise.all(paymentIds.map((paymentId) => deletePaymentRequest(paymentId)));

      setRecords([]);
      setHistoryRecords((prev) => prev.filter((record) => !paymentIds.includes(Number(record.id))));
      setPaid(false);
      setShowWarning(false);
      setShowUndoConfirm(false);
    } finally {
      setIsUndoing(false);
    }
  };

  return (
    <>
      <div className={`relative flex min-h-[360px] h-full w-full flex-col items-start justify-center gap-4 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:min-h-[380px] sm:gap-5 sm:p-6 xl:min-h-[400px] xl:p-8 ${cardTone}`}>
        <div className="flex w-full items-start justify-between gap-4">
          <div className="min-w-0 text-left">
            <h2 className="truncate text-2xl font-semibold leading-tight text-white sm:text-3xl">{name}</h2>
            <p className={`mt-1 text-sm sm:text-base ${resolvedCategoryColor}`}>{category}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowDetails(true)}
            className="shrink-0 cursor-pointer px-1 py-1 text-xs font-semibold text-white/65 transition-colors hover:text-white sm:text-sm"
          >
            See details -&gt;
          </button>
        </div>

        <div className={`flex w-full flex-col gap-3 rounded-xl border p-4 transition-all duration-300 sm:p-5 ${panelTone}`}>
          <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3">
            <span className="min-w-0 text-sm leading-snug text-white/50">Total cost</span>
            <span className="text-right text-base font-medium leading-snug text-white sm:text-xl">{formatAmountInCurrency(totalCost, currency, preferredCurrency)}/mo</span>
          </div>
          <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3">
            <span className="min-w-0 text-sm leading-snug text-white/50">Your share ({sharePercent}%)</span>
            <span className="text-right text-base font-bold leading-snug text-[rgb(52,211,153)] sm:text-xl">{formatAmountInCurrency(yourShare, currency, preferredCurrency)}/mo</span>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <MemberAvatars members={members} onRemoveParticipant={onRemoveParticipant} />
          </div>
          <div className="shrink-0 text-[11px] font-medium text-red-300 sm:text-[13px]">
            {membersLeft}/{members.length} left to pay
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          {paid ? (
            <>
              <div className="w-full rounded-xl bg-emerald-400/10 py-2.5 text-center text-sm font-semibold text-emerald-300 sm:text-base">
                Paid this cycle
              </div>

              <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setShowUndoConfirm(true)}
                  className="w-full cursor-pointer rounded-xl border border-amber-300/35 py-2.5 text-sm font-semibold text-amber-200 transition-colors hover:bg-amber-300/10 sm:text-base"
                >
                  Undo Paid
                </button>
                <button
                  type="button"
                  onClick={openPaymentHistory}
                  className="w-full cursor-pointer rounded-xl border border-[#8EA6F5]/35 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-[#8EA6F5]/12 sm:text-base"
                >
                  View History
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleMarkPaidClick}
                className={`w-full rounded-xl border py-2.5 text-sm font-semibold transition-colors sm:text-base ${
                  hasPendingReceipt
                    ? 'cursor-pointer border-emerald-400/55 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                    : 'cursor-not-allowed border-white/5 text-white/30'
                }`}
              >
                Mark Paid?
              </button>

              {showWarning && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2">
                  <TriangleAlert className="h-[13px] w-[13px] shrink-0 text-amber-400" strokeWidth={1.8} />
                  <p className="text-xs text-amber-300">Please upload a receipt before marking as paid.</p>
                </div>
              )}

              {paymentError && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2">
                  <TriangleAlert className="h-[13px] w-[13px] shrink-0 text-amber-400" strokeWidth={1.8} />
                  <p className="text-xs text-amber-300">{paymentError}</p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowUpload(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-600/60 bg-red-500/10 py-2.5 text-sm font-semibold text-white/70 transition-all hover:bg-red-500/20 sm:text-base"
              >
                <Upload className="h-[14px] w-[14px]" strokeWidth={1.8} />
                Upload Receipt
              </button>
            </>
          )}
        </div>
      </div>
        
      {showUpload && <UploadReceiptModal onClose={() => setShowUpload(false)} onUpload={handleUpload} />}
      {showHistory && <PaymentHistoryModal records={historyRecords} preferredCurrency={preferredCurrency} onClose={() => setShowHistory(false)} />}
      {showDetails && typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
            <div className="relative w-[min(600px,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-[#0f1b2d] p-6 shadow-2xl sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 pr-10">
                  <p className={`text-base font-semibold ${resolvedCategoryColor}`}>{category}</p>
                  <h3 className="mt-1 text-3xl font-semibold leading-tight text-white">{name}</h3>
                </div>
                <div className="mt-4 flex shrink-0 items-center gap-2 pr-7">
                  {typeof subscriptionId === 'number' ? (
                    <EditSubscriptionButton
                      subscriptionId={subscriptionId}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70 transition-colors hover:bg-white/15 hover:text-white sm:h-10 sm:w-10"
                      iconClassName="h-[1.1rem] w-[1.1rem] sm:h-5 sm:w-5"
                    />
                  ) : null}
                  {onDeleteSubscription ? (
                    <DeleteSubscriptionButton
                      onConfirm={onDeleteSubscription}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70 transition-colors hover:bg-white/15 hover:text-white sm:h-10 sm:w-10"
                      iconClassName="h-[1.1rem] w-[1.1rem] sm:h-5 sm:w-5"
                    />
                  ) : null}
                  <button
                    type="button"
                    aria-label="Close split details"
                    onClick={() => setShowDetails(false)}
                    className="absolute right-2.5 top-2.5 flex h-6 w-6 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white sm:right-3 sm:top-3"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm uppercase tracking-[0.16em] text-white/35">Billing cycle</p>
                  <p className="mt-1 text-lg font-semibold text-white">{formatBillingCycle(details)}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm uppercase tracking-[0.16em] text-white/35">Status</p>
                  <p className="mt-1 text-lg font-semibold text-white">
                    {formatStatus(details?.status)}
                    <span className="ml-2 text-base font-medium text-white/55">
                      - Auto pay {details?.isAutoPay ? 'ON' : 'OFF'}
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-sm uppercase tracking-[0.16em] text-white/35">Start date</p>
                  <p className="mt-1 text-lg font-semibold text-white">{formatDate(details?.startDate)}</p>
                </div>
                {!shouldHideNextBilling && (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm uppercase tracking-[0.16em] text-white/35">Next billing</p>
                    <p className="mt-1 text-lg font-semibold text-white">{formatDate(details?.nextBillingDate)}</p>
                  </div>
                )}
                {hasTrialInfo && (
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm uppercase tracking-[0.16em] text-white/35">
                      {shouldHideNextBilling ? 'Trial ends / first billing' : 'Trial ends'}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-white">{formatDate(details?.trialEndsAt)}</p>
                  </div>
                )}
              </div>

              {(details?.planName || details?.notes) && (
                <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
                  {details.planName && (
                    <>
                      <p className="text-sm uppercase tracking-[0.16em] text-white/35">Plan</p>
                      <p className="mt-1 text-lg font-semibold text-white">{details.planName}</p>
                    </>
                  )}
                  {details.notes && (
                    <>
                      <p className={`${details.planName ? 'mt-3' : ''} text-sm uppercase tracking-[0.16em] text-white/35`}>Notes</p>
                      <p className="mt-1 text-base leading-6 text-white/70">{details.notes}</p>
                    </>
                  )}
                </div>
              )}

              <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-sm uppercase tracking-[0.16em] text-white/35">Split members</p>
                <p className="mt-1 text-base leading-6 text-white/70">
                  {members.map((member) => member.username).join(', ')}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
      {showUndoConfirm && typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
            <div className="w-[min(420px,calc(100vw-2rem))] rounded-2xl border border-amber-300/20 bg-[#0f1b2d] p-5 shadow-2xl">
              <div className="mb-4 flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-300/10 text-amber-200">
                  <TriangleAlert className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Undo paid status?</h3>
                  <p className="mt-1 text-sm leading-6 text-white/55">
                    Your old attachment will disappear from payment history. Continue?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowUndoConfirm(false)}
                  disabled={isUndoing}
                  className="rounded-xl border border-white/10 py-2.5 text-sm font-semibold text-white/65 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={handleUndoPaid}
                  disabled={isUndoing}
                  className="rounded-xl border border-amber-300/35 bg-amber-300/10 py-2.5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-300/18 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUndoing ? 'Removing...' : 'Yes'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
