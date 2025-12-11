import React from 'react';
import { Bundle } from '@/app/types';
import { BadgePercent, Check, Package } from 'lucide-react';

interface BundleSelectionProps {
  bundles: Bundle[];
  selectedBundle: Bundle | null;
  onSelectBundle: (bundle: Bundle) => void;
}

const BundleSelection: React.FC<BundleSelectionProps> = ({
  bundles,
  selectedBundle,
  onSelectBundle
}) => {
  return (
    <div className="py-8 sm:py-12">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 mb-3 sm:mb-4">
            Save More with Bundles
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
            Pre-configured packages with significant savings. Perfect combinations for different business needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {bundles.map((bundle) => {
            const isSelected = selectedBundle?.id === bundle.id;
            
            return (
              <div
                key={bundle.id}
                className={`bg-white rounded-xl sm:rounded-2xl border-2 transition-all duration-300 hover:shadow-xl ${
                  isSelected
                    ? 'border-emerald-600 ring-2 ring-emerald-100 shadow-lg'
                    : 'border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="p-5 sm:p-6 lg:p-7">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1.5">
                        {bundle.name}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {bundle.description}
                      </p>
                    </div>
                    <div className={`ml-3 p-2 sm:p-2.5 rounded-lg flex-shrink-0 ${
                      isSelected ? 'bg-emerald-100' : 'bg-emerald-50'
                    }`}>
                      <Package className={`h-5 w-5 sm:h-6 sm:w-6 ${
                        isSelected ? 'text-emerald-700' : 'text-emerald-600'
                      }`} />
                    </div>
                  </div>

                  {/* Discount Highlight */}
                  <div className={`mb-5 sm:mb-6 p-4 sm:p-5 rounded-xl transition-colors ${
                    isSelected 
                      ? 'bg-gradient-to-br from-emerald-100 to-teal-100' 
                      : 'bg-gradient-to-br from-emerald-50 to-teal-50'
                  }`}>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <BadgePercent className={`h-5 w-5 ${
                        isSelected ? 'text-emerald-700' : 'text-emerald-600'
                      }`} />
                      <span className={`text-2xl sm:text-3xl font-bold ${
                        isSelected ? 'text-emerald-800' : 'text-emerald-700'
                      }`}>
                        {bundle.discountPercentage}%
                      </span>
                      <span className={`text-base sm:text-lg font-semibold ${
                        isSelected ? 'text-emerald-700' : 'text-emerald-600'
                      }`}>
                        OFF
                      </span>
                    </div>
                    <p className={`text-center font-semibold text-sm sm:text-base ${
                      isSelected ? 'text-emerald-800' : 'text-emerald-700'
                    }`}>
                      Save ₦{bundle.totalSavings.toLocaleString()}
                    </p>
                  </div>

                  {/* Bundle Contents */}
                  <div className="mb-5 sm:mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3 text-sm sm:text-base">
                      Bundle Includes:
                    </h4>
                    <div className="space-y-2 sm:space-y-2.5">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mr-2.5">
                          <Check className="h-3 w-3 text-emerald-700" />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-700 font-medium">
                          1 Registration Package
                        </span>
                      </div>
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mr-2.5">
                          <Check className="h-3 w-3 text-emerald-700" />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-700 font-medium">
                          {bundle.addonIds.length} Add-on Service{bundle.addonIds.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                      {bundle.features && bundle.features.length > 0 && (
                        <>
                          {bundle.features.slice(0, 2).map((feature, idx) => (
                            <div key={idx} className="flex items-center">
                              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mr-2.5">
                                <Check className="h-3 w-3 text-emerald-700" />
                              </div>
                              <span className="text-xs sm:text-sm text-slate-700">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Value Proposition */}
                  <div className="mb-5 p-3 sm:p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-600">Bundle Value:</span>
                      <span className="font-semibold text-slate-900">
                        ₦{(bundle.totalPrice + bundle.totalSavings).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs sm:text-sm mt-1.5">
  <span className="text-slate-600">Your Price:</span>
  <span className="font-bold text-emerald-700 text-base sm:text-lg">
    ₦{bundle.totalPrice ? bundle.totalPrice.toLocaleString() : '0'}
  </span>
</div>
                  </div>

                  {/* Select Button */}
                  <button
                    onClick={() => onSelectBundle(bundle)}
                    className={`w-full py-2.5 sm:py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base active:scale-98 ${
                      isSelected
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg'
                        : 'bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 hover:from-emerald-100 hover:to-teal-100 border border-emerald-200'
                    }`}
                  >
                    {isSelected ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-4 w-4" />
                        Bundle Selected
                      </span>
                    ) : (
                      'Select This Bundle'
                    )}
                  </button>
                </div>

                {/* Subtle hover effect */}
                {!isSelected && (
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/0 to-teal-50/0 hover:from-emerald-50/30 hover:to-teal-50/30 rounded-xl sm:rounded-2xl transition-all duration-300 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        {/* Optional: Bundle recommendation */}
        <div className="mt-8 sm:mt-10 text-center">
          <div className="inline-block bg-slate-100 border border-slate-200 rounded-lg px-4 sm:px-6 py-3 sm:py-4">
            <p className="text-xs sm:text-sm text-slate-700">
              💡 <span className="font-semibold">Pro Tip:</span> Bundles offer the best value and save you time on individual selections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundleSelection;