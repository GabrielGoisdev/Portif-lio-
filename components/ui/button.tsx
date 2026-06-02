import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export function Button({ 
  children, 
  className, 
  variant = "primary",
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-white text-black hover:bg-white/90",
    secondary: "glass-card glass-card-hover",
    ghost: "hover:bg-white/5",
  };

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-xl font-medium transition-all duration-300",
        "focus:outline-none focus:ring-2 focus:ring-white/20",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
