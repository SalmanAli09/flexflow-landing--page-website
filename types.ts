
export interface Feature {
  title: string;
  description: string;
  icon: string;
  category: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
}
