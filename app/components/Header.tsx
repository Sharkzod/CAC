import React from 'react';
import { Building2, Phone, Shield } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Building2 className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">CAC Registration Pro</h1>
              <p className="text-sm text-gray-600">Corporate Affairs Commission Package Builder</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-700">98% Success Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <Phone className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Need Help?</p>
                <p className="text-sm font-semibold text-gray-900">+234 800 123 4567</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;