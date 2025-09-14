import { useState, useEffect } from 'react';

interface AIPhotoLabelerProps {
  imageUrl: string;
  onCategoriesDetected: (categories: string[]) => void;
}

// This component simulates AI-powered image categorization
// In a production environment, this would connect to a real AI service
export default function AIPhotoLabeler({ imageUrl, onCategoriesDetected }: AIPhotoLabelerProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [detectedCategories, setDetectedCategories] = useState<string[]>([]);
  
  // Predefined categories that our AI system can detect
  const allCategories = [
    'happy', 'empowering', 'love', 'nature', 'business', 
    'technology', 'food', 'travel', 'animals', 'abstract',
    'facts', 'laughs', 'inspiration', 'motivation', 'teamwork',
    'success', 'creativity', 'wellness', 'education', 'family'
  ];
  
  // Simulate AI analysis of the image
  useEffect(() => {
    if (!imageUrl) return;
    
    setIsAnalyzing(true);
    
    // In a real implementation, this would call an AI vision API
    // For demo purposes, we'll simulate the AI analysis with a timeout
    const analyzeTimer = setTimeout(() => {
      // Simulate AI detection based on image URL patterns
      // This is just for demonstration - a real system would use computer vision
      const simulateAIDetection = (url: string): string[] => {
        const detectedCategories: string[] = [];
        
        // Simple pattern matching to simulate AI detection
        if (url.includes('mountain') || url.includes('landscape') || url.includes('sunset')) {
          detectedCategories.push('nature');
        }
        
        if (url.includes('family') || url.includes('couple') || url.includes('together')) {
          detectedCategories.push('love');
          detectedCategories.push('family');
        }
        
        if (url.includes('happy') || url.includes('smile') || url.includes('laugh')) {
          detectedCategories.push('happy');
          detectedCategories.push('laughs');
        }
        
        if (url.includes('business') || url.includes('meeting') || url.includes('professional')) {
          detectedCategories.push('business');
        }
        
        if (url.includes('tech') || url.includes('computer') || url.includes('digital')) {
          detectedCategories.push('technology');
        }
        
        if (url.includes('food') || url.includes('pizza') || url.includes('delicious')) {
          detectedCategories.push('food');
        }
        
        if (url.includes('travel') || url.includes('landmark') || url.includes('tourism')) {
          detectedCategories.push('travel');
        }
        
        if (url.includes('animal') || url.includes('dog') || url.includes('cat')) {
          detectedCategories.push('animals');
        }
        
        if (url.includes('abstract') || url.includes('art') || url.includes('colorful')) {
          detectedCategories.push('abstract');
          detectedCategories.push('creativity');
        }
        
        if (url.includes('fact') || url.includes('historic') || url.includes('information')) {
          detectedCategories.push('facts');
          detectedCategories.push('education');
        }
        
        // If no categories were detected, assign some random ones
        if (detectedCategories.length === 0) {
          // Get 1-3 random categories
          const numCategories = Math.floor(Math.random() * 3) + 1;
          const shuffled = [...allCategories].sort(() => 0.5 - Math.random());
          return shuffled.slice(0, numCategories);
        }
        
        return detectedCategories;
      };
      
      const detected = simulateAIDetection(imageUrl);
      setDetectedCategories(detected);
      onCategoriesDetected(detected);
      setIsAnalyzing(false);
    }, 1500); // Simulate processing time
    
    return () => clearTimeout(analyzeTimer);
  }, [imageUrl, onCategoriesDetected]);
  
  return (
    <div className="ai-photo-labeler">
      {isAnalyzing && (
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <div className="w-4 h-4 border-2 border-[#8A4FFF] border-t-transparent rounded-full animate-spin"></div>
          <span>AI analyzing image...</span>
        </div>
      )}
      
      {!isAnalyzing && detectedCategories.length > 0 && (
        <div className="mt-2">
          <div className="flex flex-wrap gap-1">
            {detectedCategories.map((category) => (
              <span 
                key={category} 
                className="px-2 py-1 bg-[#E9E0FF] text-[#8A4FFF] rounded-md text-xs flex items-center"
              >
                <i className="fas fa-tag mr-1 text-xs"></i>
                {category}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
