import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
>;

const Button = ({
  children,
  className = '',
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) => {
  const variantClass =
    variant === 'primary'
      ? 'bg-orange-500 text-white hover:bg-orange-600'
      : 'border border-orange-300 bg-white text-orange-500 hover:bg-orange-50';

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${variantClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
