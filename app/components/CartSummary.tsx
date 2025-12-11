import React from 'react';
import { Package, Service, Bundle } from '@/app/types';
import { ShoppingCart, Tag, Shield } from 'lucide-react';

interface CartSummaryProps {
  selectedPackage: Package | null;
  selectedServices: Service[];
  selectedBundle: Bundle | null;
  onCheckout: () => void;
}

const CartSummary: React.FC<CartSummaryProps> = ({
  selectedPackage,
  selectedServices,
  selectedBundle,
  onCheckout
}) => {
  const calculateTotal = () => {
    let total = 0;

    if (selectedPackage) {
      total += selectedPackage.basePrice;
    }

    selectedServices.forEach(service => {
      total += service.price;
    });

    // Apply bundle discount if selected
    if (selectedBundle && selectedPackage) {
      const bundleDiscount = selectedBundle.discountPercentage / 100;
      total = total * (1 - bundleDiscount);
    }

    return total;
  };

  const calculateSavings = () => {
    if (!selectedBundle || !selectedPackage) return 0;

    let originalTotal = selectedPackage.basePrice;
    selectedServices.forEach(service => {
      originalTotal += service.price;
    });

    const discountedTotal = calculateTotal();
    return originalTotal - discountedTotal;
  };

  const total = calculateTotal();
  const savings = calculateSavings();

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 sticky top-24">
      <div className="p-6">
        <div className="flex items-center mb-6">
          <ShoppingCart className="h-6 w-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-bold text-gray-900">Order Summary</h3>
        </div>

        <div className="space-y-4 mb-6">
          {selectedPackage && (
            <div className="flex justify-between items-center pb-3 border-b">
              <div>
                <p className="font-medium text-gray-900">{selectedPackage.name}</p>
                <p className="text-sm text-gray-500">Base Package</p>
              </div>
              <p className="font-semibold text-gray-900">
                ₦{selectedPackage.basePrice.toLocaleString()}
              </p>
            </div>
          )}

          {selectedServices.map(service => (
            <div key={service.id} className="flex justify-between items-center pb-3 border-b">
              <div>
                <p className="font-medium text-gray-900">{service.name}</p>
                <p className="text-sm text-gray-500">Add-on Service</p>
              </div>
              <p className="font-semibold text-gray-900">
                ₦{service.price.toLocaleString()}
              </p>
            </div>
          ))}

          {selectedBundle && (
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center">
                  <Tag className="h-4 w-4 text-green-600 mr-2" />
                  <p className="font-semibold text-green-700">{selectedBundle.name}</p>
                </div>
                <p className="font-bold text-green-700">
                  -{selectedBundle.discountPercentage}%
                </p>
              </div>
              <p className="text-sm text-green-600">
                You save ₦{selectedBundle.totalSavings.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-3 mb-6">
          {savings > 0 && (
            <div className="flex justify-between">
              <p className="text-gray-600">Total Savings</p>
              <p className="font-semibold text-green-600">
                -₦{savings.toLocaleString()}
              </p>
            </div>
          )}

          <div className="flex justify-between text-lg font-bold pt-4 border-t">
            <p>Total Amount</p>
            <p className="text-blue-600">₦{total.toLocaleString()}</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Shield className="h-4 w-4 text-green-600 mr-1" />
              <span>Secure Payment</span>
            </div>
            <div className="h-4 w-px bg-gray-300"></div>
            <span>No Hidden Fees</span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          disabled={!selectedPackage}
          className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
            selectedPackage
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transform hover:-translate-y-0.5'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {selectedPackage ? 'Proceed to Checkout' : 'Select a Package First'}
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Includes all government fees and our service charges
        </p>
      </div>
    </div>
  );
};

export default CartSummary;