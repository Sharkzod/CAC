'use client'
import React, { useState, useEffect } from 'react';
import { Plus, Check, Sparkles, Gift, TrendingUp, Shield, Zap, ArrowRight, Clock, Users, Star, MessageCircle, Phone, Mail, Award, Target, DollarSign, ChevronRight, Building, FileText, Globe, CreditCard } from 'lucide-react';

// ============================================
// CUSTOMIZATION SECTION 1: CONTACT INFORMATION
// ============================================
const CONTACT_INFO = {
  phone: '+234 800 123 4567',
  phoneLink: 'tel:+2348001234567',
  whatsapp: '+234 800 123 4567',
  whatsappLink: 'https://wa.me/2348001234567',
  email: 'info@cacservices.ng'
};

// ============================================
// CUSTOMIZATION SECTION 2: PRICING & SERVICES
// ============================================
const CAC_SERVICES = {
  registrationTypes: [
    {
      id: 'business_name',
      name: 'Business Name Registration',
      price: 15000,
      deliverables: ['Business Name Certificate', 'Status Report'],
      popular: false,
      turnaround: '3-5 business days',
      description: 'Perfect for sole proprietors and small businesses',
      idealFor: ['Freelancers', 'Small retailers', 'Service providers'],
      testimonial: {
        name: 'Chioma A.',
        business: 'Beauty Salon',
        text: 'Got my business name in 4 days. Very smooth process!',
        rating: 5
      }
    },
    {
      id: 'limited_liability',
      name: 'Limited Liability Company (LLC)',
      price: 50000,
      deliverables: ['Certificate of Incorporation', 'Memorandum & Articles of Association', 'Form CAC 1.1', 'Status Report'],
      popular: true,
      turnaround: '7-10 business days',
      description: 'Most popular choice for growing businesses',
      idealFor: ['Tech startups', 'Import/Export', 'Consulting firms'],
      testimonial: {
        name: 'Emeka O.',
        business: 'Tech Startup',
        text: 'Professional service. They guided us through everything!',
        rating: 5
      }
    },
    {
      id: 'incorporated_trustees',
      name: 'Incorporated Trustees (NGO)',
      price: 45000,
      deliverables: ['Certificate of Incorporation', 'Constitution', 'Form CAC IT1', 'Status Report'],
      popular: false,
      turnaround: '7-10 business days',
      description: 'Ideal for non-profit organizations',
      idealFor: ['Charities', 'Religious bodies', 'Community groups'],
      testimonial: {
        name: 'Pastor David',
        business: 'Faith Foundation',
        text: 'Excellent support for our NGO registration. Highly recommended!',
        rating: 5
      }
    }
  ],
  addons: [
    {
      id: 'tax_registration',
      name: 'Tax Registration (TIN)',
      price: 10000,
      category: 'Compliance',
      icon: Shield,
      recommended: true,
      savings: 0,
      description: 'Get your Tax Identification Number',
      benefit: 'Required for invoicing and tax compliance'
    },
    {
      id: 'business_plan',
      name: 'Business Plan Development',
      price: 30000,
      category: 'Strategy',
      icon: TrendingUp,
      recommended: false,
      savings: 0,
      description: 'Professional business plan for investors',
      benefit: 'Increase funding chances by 60%'
    },
    {
      id: 'logo_design',
      name: 'Logo Design',
      price: 15000,
      category: 'Branding',
      icon: Sparkles,
      recommended: true,
      savings: 5000,
      description: '3 concepts, unlimited revisions',
      benefit: 'Professional brand identity from day one'
    },
    {
      id: 'bank_account',
      name: 'Corporate Bank Account Setup',
      price: 20000,
      category: 'Banking',
      icon: CreditCard,
      recommended: true,
      savings: 0,
      description: 'We handle the paperwork for you',
      benefit: 'Skip the long bank queues'
    },
    {
      id: 'tax_consulting',
      name: 'Tax Consulting (First Year)',
      price: 50000,
      category: 'Compliance',
      icon: Shield,
      recommended: false,
      savings: 10000,
      description: 'Expert tax guidance for 12 months',
      benefit: 'Avoid costly tax penalties'
    },
    {
      id: 'website_basic',
      name: 'Basic Website Development',
      price: 80000,
      category: 'Digital',
      icon: Globe,
      recommended: false,
      savings: 20000,
      description: '5-page responsive website',
      benefit: 'Be found online by customers'
    }
  ],
  bundles: [
    {
      id: 'starter',
      name: 'Starter Bundle',
      addons: ['tax_registration', 'logo_design'],
      discount: 5000,
      description: 'Essential services to launch your business',
      mostPopular: false
    },
    {
      id: 'growth',
      name: 'Growth Bundle',
      addons: ['tax_registration', 'logo_design', 'bank_account', 'website_basic'],
      discount: 15000,
      description: 'Everything you need to hit the ground running',
      mostPopular: true
    }
  ]
};

