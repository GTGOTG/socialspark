import { useState } from 'react';

interface HelpPanelProps {
  content: string;
  onClose: () => void;
}

export default function HelpPanel({ content, onClose }: HelpPanelProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleGotIt = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-md">
        <div className="flex items-center bg-[#FFD166] text-white p-4">
          <i className="fas fa-lightbulb text-xl mr-2"></i>
          <h4 className="text-lg font-medium flex-1">Helpful Tip</h4>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="p-6">
          <p className="text-[#2D3E50]">{content}</p>
        </div>
        
        <div className="flex justify-between items-center p-4 border-t border-gray-200">
          <label className="flex items-center text-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 h-4 w-4 text-[#8A4FFF]"
              checked={dontShowAgain}
              onChange={() => setDontShowAgain(!dontShowAgain)}
            />
            Don't show again
          </label>
          
          <button 
            onClick={handleGotIt}
            className="btn btn-secondary"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
}
