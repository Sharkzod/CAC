import { Service, Package, Bundle, Customer } from '@/app/types';

export const registrationPackages: Package[] = [
  {
    id: 'business-name',
    name: 'Business Name Registration',
    description: 'Register your business name with CAC for sole proprietorships and partnerships',
    basePrice: 35000,
    features: [
      'Business Name Search & Reservation',
      'CAC Registration Fee',
      'Certificate of Registration',
      'Official Receipts'
    ],
    idealFor: ['Freelancers', 'Small Businesses', 'Startups', 'Sole Proprietors'],
    recommended: false
  },
  {
    id: 'llc',
    name: 'Limited Liability Company (LLC)',
    description: 'Complete registration for private limited companies with share capital',
    basePrice: 65000,
    features: [
      'Name Search & Reservation',
      'Complete CAC Registration',
      'Memorandum & Articles of Association',
      'Certificate of Incorporation',
      'Corporate Seal',
      'Registered Address Filing'
    ],
    idealFor: ['Growing Businesses', 'Tech Startups', 'Manufacturing Companies', 'Service Providers'],
    recommended: true
  },
  {
    id: 'ngo',
    name: 'NGO/Association Registration',
    description: 'Specialized registration for non-profits, NGOs, and associations',
    basePrice: 85000,
    features: [
      'Name Search & Reservation',
      'CAC Registration for Non-Profits',
      'Constitution Drafting',
      'Trustee Declaration Forms',
      'Certificate of Registration',
      'Regulatory Compliance Guide'
    ],
    idealFor: ['Non-Profits', 'Religious Organizations', 'Community Groups', 'Professional Associations'],
    recommended: false
  }
];

export const addonServices: Service[] = [
  {
    id: 'tax-id',
    name: 'Tax Identification Number (TIN)',
    description: 'Register with Federal Inland Revenue Service for tax purposes',
    category: 'compliance',
    price: 15000,
    icon: 'FileText',
    popular: true,
    recommendedFor: ['llc', 'business-name']
  },
  {
    id: 'corporate-bank-account',
    name: 'Corporate Bank Account Opening',
    description: 'Assistance with opening a corporate bank account',
    category: 'additional',
    price: 25000,
    icon: 'Banknote',
    popular: true,
    recommendedFor: ['llc']
  },
  {
    id: 'business-plan',
    name: 'Business Plan Development',
    description: 'Professional business plan creation for funding and strategy',
    category: 'consultation',
    price: 45000,
    icon: 'TrendingUp',
    recommendedFor: ['llc', 'business-name']
  },
  {
    id: 'accounting-setup',
    name: 'Accounting Software Setup',
    description: 'Set up accounting software with chart of accounts',
    category: 'compliance',
    price: 20000,
    icon: 'Calculator',
    recommendedFor: ['llc']
  },
  {
    id: 'website-design',
    name: 'Professional Website Design',
    description: 'Basic corporate website with hosting setup',
    category: 'additional',
    price: 75000,
    icon: 'Globe',
    recommendedFor: ['llc', 'ngo']
  },
  {
    id: 'logo-design',
    name: 'Logo & Brand Identity',
    description: 'Professional logo design and brand guidelines',
    category: 'additional',
    price: 35000,
    icon: 'Palette',
    popular: true,
    recommendedFor: ['business-name', 'llc', 'ngo']
  },
  {
    id: 'compliance-certificate',
    name: 'Annual Compliance Certificate',
    description: 'Annual returns filing and compliance certificate',
    category: 'compliance',
    price: 30000,
    icon: 'ShieldCheck',
    recommendedFor: ['llc', 'ngo']
  },
  {
    id: 'registered-office',
    name: 'Registered Office Address',
    description: 'One-year registered office address service',
    category: 'additional',
    price: 60000,
    icon: 'Building',
    recommendedFor: ['llc', 'ngo']
  }
];

export const bundles: Bundle[] = [
  {
    id: 'starter-bundle',
    name: 'Starter Bundle',
    description: 'Perfect for new small businesses',
    discountPercentage: 15,
    packageId: 'business-name',
    addonIds: ['tax-id', 'logo-design'],
    totalSavings: 12000
  },
  {
    id: 'growth-bundle',
    name: 'Growth Bundle',
    description: 'Complete setup for growing companies',
    discountPercentage: 20,
    packageId: 'llc',
    addonIds: ['tax-id', 'corporate-bank-account', 'logo-design'],
    totalSavings: 25000
  },
  {
    id: 'premium-bundle',
    name: 'Premium Bundle',
    description: 'Everything you need for professional setup',
    discountPercentage: 25,
    packageId: 'llc',
    addonIds: ['tax-id', 'corporate-bank-account', 'website-design', 'accounting-setup'],
    totalSavings: 55000
  }
];

export const customers: Customer[] = [
  {
    id: '1',
    name: 'Adebayo Johnson',
    role: 'Small Business Owner',
    rating: 5,
    testimonial: 'The package builder made it so easy to understand what I needed. Saved me ₦15,000 with their bundle!',
    company: 'Johnson Enterprises'
  },
  {
    id: '2',
    name: 'Chinwe Okoro',
    role: 'Tech Startup Founder',
    rating: 5,
    testimonial: 'Professional service from start to finish. The LLC registration with add-ons was perfectly tailored to our needs.',
    company: 'TechFlow Solutions'
  },
  {
    id: '3',
    name: 'Musa Ibrahim',
    role: 'NGO Director',
    rating: 4,
    testimonial: 'Registered our community NGO smoothly. The compliance guidance was invaluable.',
    company: 'Community Hope Initiative'
  }
];