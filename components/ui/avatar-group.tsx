import Image from "next/image";
import { cn } from "@/lib/utils";

export interface AvatarGroupProps {
    avatars: string[];
    maxDisplay?: number;
    size?: "sm" | "md" | "lg";
    className?: string;
}

const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
};

const overlapClasses = {
    sm: "-ml-2",
    md: "-ml-2.5",
    lg: "-ml-3",
};

export function AvatarGroup({
    avatars,
    maxDisplay = 3,
    size = "md",
    className,
}: AvatarGroupProps) {
    const displayAvatars = avatars.slice(0, maxDisplay);
    const remainingCount = avatars.length - maxDisplay;

    return (
        <div className={cn("flex items-center", className)}>
            {displayAvatars.map((avatar, index) => (
                <div
                    key={index}
                    className={cn(
                        "relative rounded-full border-2 border-white overflow-hidden",
                        sizeClasses[size],
                        index > 0 && overlapClasses[size]
                    )}
                >
                    <Image
                        src={avatar}
                        alt={`Avatar ${index + 1}`}
                        fill
                        className="object-cover"
                    />
                </div>
            ))}
            {remainingCount > 0 && (
                <div
                    className={cn(
                        "flex items-center justify-center rounded-full bg-zinc-100 text-zinc-600 text-xs font-medium border-2 border-white",
                        sizeClasses[size],
                        overlapClasses[size]
                    )}
                >
                    +{remainingCount}
                </div>
            )}
        </div>
    );
}
