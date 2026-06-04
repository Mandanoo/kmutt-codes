import { Pencil } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

type EditSubscriptionButtonProps = {
  subscriptionId: number;
  className?: string;
  iconClassName?: string;
};

export default function EditSubscriptionButton({
  subscriptionId,
  className = 'flex h-8 w-8 cursor-pointer items-center justify-center text-gray-300 transition-colors hover:text-white sm:h-9 sm:w-9 lg:h-10 lg:w-10',
  iconClassName = 'h-4 w-4 sm:h-[1.1rem] sm:w-[1.1rem] lg:h-5 lg:w-5',
}: EditSubscriptionButtonProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <button
      type="button"
      aria-label="Edit subscription"
      title="Edit"
      className={className}
      onClick={(event) => {
        event.stopPropagation();
        navigate(`/edit-subscription/${subscriptionId}`, {
          state: { returnTo: location.pathname },
        });
      }}
    >
      <Pencil className={iconClassName} strokeWidth={2} />
    </button>
  );
}
