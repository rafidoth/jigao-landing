/**
 * Site configuration and constants
 */
export const siteConfig = {
  name: "Jigao",
  description: "Your compelling tagline goes here",
  url: "https://jigao.com",
  ogImage: "/images/og.png",
  links: {
    twitter: "https://twitter.com/jigao",
    github: "https://github.com/jigao",
  },
} as const;

/**
 * Navigation items
 */
export const navigation = {
  main: [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  footer: [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
} as const;

/**
 * Animation timing constants
 */
export const animations = {
  fast: 150,
  normal: 300,
  slow: 500,
  stagger: 100,
} as const;

/**
 * Breakpoints matching Tailwind defaults
 */
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;
