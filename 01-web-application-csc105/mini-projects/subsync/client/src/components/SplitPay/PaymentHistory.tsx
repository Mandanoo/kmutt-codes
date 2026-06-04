import { Image as ImageIcon, X } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { PaymentRecord } from './types';
import { formatAmountInCurrency } from '../../lib/currency';

const STATUS_CLS: Record<PaymentRecord['status'], string> = {
  Approved: 'text-[rgb(52,211,153)]',
  Pending: 'text-[rgb(211,200,52)]',
  Rejected: 'text-[rgb(211,52,52)]',
};

interface PaymentHistoryModalProps {
  records: PaymentRecord[];
  preferredCurrency?: string;
  onClose: () => void;
}

export default function PaymentHistoryModal({ records, preferredCurrency, onClose }: PaymentHistoryModalProps) {
  const [previewRecord, setPreviewRecord] = useState<PaymentRecord | null>(null);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      {!previewRecord && (
        <div className="relative flex max-h-[80vh] min-h-[300px] w-[min(600px,calc(100vw-2rem))] flex-col rounded-2xl border border-white/10 bg-[#0f1b2d] p-4 shadow-2xl sm:p-6">
          <button
            aria-label="Close payment history"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

        <h2 className="mb-6 mt-4 text-2xl font-semibold text-white">Payment History</h2>

        <div className="flex flex-col gap-3 overflow-y-auto pr-1">
          {records.length === 0 && (
            <p className="py-8 text-center text-sm text-white/30">No payment history yet.</p>
          )}

          {records.map((record) => (
            <div key={record.id} className="rounded-xl border border-white/[0.07] bg-[#162240] p-4">
              {record.subscriptionName && (
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/35">
                  {record.subscriptionName}
                </p>
              )}

              <div className="mb-1 flex items-start justify-between">
                <span className="text-lg font-bold text-white">{formatAmountInCurrency(record.amount, record.currency, preferredCurrency)}</span>
                <span className={`text-sm font-semibold ${STATUS_CLS[record.status]}`}>
                  {record.status}
                </span>
              </div>

              <p className="mb-0.5 text-s text-white/40">Method • {record.method}</p>
              {record.paidBy && (
                <p className="mb-0.5 text-s text-white/40">Paid by • {record.paidBy}</p>
              )}
              <p className="mb-3 text-s text-white/40">Date • {record.date}</p>

              {record.fileUrl && (
                <button
                  onClick={() => setPreviewRecord(record)}
                  className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-white/50 transition-all hover:border-white/25 hover:text-white/80"
                >
                  <ImageIcon className="h-[13px] w-[13px]" strokeWidth={1.8} />
                  View Screenshot
                </button>
              )}
            </div>
          ))}
        </div>
        </div>
      )}

      {previewRecord?.fileUrl && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center p-4"
          onClick={() => setPreviewRecord(null)}
        >
          <div
            className="relative w-full max-w-[min(32rem,calc(100vw-2rem))]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close receipt preview"
              onClick={() => setPreviewRecord(null)}
              className="absolute -right-3 -top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0f1b2d] text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#1a2848]"
            >
              <X className="h-3 w-3" strokeWidth={2.2} />
            </button>

            {previewRecord.fileType === 'application/pdf' ? (
              <iframe
                src={previewRecord.fileUrl}
                title={previewRecord.fileName ?? 'Receipt PDF'}
                className="h-[75vh] w-full rounded-xl border border-white/10 bg-white"
              />
            ) : (
              <img src={previewRecord.fileUrl} alt="Receipt" className="w-full rounded-xl border border-white/10" />
            )}
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
