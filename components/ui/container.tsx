import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  children?: ReactNode;
}

export function Container({
  as: Component = "div",
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      {...props}
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        {
          sm: "max-w-2xl",
          md: "max-w-4xl",
          lg: "max-w-6xl",
          xl: "max-w-7xl",
          full: "max-w-full",
        }[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
