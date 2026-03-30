import { cn } from "@/lib/utils";
import { AvatarGroup } from "./avatar-group";

export interface FloatingCardProps {
    audience: string;
    avatars: string[];
    quote: string;
    className?: string;
    style?: React.CSSProperties;
}

export function FloatingCard({
    audience,
    avatars,
    quote,
    className,
    style,
}: FloatingCardProps) {
    return (
        <div
            className={cn(
                "relative max-w-xs p-4 rounded-2xl overflow-hidden",
                "bg-gradient-to-br from-white via-white to-accent/5",
                "shadow-[0_8px_30px_rgb(0,0,0,0.08),0_0_40px_-10px_var(--accent)]",
                "transition-all duration-300 ease-out",
                "hover:scale-105 hover:shadow-[0_12px_40px_rgb(0,0,0,0.12),0_0_50px_-5px_var(--accent)]",
                "cursor-default select-none",
                className
            )}
            style={style}
        >
            {/* Subtle accent glow in corner */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-accent/5 rounded-full blur-xl" />
            
            {/* Header: Avatars + Audience */}
            <div className="relative flex items-center gap-3 mb-3">
                <AvatarGroup avatars={avatars} size="sm" />
                <span className="text-sm font-semibold text-accent">
                    {audience}
                </span>
            </div>

            {/* Quote */}
            <p className="relative text-sm text-zinc-600 leading-relaxed">
                <span className="text-accent/40">&ldquo;</span>
                {quote}
                <span className="text-accent/40">&rdquo;</span>
            </p>
        </div>
    );
}
