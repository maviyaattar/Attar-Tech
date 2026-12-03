export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  iconName: string;
  heroSnippet: string;
  benefits: string[];
  deliverables: string[];
  features: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  idealFor: string[];
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface TemplateItem {
  id: string;
  slug: string;
  title: string;
  category: 'saas' | 'startup' | 'agency' | 'business' | 'portfolio' | 'restaurant' | 'ecommerce' | 'ai' | 'landing-pages' | 'technology';
  categoryLabel: string;
  description: string;
  previewImage: string;
  badge?: string;
  highlights: string[];
  techStack: string[];
  features: string[];
  isFeatured?: boolean;
  demoType: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  clientType: string;
  category: string;
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  technologies: string[];
  liveStatus: string;
  timeline: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
