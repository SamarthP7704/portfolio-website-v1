import * as React from "react";
import { cn } from "./utils";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant="default", size="md", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-xl font-medium transition active:scale-[0.98]";
    const variants: Record<string,string> = {
      default: "bg-brand text-white hover:opacity-90",
      outline: "border border-slate-300 dark:border-slate-700 hover:bg-slate-100/50 dark:hover:bg-slate-800/50",
      ghost: "hover:bg-slate-100/60 dark:hover:bg-slate-800/60"
    };
    const sizes: Record<string,string> = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4",
      lg: "h-12 px-6 text-lg"
    };
    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
    );
  }
);
Button.displayName = "Button";