// ============================================
// CUSTOMIZATION SECTION 3: PAYMENT INTEGRATION
// ============================================
const handleCheckout = (selectedRegistration: any, selectedAddons: any[], totalAmount: number) => {
  console.log('Checkout initiated:', {
    registration: selectedRegistration,
    addons: selectedAddons,
    total: totalAmount
  });
  
  alert(`Ready to checkout! Total: ₦${totalAmount.toLocaleString()}\n\nIntegrate your payment gateway here.`);
};

interface RegistrationType {
  id: string;
  name: string;
  price: number;
  deliverables: string[];
  popular: boolean;
  turnaround: string;
  description: string;
  idealFor: string[];
  testimonial: {
    name: string;
    business: string;
    text: string;
    rating: number;
  };
}

interface Addon {
  id: string;
  name: string;
  price: number;
  category: string;
  icon: any;
  recommended: boolean;
  savings: number;
  description: string;
  benefit: string;
}

interface Bundle {
  id: string;
  name: string;
  addons: string[];
  discount: number;
  description: string;
  mostPopular: boolean;
}

export default function CACPackageBuilder() {
  const [selectedRegistration, setSelectedRegistration] = useState<RegistrationType | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);
  const [totalSavings, setTotalSavings] = useState<number>(0);
  const [appliedBundle, setAppliedBundle] = useState<Bundle | null>(null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showComparison, setShowComparison] = useState<boolean>(false);
  const [customerCount, setCustomerCount] = useState<number>(5000);
  const [showContactModal, setShowContactModal] = useState<boolean>(false);

  useEffect(() => {
    const savings = selectedAddons.reduce((sum, addon) => sum + addon.savings, 0);
    const bundleDiscount = appliedBundle ? appliedBundle.discount : 0;
    setTotalSavings(savings + bundleDiscount);
  }, [selectedAddons, appliedBundle]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCustomerCount(prev => prev + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleRegistrationSelect = (registration: RegistrationType) => {
    setSelectedRegistration(registration);
  };

  const toggleAddon = (addon: Addon) => {
    setSelectedAddons(prev => {
      const isSelected = prev.find(a => a.id === addon.id);
      if (isSelected) {
        return prev.filter(a => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  const applyBundle = (bundle: Bundle) => {
    const bundleAddons = CAC_SERVICES.addons.filter(addon => 
      bundle.addons.includes(addon.id)
    );
    setSelectedAddons(bundleAddons);
    setAppliedBundle(bundle);
  };

  const calculateTotal = () => {
    const registrationPrice = selectedRegistration ? selectedRegistration.price : 0;
    const addonsPrice = selectedAddons.reduce((sum, addon) => sum + addon.price, 0);
    const bundleDiscount = appliedBundle ? appliedBundle.discount : 0;
    return registrationPrice + addonsPrice - bundleDiscount;
  };

  const formatPrice = (price: number) => {
    return `₦${price.toLocaleString()}`;
  };

  const groupedAddons = CAC_SERVICES.addons.reduce((acc: Record<string, Addon[]>, addon) => {
    if (!acc[addon.category]) {
      acc[addon.category] = [];
    }
    acc[addon.category].push(addon);
    return acc;
  }, {});

  const recommendedAddons = CAC_SERVICES.addons.filter(a => a.recommended);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Floating Contact Button */}
      <button
        onClick={() => setShowContactModal(!showContactModal)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-slate-800 to-slate-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-50 group"
      >
        <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed bottom-24 right-6 bg-white rounded-xl shadow-2xl p-6 w-80 z-50 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-slate-800">Contact Us</h3>
            <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
              <Building className="w-5 h-5 text-slate-700" />
            </div>
          </div>
          <div className="space-y-3">
            <a href={CONTACT_INFO.phoneLink} className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-200 border border-slate-200 hover:border-slate-300 group">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-slate-800">Call Us</p>
                <p className="text-sm text-slate-600">{CONTACT_INFO.phone}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
            <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-200 border border-slate-200 hover:border-slate-300 group">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-slate-800">WhatsApp</p>
                <p className="text-sm text-slate-600">Chat with us now</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
            <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-200 border border-slate-200 hover:border-slate-300 group">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-slate-800">Email</p>
                <p className="text-sm text-slate-600">{CONTACT_INFO.email}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>
      )}

      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-gradient-to-r from-slate-800 to-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-semibold mb-6 shadow-lg">
              <Users className="w-4 h-4 mr-2" />
              {customerCount.toLocaleString()}+ Businesses Registered
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Build Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Business Package</span>
            </h1>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-6">Professional CAC registration services tailored for your business needs</p>
            
            {selectedRegistration && (
              <div className="max-w-md mx-auto">
                <div className="flex items-center justify-center space-x-4 mb-2">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs mt-2 text-slate-600 font-medium">Registration</span>
                  </div>
                  <div className="flex-1 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${selectedAddons.length > 0 ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 'bg-slate-200'}`}>
                      {selectedAddons.length > 0 ? <Check className="w-5 h-5 text-white" /> : <span className="text-slate-400 text-sm">2</span>}
                    </div>
                    <span className="text-xs mt-2 text-slate-600 font-medium">Services</span>
                  </div>
                  <div className="flex-1 h-1 bg-slate-200 rounded-full"></div>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center shadow-lg">
                      <span className="text-slate-400 text-sm">3</span>
                    </div>
                    <span className="text-xs mt-2 text-slate-600 font-medium">Checkout</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Comparison Toggle */}
              <div className="flex justify-end">
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className="flex items-center text-sm text-slate-700 hover:text-blue-600 font-medium transition-colors group"
                >
                  <Target className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  {showComparison ? 'Hide' : 'Compare'} Registration Types
                  <ChevronRight className={`w-4 h-4 ml-1 transition-transform ${showComparison ? 'rotate-90' : ''}`} />
                </button>
              </div>

              {/* Comparison Table */}
              {showComparison && (
                <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-200">
                          <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Feature</th>
                          {CAC_SERVICES.registrationTypes.map(reg => (
                            <th key={reg.id} className="text-center py-3 px-4 text-sm font-semibold text-slate-700">{reg.name.split(' ')[0]}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-100">
                          <td className="py-4 px-4 font-medium text-slate-700">Price</td>
                          {CAC_SERVICES.registrationTypes.map(reg => (
                            <td key={reg.id} className="text-center py-4 px-4 font-bold text-blue-600">{formatPrice(reg.price)}</td>
                          ))}
                        </tr>
                        <tr className="border-b border-slate-100">
                          <td className="py-4 px-4 font-medium text-slate-700">Timeline</td>
                          {CAC_SERVICES.registrationTypes.map(reg => (
                            <td key={reg.id} className="text-center py-4 px-4 text-slate-600">{reg.turnaround}</td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Registration Type Selection */}
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-slate-200">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center mr-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Choose Registration Type</h2>
                    <p className="text-slate-600">Select the best fit for your business</p>
                  </div>
                </div>
              
                <div className="grid md:grid-cols-3 gap-6">
                  {CAC_SERVICES.registrationTypes.map(reg => (
                    <div
                      key={reg.id}
                      onClick={() => handleRegistrationSelect(reg)}
                      onMouseEnter={() => setHoveredItem(reg.id)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className={`relative rounded-xl p-6 cursor-pointer transition-all duration-300 border-2 ${
                        selectedRegistration?.id === reg.id
                          ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-xl'
                          : 'border-slate-200 hover:border-slate-300 hover:shadow-lg'
                      }`}
                    >
                      {/* {reg.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                          <Star className="w-3 h-3 inline mr-1" />
                          Most Popular
                        </div>
                      )}
                       */}
                      <div className="mb-5">
                        <h3 className="font-bold text-slate-900 mb-3 text-lg">{reg.name}</h3>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">{reg.description}</p>
                        <div className="flex items-baseline mb-3">
                          <span className="text-2xl font-bold text-slate-900">{formatPrice(reg.price)}</span>
                        </div>
                        <div className="flex items-center text-sm text-slate-500 mb-4">
                          <Clock className="w-4 h-4 mr-2" />
                          {reg.turnaround}
                        </div>
                        
                        <div className="bg-slate-50 rounded-lg p-3 mb-4 border border-slate-100">
                          <p className="text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Ideal for:</p>
                          <div className="flex flex-wrap gap-2">
                            {reg.idealFor.map((type, idx) => (
                              <span key={idx} className="text-xs bg-white text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200">
                                {type}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {(selectedRegistration?.id === reg.id || hoveredItem === reg.id) && (
                        <>
                          <div className="border-t border-slate-100 pt-4 mb-4">
                            <p className="text-sm font-semibold text-slate-700 mb-3">Includes:</p>
                            <div className="space-y-2">
                              {reg.deliverables.map((item, idx) => (
                                <div key={idx} className="flex items-start">
                                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
                                    <Check className="w-3 h-3 text-green-600" />
                                  </div>
                                  <span className="text-sm text-slate-600">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg p-4 border border-slate-200">
                            <div className="flex items-center mb-3">
                              {[...Array(reg.testimonial.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />
                              ))}
                            </div>
                            <p className="text-sm text-slate-700 italic mb-3 leading-relaxed">"{reg.testimonial.text}"</p>
                            <p className="text-sm font-semibold text-slate-900">
                              {reg.testimonial.name}
                              <span className="text-slate-600 font-normal"> — {reg.testimonial.business}</span>
                            </p>
                          </div>
                        </>
                      )}

                      {selectedRegistration?.id === reg.id && (
                        <div className="absolute top-4 right-4">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                            <Check className="w-5 h-5 text-white" />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bundle Recommendations */}
              {selectedRegistration && recommendedAddons.length > 0 && selectedAddons.length === 0 && (
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl shadow-lg p-8 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                  <div className="relative z-10">
                    <div className="flex items-start mb-6">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mr-5 shadow-lg">
                        <Gift className="w-7 h-7" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-3">Smart Bundles</h3>
                        <p className="text-slate-300 mb-6">Save money and time with our curated packages</p>
                        <div className="grid md:grid-cols-2 gap-5">
                          {CAC_SERVICES.bundles.map(bundle => {
                            const bundleAddons = CAC_SERVICES.addons.filter(a => bundle.addons.includes(a.id));
                            const bundleTotal = bundleAddons.reduce((sum, a) => sum + a.price, 0);
                            
                            return (
                              <div key={bundle.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                                <div className="flex items-center justify-between mb-4">
                                  <h4 className="font-bold text-lg">{bundle.name}</h4>
                                  {bundle.mostPopular && (
                                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                      POPULAR
                                    </div>
                                  )}
                                </div>
                                <p className="text-slate-300 text-sm mb-4">{bundle.description}</p>
                                
                                <div className="space-y-2 mb-5">
                                  {bundleAddons.map(addon => (
                                    <div key={addon.id} className="flex items-center text-sm">
                                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mr-3">
                                        <Check className="w-3 h-3 text-green-400" />
                                      </div>
                                      <span>{addon.name}</span>
                                    </div>
                                  ))}
                                </div>

                                <div className="border-t border-white/20 pt-4">
                                  <div className="flex justify-between items-center mb-2">
                                    <span className="text-slate-300">Regular Price</span>
                                    <span className="line-through text-slate-400">{formatPrice(bundleTotal)}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="font-bold text-lg">Bundle Price</span>
                                    <span className="text-2xl font-bold text-white">{formatPrice(bundleTotal - bundle.discount)}</span>
                                  </div>
                                  <div className="text-green-400 text-sm font-semibold mt-2">
                                    Save {formatPrice(bundle.discount)}!
                                  </div>
                                </div>

                                <button
                                  onClick={() => applyBundle(bundle)}
                                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 rounded-lg mt-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                                >
                                  Select Bundle
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Add-on Services */}
              {selectedRegistration && (
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-slate-200">
                  <div className="flex items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 flex items-center justify-center mr-4">
                      <Sparkles className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Enhance Your Package</h2>
                      <p className="text-slate-600">Add complementary services to complete your setup</p>
                    </div>
                  </div>

                  {Object.entries(groupedAddons).map(([category, addons]) => (
                    <div key={category} className="mb-10 last:mb-0">
                      <div className="flex items-center mb-6 pb-2 border-b border-slate-100">
                        <h3 className="text-xl font-bold text-slate-800">{category}</h3>
                        <div className="ml-4 text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                          {addons.length} services
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        {(addons as Addon[]).map(addon => {
                          const isSelected = selectedAddons.find(a => a.id === addon.id);
                          const Icon = addon.icon;
                          return (
                            <div
                              key={addon.id}
                              onClick={() => toggleAddon(addon)}
                              className={`relative rounded-xl p-5 cursor-pointer transition-all duration-300 border-2 ${
                                isSelected
                                  ? 'border-blue-600 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg'
                                  : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                              }`}
                            >
                              {addon.recommended && !isSelected && (
                                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                  Recommended
                                </div>
                              )}
                              
                              {addon.savings > 0 && (
                                <div className="absolute -top-2 -left-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                  Save {formatPrice(addon.savings)}
                                </div>
                              )}

                              <div className="flex items-start">
                                <div className={`p-3 rounded-lg mr-4 ${isSelected ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 'bg-slate-100'}`}>
                                  <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-slate-600'}`} />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-start justify-between mb-2">
                                    <p className="font-semibold text-slate-900">{addon.name}</p>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ml-3 transition-all ${
                                      isSelected ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md' : 'bg-slate-200'
                                    }`}>
                                      {isSelected ? (
                                        <Check className="w-4 h-4 text-white" />
                                      ) : (
                                        <Plus className="w-4 h-4 text-slate-600" />
                                      )}
                                    </div>
                                  </div>
                                  <p className="text-sm text-slate-600 mb-3">{addon.description}</p>
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full inline-block">
                                        {addon.benefit}
                                      </p>
                                    </div>
                                    <span className="font-bold text-slate-900">{formatPrice(addon.price)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar - Package Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-2xl p-6 text-white sticky top-6 shadow-2xl border border-slate-700">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold">Package Summary</h2>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 flex items-center justify-center">
                    <Building className="w-5 h-5 text-blue-300" />
                  </div>
                </div>
                
                {!selectedRegistration ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 flex items-center justify-center">
                      <Sparkles className="w-10 h-10 text-blue-300 opacity-50" />
                    </div>
                    <p className="text-slate-400">Select a registration type to begin building your package</p>
                  </div>
                ) : (
                  <>
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 mb-4 border border-slate-700">
                      <p className="text-slate-400 text-xs uppercase tracking-wide mb-2 font-medium">Registration Type</p>
                      <p className="font-bold mb-2 text-lg">{selectedRegistration.name}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center text-sm text-slate-300">
                          <Clock className="w-4 h-4 mr-2" />
                          {selectedRegistration.turnaround}
                        </div>
                        <span className="text-xl font-bold">{formatPrice(selectedRegistration.price)}</span>
                      </div>
                    </div>

                    {appliedBundle && (
                      <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl p-4 mb-4 border border-amber-500/30">
                        <div className="flex items-center mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center mr-3">
                            <Gift className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <span className="font-bold">{appliedBundle.name} Applied</span>
                            <p className="text-xs text-amber-300/80 mt-1">{appliedBundle.description}</p>
                          </div>
                        </div>
                        <div className="text-center bg-amber-500/10 py-2 rounded-lg">
                          <p className="text-lg font-bold text-amber-300">Discount: -{formatPrice(appliedBundle.discount)}</p>
                        </div>
                      </div>
                    )}

                    {selectedAddons.length > 0 && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-slate-400 text-xs uppercase tracking-wide font-medium">Add-on Services</p>
                          <span className="text-sm bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
                            {selectedAddons.length} selected
                          </span>
                        </div>
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                          {selectedAddons.map(addon => (
                            <div key={addon.id} className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-3 flex justify-between items-center border border-slate-700 hover:border-slate-600 transition-colors">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{addon.name}</p>
                                {addon.savings > 0 && (
                                  <p className="text-xs text-green-400 mt-1">Save: {formatPrice(addon.savings)}</p>
                                )}
                              </div>
                              <span className="font-semibold ml-3">{formatPrice(addon.price)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {totalSavings > 0 && (
                      <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-4 mb-6 border border-green-500/30">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Sparkles className="w-5 h-5 text-green-400 mr-3" />
                            <span className="font-bold text-green-300">Total Savings</span>
                          </div>
                          <span className="text-2xl font-bold text-green-300">{formatPrice(totalSavings)}</span>
                        </div>
                      </div>
                    )}

                    <div className="border-t border-slate-700 pt-6 mb-8">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold">Total Investment</span>
                        <div className="text-right">
                          {totalSavings > 0 && (
                            <div className="text-sm line-through text-slate-400 mb-1">
                              {formatPrice(calculateTotal() + totalSavings)}
                            </div>
                          )}
                          <div className="text-3xl font-bold">{formatPrice(calculateTotal())}</div>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 text-center">All prices inclusive of VAT</p>
                    </div>

                    <button 
                      onClick={() => handleCheckout(selectedRegistration, selectedAddons, calculateTotal())}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg mb-4 group relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <span className="relative flex items-center justify-center">
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>

                    <div className="flex items-center justify-center text-xs text-slate-400 space-x-4">
                      <div className="flex items-center">
                        <Shield className="w-4 h-4 mr-2 text-blue-400" />
                        <span>Secure payment</span>
                      </div>
                      <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
                      <div className="flex items-center">
                        <Check className="w-4 h-4 mr-2 text-green-400" />
                        <span>Money-back guarantee</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          {selectedRegistration && (
            <div className="mt-12 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl shadow-2xl p-8 text-white overflow-hidden relative">
              <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full -translate-x-32 -translate-y-32"></div>
              <div className="relative z-10">
                <div className="grid md:grid-cols-4 gap-8 text-center">
                  <div className="p-6">
                    <div className="text-4xl font-bold mb-2 text-white">5000+</div>
                    <div className="text-slate-300">Happy Clients</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl font-bold mb-2 text-green-400">98%</div>
                    <div className="text-slate-300">Success Rate</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl font-bold mb-2 text-blue-400">3-10</div>
                    <div className="text-slate-300">Days Delivery</div>
                  </div>
                  <div className="p-6">
                    <div className="text-4xl font-bold mb-2 text-amber-400">24/7</div>
                    <div className="text-slate-300">Support</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}