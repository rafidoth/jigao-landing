"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface WordSliderProps {
  words: string[];
  className?: string;
  interval?: number;
}

export function WordSlider({ words, className, interval = 2500 }: WordSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 400); // Half of the animation duration
    }, interval);

    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={cn("relative inline-flex overflow-hidden", className)}>
      <span
        className={cn(
          "inline-block transition-all duration-[400ms] ease-out",
          isAnimating
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        )}
      >
        {words[currentIndex]}
      </span>
    </span>
  );
}
