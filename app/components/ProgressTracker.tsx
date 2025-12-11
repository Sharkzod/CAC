import React from 'react';
import { Check } from 'lucide-react';

interface ProgressTrackerProps {
  currentStep: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ currentStep }) => {
  const steps = [
    { number: 1, label: 'Select Package' },
    { number: 2, label: 'Add Services' },
    { number: 3, label: 'Checkout' }
  ];

  return (
    <div className="py-8">
      <div className="container-custom">
        <div className="flex items-center justify-between relative">
          {/* Progress Line */}
          <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 -z-10"></div>
          <div 
            className="absolute top-4 left-0 h-1 bg-blue-600 -z-10 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          ></div>

          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-col items-center relative">
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentStep >= step.number
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border-2 border-gray-300 text-gray-400'
                }`}
              >
                {currentStep > step.number ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span className="font-semibold">{step.number}</span>
                )}
              </div>
              <span className={`mt-2 text-sm font-medium ${
                currentStep >= step.number ? 'text-blue-600' : 'text-gray-500'
              }`}>
                {step.label}
              </span>
              <span className="mt-1 text-xs text-gray-400">
                Step {step.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;