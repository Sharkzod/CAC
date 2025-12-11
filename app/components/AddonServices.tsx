import React from 'react';
import { Service } from '@/app/types';
import { FileText, Banknote, TrendingUp, Calculator, Globe, Palette, ShieldCheck, Building, Crown } from 'lucide-react';

interface AddonServicesProps {
  services: Service[];
  selectedServices: Service[];
  onToggleService: (service: Service) => void;
}

const AddonServices: React.FC<AddonServicesProps> = ({
  services,
  selectedServices,
  onToggleService
}) => {
  const getIcon = (iconName: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      FileText: <FileText className="h-5 w-5" />,
      Banknote: <Banknote className="h-5 w-5" />,
      TrendingUp: <TrendingUp className="h-5 w-5" />,
      Calculator: <Calculator className="h-5 w-5" />,
      Globe: <Globe className="h-5 w-5" />,
      Palette: <Palette className="h-5 w-5" />,
      ShieldCheck: <ShieldCheck className="h-5 w-5" />,
      Building: <Building className="h-5 w-5" />,
    };
    return iconMap[iconName] || <FileText className="h-5 w-5" />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      document: 'bg-cyan-50 text-cyan-700 border-cyan-200',
      compliance: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      consultation: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      additional: 'bg-amber-50 text-amber-700 border-amber-200'
    };
    return colors[category] || 'bg-slate-50 text-slate-700 border-slate-200';
  };

  return (
    <div className="py-8 sm:py-12">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
            Add Complementary Services
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            Enhance your registration package with these essential services. All prices are one-time fees.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service) => {
            const isSelected = selectedServices.some(s => s.id === service.id);
            
            return (
              <div
                key={service.id}
                className={`bg-white rounded-xl border-2 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl ${
                  isSelected 
                    ? 'border-teal-600 ring-2 ring-teal-100 shadow-lg' 
                    : 'border-slate-200 hover:border-teal-300'
                }`}
              >
                {/* Header with Icon and Popular Badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-lg flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-teal-100 text-teal-600' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {getIcon(service.icon)}
                  </div>
                  {service.popular && (
                    <div className="flex items-center bg-amber-50 text-amber-700 px-2 py-1 rounded-md text-xs font-semibold border border-amber-200">
                      <Crown className="h-3 w-3 mr-1" />
                      Popular
                    </div>
                  )}
                </div>

                {/* Service Details */}
                <div className="mb-4">
                  <h3 className="font-bold text-slate-900 mb-1.5 text-base sm:text-lg leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-slate-900">
                    ₦{service.price.toLocaleString()}
                  </span>
                </div>

                {/* Footer with Category and Button */}
                <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-100">
                  <span className={`px-2 sm:px-2.5 py-1 rounded-md text-xs font-medium border ${getCategoryColor(service.category)}`}>
                    {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
                  </span>
                  
                  <button
                    onClick={() => onToggleService(service)}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 active:scale-95 whitespace-nowrap ${
                      isSelected
                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-700 hover:to-teal-800 shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                    }`}
                  >
                    {isSelected ? 'Added ✓' : 'Add'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional: Show count of selected services */}
        {selectedServices.length > 0 && (
          <div className="mt-6 sm:mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-lg border border-teal-200">
              <span className="font-semibold text-sm">
                {selectedServices.length} service{selectedServices.length !== 1 ? 's' : ''} added
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddonServices;