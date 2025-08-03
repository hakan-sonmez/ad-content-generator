import React from 'react';
import { Building, MapPin, Briefcase } from 'lucide-react';

interface BusinessDetailsProps {
  businessName: string;
  businessAddress: string;
  businessSector: string;
  onBusinessNameChange: (value: string) => void;
  onBusinessAddressChange: (value: string) => void;
  onBusinessSectorChange: (value: string) => void;
}

export const BusinessDetails: React.FC<BusinessDetailsProps> = ({
  businessName,
  businessAddress,
  businessSector,
  onBusinessNameChange,
  onBusinessAddressChange,
  onBusinessSectorChange,
}) => {
  const sectors = [
    'Restaurant & Food Service',
    'Retail & Shopping',
    'Healthcare & Medical',
    'Beauty & Wellness',
    'Technology & Software',
    'Education & Training',
    'Real Estate',
    'Automotive',
    'Professional Services',
    'Entertainment & Events',
    'Fitness & Sports',
    'Home & Garden',
    'Financial Services',
    'Travel & Tourism',
    'Other'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Building className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-medium text-gray-800">Business Information</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Business Name *
          </label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => onBusinessNameChange(e.target.value)}
            placeholder="Enter your business name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            <MapPin className="w-4 h-4 inline mr-1" />
            Business Address *
          </label>
          <input
            type="text"
            value={businessAddress}
            onChange={(e) => onBusinessAddressChange(e.target.value)}
            placeholder="Enter your business address"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            <Briefcase className="w-4 h-4 inline mr-1" />
            Business Sector *
          </label>
          <select
            value={businessSector}
            onChange={(e) => onBusinessSectorChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            required
          >
            <option value="">Select your business sector</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};