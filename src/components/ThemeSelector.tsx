import React from 'react';
import { Palette, Smile, Zap, Home, Paintbrush } from 'lucide-react';

interface ThemeSelectorProps {
  selectedTheme: string;
  onThemeChange: (value: string) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  selectedTheme,
  onThemeChange,
}) => {
  const themes = [
    {
      value: 'humorous',
      label: 'Humorous',
      description: 'Fun, playful, and entertaining content',
      icon: Smile,
      color: 'bg-yellow-100 border-yellow-300 text-yellow-700',
      selectedColor: 'border-yellow-500 bg-yellow-50 ring-yellow-200'
    },
    {
      value: 'modern',
      label: 'Modern / High-Tech',
      description: 'Sleek, contemporary, and technology-focused',
      icon: Zap,
      color: 'bg-blue-100 border-blue-300 text-blue-700',
      selectedColor: 'border-blue-500 bg-blue-50 ring-blue-200'
    },
    {
      value: 'traditional',
      label: 'Traditional / Cozy',
      description: 'Warm, comfortable, and familiar appeal',
      icon: Home,
      color: 'bg-orange-100 border-orange-300 text-orange-700',
      selectedColor: 'border-orange-500 bg-orange-50 ring-orange-200'
    },
    {
      value: 'artistic',
      label: 'Artistic',
      description: 'Creative, unique, and visually striking',
      icon: Paintbrush,
      color: 'bg-purple-100 border-purple-300 text-purple-700',
      selectedColor: 'border-purple-500 bg-purple-50 ring-purple-200'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Palette className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-medium text-gray-800">Advertisement Theme</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {themes.map((theme) => {
          const IconComponent = theme.icon;
          return (
            <div
              key={theme.value}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                selectedTheme === theme.value
                  ? `${theme.selectedColor} ring-2`
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => onThemeChange(theme.value)}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${theme.color}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="theme"
                      value={theme.value}
                      checked={selectedTheme === theme.value}
                      onChange={() => onThemeChange(theme.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <h4 className="font-semibold text-gray-800">{theme.label}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{theme.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};