import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        { className, variant = "primary", size = "md", children, ...props },
        ref
    ) => {
        return (
            <button
                ref={ref}
                className={cn(
                    // Base styles
                    "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    // Variants
                    {
                        primary:
                            "bg-accent text-accent-foreground hover:bg-accent/80 focus-visible:ring-foreground",
                        secondary:
                            "bg-zinc-100 text-zinc-900 hover:bg-zinc-200",
                        outline:
                            "border border-zinc-200 bg-transparent hover:bg-zinc-100",
                        ghost:
                            "bg-transparent hover:bg-zinc-100",
                    }[variant],
                    // Sizes
                    {
                        sm: "h-7 px-4 text-sm rounded-md",
                        md: "h-8 px-6 text-base rounded",
                        lg: "h-14 px-8 text-lg rounded-xl",
                    }[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
