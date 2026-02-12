
export interface YogaClass {
  id: string;
  name: string;
  description: string;
  instructor: string;
  duration: string;
  image: string;
  display_order?: number;
}

export interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  className: string;
  instructor: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle?: string;
  price: string;
  features?: string[];
  ctaText?: string;
  isPopular?: boolean;
  category?: 'plan' | 'private';
  display_order?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating?: number;
}

export type Theme = 'light' | 'dark';
