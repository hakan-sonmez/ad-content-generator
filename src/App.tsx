import React, { useState } from 'react';
import { ProgressBar } from './components/ProgressBar';
import { LogoUpload } from './components/LogoUpload';
import { BusinessDetails } from './components/BusinessDetails';
import { BusinessDescription } from './components/BusinessDescription';
import { TargetingOptions } from './components/TargetingOptions';
import { ThemeSelector } from './components/ThemeSelector';
import { OutputWindow } from './components/OutputWindow';

function App() {
  // Progress tracking
  const [currentStep, setCurrentStep] = useState(1);
  const steps = ['Logo', 'Business', 'Description', 'Audience', 'Theme'];

  // Form data
  const [uploadedLogo, setUploadedLogo] = useState<File | null>(null);
  const [businessName, setBusinessName] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessSector, setBusinessSector] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [visualElements, setVisualElements] = useState('');
  const [selectedDemographic, setSelectedDemographic] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Calculate current step based on form completion
  React.useEffect(() => {
    let step = 1;
    if (uploadedLogo) step = 2;
    if (businessName && businessAddress && businessSector) step = 3;
    if (businessDescription) step = 4;
    if (selectedDemographic) step = 5;
    if (selectedTheme) step = 6;
    setCurrentStep(step);
  }, [uploadedLogo, businessName, businessAddress, businessSector, businessDescription, selectedDemographic, selectedTheme]);

  const handleLogoUpload = (file: File) => {
    setUploadedLogo(file);
  };

  const createImageWithLogo = (canvas: HTMLCanvasElement, logoFile: File | null): Promise<string> => {
    return new Promise((resolve) => {
      if (!logoFile) {
        resolve(canvas.toDataURL('image/png'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Calculate logo size and position (top right corner)
          const logoSize = Math.min(canvas.width * 0.15, 120);
          const logoX = canvas.width - logoSize - 20;
          const logoY = 20;
          
          // Create a white background circle for the logo
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(logoX + logoSize/2, logoY + logoSize/2, logoSize/2 + 10, 0, 2 * Math.PI);
          ctx.fill();
          
          // Draw the logo
          ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
        }
        resolve(canvas.toDataURL('image/png'));
      };
      
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(logoFile);
    });
  };
  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedImages([]);
    setSelectedImageIndex(0);
    
    // Generate 3 different images
    setTimeout(() => {
      const generateImage = async (variant: number): Promise<string> => {
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');
        
        if (ctx) {
          // Create different gradient backgrounds based on theme and variant
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          
          const themeVariants = {
            humorous: [
              ['#FEF3C7', '#F59E0B'],
              ['#FEE2E2', '#EF4444'],
              ['#ECFDF5', '#10B981']
            ],
            modern: [
              ['#DBEAFE', '#3B82F6'],
              ['#F3E8FF', '#8B5CF6'],
              ['#E0F2FE', '#0891B2']
            ],
            traditional: [
              ['#FED7AA', '#EA580C'],
              ['#FEF3C7', '#D97706'],
              ['#FECACA', '#DC2626']
            ],
            artistic: [
              ['#E9D5FF', '#8B5CF6'],
              ['#FCE7F3', '#EC4899'],
              ['#DBEAFE', '#6366F1']
            ]
          };
          
          const colors = themeVariants[selectedTheme as keyof typeof themeVariants] || themeVariants.modern;
          const [color1, color2] = colors[variant % colors.length];
          
          gradient.addColorStop(0, color1);
          gradient.addColorStop(1, color2);
          
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Add decorative elements based on visual elements input
          if (visualElements) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
            for (let i = 0; i < 5; i++) {
              ctx.beginPath();
              ctx.arc(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                Math.random() * 100 + 20,
                0,
                2 * Math.PI
              );
              ctx.fill();
            }
          }
          
          // Add business name with different positioning per variant
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 72px Arial';
          ctx.textAlign = 'center';
          
          const yPositions = [canvas.height / 2 - 150, canvas.height / 2 - 100, canvas.height / 2 - 200];
          ctx.fillText(businessName || 'Your Business', canvas.width / 2, yPositions[variant]);
          
          // Add business description (truncated)
          if (businessDescription) {
            ctx.font = '32px Arial';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            const maxLength = 60;
            const truncatedDesc = businessDescription.length > maxLength 
              ? businessDescription.substring(0, maxLength) + '...'
              : businessDescription;
            ctx.fillText(truncatedDesc, canvas.width / 2, yPositions[variant] + 80);
          }
          
          // Add address
          ctx.font = '36px Arial';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fillText(businessAddress || 'Your Address', canvas.width / 2, yPositions[variant] + 150);
          
          // Add sector
          ctx.font = '24px Arial';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.fillText(businessSector || 'Your Sector', canvas.width / 2, yPositions[variant] + 200);
        }
        
        return createImageWithLogo(canvas, uploadedLogo);
      };
      
      Promise.all([
        generateImage(0),
        generateImage(1),
        generateImage(2)
      ]).then((images) => {
        setGeneratedImages(images);
        setIsGenerating(false);
      });
    }, 4000);
  };

  const handleImageSelect = (index: number) => {
    setSelectedImageIndex(index);
  };

  const isFormComplete = uploadedLogo && businessName && businessAddress && businessSector && businessDescription && selectedDemographic && selectedTheme;
      


  return (
    <div className="min-h-screen bg-gray-50">
      <ProgressBar 
        currentStep={currentStep} 
        totalSteps={5}
        steps={steps}
      />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <LogoUpload 
                onLogoUpload={handleLogoUpload} 
                uploadedLogo={uploadedLogo}
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <BusinessDetails
                businessName={businessName}
                businessAddress={businessAddress}
                businessSector={businessSector}
                onBusinessNameChange={setBusinessName}
                onBusinessAddressChange={setBusinessAddress}
                onBusinessSectorChange={setBusinessSector}
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <BusinessDescription
                businessDescription={businessDescription}
                visualElements={visualElements}
                onBusinessDescriptionChange={setBusinessDescription}
                onVisualElementsChange={setVisualElements}
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <TargetingOptions
                selectedDemographic={selectedDemographic}
                onDemographicChange={setSelectedDemographic}
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <ThemeSelector
                selectedTheme={selectedTheme}
                onThemeChange={setSelectedTheme}
              />
            </div>
          </div>
          
          {/* Right Column - Output */}
          <div className="lg:sticky lg:top-8">
            <OutputWindow
              isGenerating={isGenerating}
              onGenerate={handleGenerate}
              generatedImages={generatedImages}
              selectedImageIndex={selectedImageIndex}
              onImageSelect={handleImageSelect}
            />
            
            {!isFormComplete && (
              <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-800">
                  <strong>Complete all fields above</strong> to generate your Instagram advertisement.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;