import React from 'react';
import { Download, RefreshCw, Image as ImageIcon, Check } from 'lucide-react';

interface OutputWindowProps {
  isGenerating: boolean;
  onGenerate: () => void;
  generatedImages: string[];
  selectedImageIndex: number;
  onImageSelect: (index: number) => void;
}

export const OutputWindow: React.FC<OutputWindowProps> = ({
  isGenerating,
  onGenerate,
  generatedImages,
  selectedImageIndex,
  onImageSelect,
}) => {
  const handleDownload = () => {
    if (generatedImages[selectedImageIndex]) {
      const link = document.createElement('a');
      link.href = generatedImages[selectedImageIndex];
      link.download = `instagram-ad-${selectedImageIndex + 1}.png`;
      link.click();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <ImageIcon className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-medium text-gray-800">Generated Advertisement</h3>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={onGenerate}
            disabled={isGenerating}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
              isGenerating
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            <span>{isGenerating ? 'Generating...' : 'Generate Ad'}</span>
          </button>
          
          {generatedImages.length > 0 && (
            <button
              onClick={handleDownload}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {isGenerating ? (
          <div className="border-2 border-dashed border-gray-200 rounded-lg min-h-96 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Creating your Instagram advertisements...</p>
              <p className="text-sm text-gray-500 mt-2">Generating 3 unique designs for you to choose from</p>
            </div>
          </div>
        ) : generatedImages.length > 0 ? (
          <div className="space-y-4">
            <div className="text-center">
              <img 
                src={generatedImages[selectedImageIndex]} 
                alt={`Generated advertisement ${selectedImageIndex + 1}`}
                className="max-w-full max-h-80 object-contain rounded-lg shadow-md mx-auto"
              />
              <p className="text-sm text-gray-600 mt-4">
                Selected design {selectedImageIndex + 1} of {generatedImages.length}. Click download to save it.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {generatedImages.map((image, index) => (
                <div
                  key={index}
                  className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                    selectedImageIndex === index
                      ? 'border-blue-500 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => onImageSelect(index)}
                >
                  <img
                    src={image}
                    alt={`Advertisement option ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                  {selectedImageIndex === index && (
                    <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                  <div className="absolute bottom-1 left-1 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                    Option {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-200 rounded-lg min-h-96 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg mb-2">No advertisements generated yet</p>
              <p className="text-sm text-gray-500">
                Fill out the form above and click "Generate Ad" to create 3 Instagram advertisement options
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};