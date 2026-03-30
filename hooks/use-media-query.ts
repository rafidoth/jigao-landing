"use client";

import { useState, useEffect } from "react";
import { breakpoints } from "@/lib/constants";

type Breakpoint = keyof typeof breakpoints;

/**
 * Hook to detect current breakpoint
 */
export function useBreakpoint() {
  const [current, setCurrent] = useState<Breakpoint | null>(null);

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth;
      if (width >= breakpoints["2xl"]) {
        setCurrent("2xl");
      } else if (width >= breakpoints.xl) {
        setCurrent("xl");
      } else if (width >= breakpoints.lg) {
        setCurrent("lg");
      } else if (width >= breakpoints.md) {
        setCurrent("md");
      } else if (width >= breakpoints.sm) {
        setCurrent("sm");
      } else {
        setCurrent(null);
      }
    };

    checkBreakpoint();
    window.addEventListener("resize", checkBreakpoint);
    return () => window.removeEventListener("resize", checkBreakpoint);
  }, []);

  return current;
}

/**
 * Hook to detect if at least a certain breakpoint
 */
export function useMediaQuery(breakpoint: Breakpoint): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const query = `(min-width: ${breakpoints[breakpoint]}px)`;
    const media = window.matchMedia(query);
    
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    
    setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [breakpoint]);

  return matches;
}
