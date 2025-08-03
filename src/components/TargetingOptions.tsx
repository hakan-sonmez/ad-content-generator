import React from 'react';
import { Users } from 'lucide-react';

interface TargetingOptionsProps {
  selectedDemographic: string;
  onDemographicChange: (value: string) => void;
}

export const TargetingOptions: React.FC<TargetingOptionsProps> = ({
  selectedDemographic,
  onDemographicChange,
}) => {
  const demographics = [
    { value: 'teens', label: 'Teenagers (13-19)', description: 'High school students, early social media adopters' },
    { value: 'young-adults', label: 'Young Adults (20-29)', description: 'College students, early career professionals' },
    { value: 'millennials', label: 'Millennials (30-39)', description: 'Established professionals, young families' },
    { value: 'gen-x', label: 'Gen X (40-54)', description: 'Mid-career professionals, established families' },
    { value: 'baby-boomers', label: 'Baby Boomers (55+)', description: 'Experienced professionals, retirees' },
    { value: 'families', label: 'Families with Children', description: 'Parents of all ages with dependent children' },
    { value: 'professionals', label: 'Business Professionals', description: 'Working professionals across industries' },
    { value: 'students', label: 'Students', description: 'High school and college students' },
    { value: 'seniors', label: 'Senior Citizens (65+)', description: 'Retirees and elderly demographics' },
    { value: 'general', label: 'General Audience', description: 'Broad appeal across all demographics' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Users className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-medium text-gray-800">Target Demographics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {demographics.map((demographic) => (
          <div
            key={demographic.value}
            className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
              selectedDemographic === demographic.value
                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
            onClick={() => onDemographicChange(demographic.value)}
          >
            <div className="flex items-start space-x-3">
              <input
                type="radio"
                name="demographic"
                value={demographic.value}
                checked={selectedDemographic === demographic.value}
                onChange={() => onDemographicChange(demographic.value)}
                className="mt-1 text-blue-600 focus:ring-blue-500"
              />
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">{demographic.label}</h4>
                <p className="text-sm text-gray-600 mt-1">{demographic.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};