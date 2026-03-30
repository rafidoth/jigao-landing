/**
 * Common component prop types
 */
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

/**
 * Navigation item type
 */
export interface NavItem {
  name: string;
  href: string;
  external?: boolean;
}

/**
 * Feature card type
 */
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

/**
 * Testimonial type
 */
export interface Testimonial {
  id: string;
  quote: string;
  author: {
    name: string;
    role: string;
    company?: string;
    avatar?: string;
  };
}

/**
 * Pricing tier type
 */
export interface PricingTier {
  id: string;
  name: string;
  price: number | string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: {
    text: string;
    href: string;
  };
}

/**
 * FAQ item type
 */
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
