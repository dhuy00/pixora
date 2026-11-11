import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "primary-ghost"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  leftIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-jelly-mint text-black",
  secondary:
    "border-verge-ultraviolet bg-transparent text-white hover:bg-verge-ultraviolet",
  "primary-ghost":
    "border-transparent bg-jelly-mint text-black hover:bg-gray-primary hover:text-white hover:shadow-outline",
  outline:
    "border-secondary-text bg-transparent text-white hover:border-white",
  ghost:
    "border-transparent bg-transparent text-secondary-text hover:text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-6 py-2.5 text-xs",
  lg: "px-8 py-3 text-sm",
};

export default function Button({
  variant = "primary",
  size = "md",
  showArrow = false,
  leftIcon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "group inline-flex items-center justify-center rounded-full border font-mono font-bold tracking-wider transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {leftIcon && <span className="mr-1 shrink-0 flex items-center">{leftIcon}</span>}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-0 opacity-0 group-hover:w-4 group-hover:ml-1 group-hover:opacity-100 transition-all duration-200 overflow-hidden shrink-0"
          size={16}
        />
      )}
    </button>
  );
}
