import React from 'react';
import { Customer } from '@/app/types';
import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  customers: Customer[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ customers }) => {
  return (
    <div className="py-12 bg-gradient-to-b from-white to-blue-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Trusted by 5,000+ Businesses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See what our clients say about their CAC registration experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {customers.map((customer) => (
            <div
              key={customer.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="mb-6">
                <Quote className="h-8 w-8 text-blue-200" />
              </div>

              <p className="text-gray-700 mb-6 italic">"{customer.testimonial}"</p>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-900">{customer.name}</h4>
                  <p className="text-sm text-gray-600">{customer.role}</p>
                  <p className="text-xs text-gray-500">{customer.company}</p>
                </div>

                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < customer.rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">5,000+</div>
              <div className="text-sm text-gray-600">Clients Served</div>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">98%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">24-72</div>
              <div className="text-sm text-gray-600">Hours Processing</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;