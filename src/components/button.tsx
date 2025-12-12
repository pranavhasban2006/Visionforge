import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const base =
      "px-4 py-2 rounded-xl font-medium transition-all active:scale-95";

    const styles = {
      default: "bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white",
      outline:
        "border border-zinc-600 text-zinc-300 hover:bg-zinc-800 hover:text-white",
    };

    return (
      <button
        className={cn(base, styles[variant], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
