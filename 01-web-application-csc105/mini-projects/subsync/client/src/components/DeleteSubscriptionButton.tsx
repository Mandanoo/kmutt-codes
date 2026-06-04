import { type ReactNode, useState } from 'react';
import { createPortal } from 'react-dom';
import { Trash2 } from 'lucide-react';

type DeleteSubscriptionButtonProps = {
  onConfirm: () => Promise<void> | void;
  className?: string;
  iconClassName?: string;
  children?: ReactNode;
};

export default function DeleteSubscriptionButton({
  onConfirm,
  className = 'flex h-8 w-8 cursor-pointer items-center justify-center text-gray-300 transition-colors hover:text-white sm:h-9 sm:w-9 lg:h-10 lg:w-10',
  iconClassName = 'h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem] lg:h-5 lg:w-5',
  children,
}: DeleteSubscriptionButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleConfirm() {
    try {
      setIsDeleting(true);
      await onConfirm();
      setIsOpen(false);
    } finally {
      setIsDeleting(false);
    }
  }

  const dialog =
    isOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[2100] flex items-center justify-center bg-black/55 px-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-subscription-title"
            onClick={(event) => {
              event.stopPropagation();
              setIsOpen(false);
            }}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#162846] p-5 text-center shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
              onClick={(event) => event.stopPropagation()}
            >
              <h2 id="delete-subscription-title" className="text-lg font-semibold text-white">
                are you sure you want to delete?
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  disabled={isDeleting}
                  className="cursor-pointer rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isDeleting}
                  className="cursor-pointer rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDeleting ? 'Deleting...' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        aria-label="Delete subscription"
        title="Delete"
        className={className}
        onClick={(event) => {
          event.stopPropagation();
          setIsOpen(true);
        }}
      >
        {children ?? <Trash2 className={iconClassName} strokeWidth={2} />}
      </button>

      {dialog}
    </>
  );
}
