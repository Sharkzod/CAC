import React from 'react';
import { Package } from '@/app/types';
import { Check, Star, Clock } from 'lucide-react';

interface PackageSelectionProps {
  packages: Package[];
  selectedPackage: Package | null;
  onSelectPackage: (pkg: Package) => void;
}

const PackageSelection: React.FC<PackageSelectionProps> = ({
  packages,
  selectedPackage,
  onSelectPackage
}) => {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
            Select Your Registration Type
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto px-4">
            Choose the package that best fits your business needs. Each includes essential CAC registration services.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id;
            
            return (
              <div
                key={pkg.id}
                className={`bg-white rounded-xl sm:rounded-2xl shadow-sm border-2 transition-all duration-300 hover:shadow-xl ${
                  isSelected
                    ? 'border-teal-600 ring-2 ring-teal-100 shadow-lg'
                    : 'border-slate-200 hover:border-teal-300'
                } ${pkg.recommended ? 'relative' : ''}`}
              >
                {pkg.recommended && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold flex items-center shadow-md">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-5 sm:p-6 lg:p-7">
                  {/* Package Header */}
                  <div className="mb-4 sm:mb-5">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{pkg.name}</h3>
                    <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{pkg.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="mb-5 sm:mb-6 pb-5 sm:pb-6 border-b border-slate-200">
                    <div className="flex items-baseline mb-2">
                      <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
                        ₦{pkg.basePrice.toLocaleString()}
                      </span>
                      <span className="text-slate-500 ml-2 text-sm">one-time</span>
                    </div>
                    {pkg.savings && (
                      <div className="inline-flex items-center gap-2 mt-2">
                        <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md text-xs sm:text-sm font-semibold">
                          Save ₦{pkg.savings.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="mb-5 sm:mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3 text-sm sm:text-base">What's Included:</h4>
                    <ul className="space-y-2 sm:space-y-2.5">
                      {pkg.features.map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <Check className="h-4 w-4 sm:h-5 sm:w-5 text-teal-600 mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Ideal For Tags */}
                  <div className="mb-5 sm:mb-6">
                    <h4 className="font-semibold text-slate-900 mb-2 text-sm sm:text-base">Ideal For:</h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {pkg.idealFor.map((type) => (
                        <span
                          key={type}
                          className="px-2 sm:px-3 py-1 bg-slate-100 text-slate-700 rounded-md text-xs sm:text-sm font-medium border border-slate-200"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Processing Time (if available) */}
                  {pkg.processingTime && (
                    <div className="mb-5 sm:mb-6 flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span>Processing: {pkg.processingTime}</span>
                    </div>
                  )}

                  {/* Select Button */}
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base active:scale-98 ${
                      isSelected
                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:from-teal-700 hover:to-teal-800 shadow-md hover:shadow-lg'
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300'
                    }`}
                  >
                    {isSelected ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-4 w-4" />
                        Selected
                      </span>
                    ) : (
                      'Select Package'
                    )}
                  </button>
                </div>

                {/* Subtle hover gradient overlay */}
                {!isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-50/0 to-emerald-50/0 hover:from-teal-50/30 hover:to-emerald-50/30 rounded-xl sm:rounded-2xl transition-all duration-300 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PackageSelection;