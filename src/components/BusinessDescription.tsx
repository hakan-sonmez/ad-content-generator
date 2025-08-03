import React from 'react';
import { FileText, Eye } from 'lucide-react';

interface BusinessDescriptionProps {
  businessDescription: string;
  visualElements: string;
  onBusinessDescriptionChange: (value: string) => void;
  onVisualElementsChange: (value: string) => void;
}

export const BusinessDescription: React.FC<BusinessDescriptionProps> = ({
  businessDescription,
  visualElements,
  onBusinessDescriptionChange,
  onVisualElementsChange,
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <FileText className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-medium text-gray-800">Business Description</h3>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Business Description *
          </label>
          <textarea
            value={businessDescription}
            onChange={(e) => onBusinessDescriptionChange(e.target.value)}
            placeholder="Describe your business, what you offer, your unique selling points, and what makes you special..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
            required
          />
          <p className="text-xs text-gray-500">
            This will help generate more relevant and targeted advertising content.
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            <Eye className="w-4 h-4 inline mr-1" />
            Visual Elements & Objects
          </label>
          <textarea
            value={visualElements}
            onChange={(e) => onVisualElementsChange(e.target.value)}
            placeholder="Describe objects, colors, or visual elements you'd like to see in your ad (e.g., 'coffee cups, warm lighting, wooden tables' or 'modern laptops, clean workspace, blue accents')..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
          />
          <p className="text-xs text-gray-500">
            Optional: Specify visual elements to include in your advertisement images.
          </p>
        </div>
      </div>
    </div>
  );
};