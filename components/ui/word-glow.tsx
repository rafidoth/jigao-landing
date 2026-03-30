"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface WordGlowProps {
    words: string[];
    className?: string;
    interval?: number;
    separator?: string;
}

export function WordGlow({
    words,
    className,
    interval = 2000,
    separator = ", "
}: WordGlowProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % words.length);
        }, interval);

        return () => clearInterval(timer);
    }, [words.length, interval]);

    return (
        <span className={cn("inline", className)}>
            {words.map((word, index) => {
                const isActive = index === activeIndex;
                const isLast = index === words.length - 1;
                const isSecondLast = index === words.length - 2;

                return (
                    <span key={word}>
                        <span
                            className={cn(
                                "relative inline-block transition-all duration-700 ease-out",
                                isActive
                                    ? "text-accent"
                                    : "text-zinc-400"
                            )}
                        >
                            {word}
                        </span>
                        {!isLast && (
                            <span className="text-zinc-400">
                                {isSecondLast ? ", and " : separator}
                            </span>
                        )}
                    </span>
                );
            })}
        </span>
    );
}
