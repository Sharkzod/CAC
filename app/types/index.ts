export type ServiceCategory = 'document' | 'compliance' | 'consultation' | 'additional';

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  price: number;
  icon: string;
  popular?: boolean;
  recommendedFor?: string[];
}

export interface Package {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  features: string[];
  idealFor: string[];
  savings?: number;
  recommended?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  discountPercentage: number;
  packageId: string;
  addonIds: string[];
  totalSavings: number;
}

export interface Customer {
  id: string;
  name: string;
  role: string;
  rating: number;
  testimonial: string;
  company: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  type: 'package' | 'addon';
  quantity: number;
}