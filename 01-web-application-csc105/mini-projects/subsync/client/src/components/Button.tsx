import React from "react";

type ButtonVariant = "default" | "gradient" | "outline" | "teal";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "default",
  children,
  className = "",
  style,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center px-7 py-[6px] text-[1.4rem] tracking-[0.05em] cursor-pointer select-none transition-all duration-200 font-jersey";

  const variants: Record<ButtonVariant, string> = {
    default: "bg-indigo-500 text-white rounded-[7px] hover:bg-indigo-600",

    outline:
      "bg-[#2D3D6D] text-white rounded-[7px] border border-indigo-500 hover:bg-[#3d559a]",

    teal: "bg-teal-400 text-black rounded-[7px] hover:bg-[rgba(48,189,170,0.7)]",

    gradient: `
      rounded-[30px] border border-transparent text-white
      [background:linear-gradient(to_right,#253258_17%,#2D3D6D_59%,#253258_100%)_padding-box,linear-gradient(to_right,#2DD4BF,#6366F1)_border-box]
      hover:[background:linear-gradient(to_right,#3a4f8a_17%,#4a5fa0_59%,#3a4f8a_100%)_padding-box,linear-gradient(to_right,#5AE8D8,#7A7DFF)_border-box]
      `,
  };

  return (
    <button
      style={{ ...style, fontFamily: "'Jersey 25', cursive" }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
