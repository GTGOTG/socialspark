import { useState } from 'react';

interface CanvaIntegrationProps {
  showHelp: (content: string) => void;
}

export default function CanvaIntegration({ showHelp }: CanvaIntegrationProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [recentDesigns] = useState([
    { id: 1, name: 'Social Media Post', thumbnail: 'post-thumbnail.jpg', date: '2 days ago' },
    { id: 2, name: 'Instagram Story', thumbnail: 'story-thumbnail.jpg', date: '1 week ago' },
    { id: 3, name: 'Facebook Cover', thumbnail: 'cover-thumbnail.jpg', date: '2 weeks ago' }
  ]);

  const handleConnect = () => {
    setShowAuthModal(true);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
  };

  const handleAuthConfirm = () => {
    setIsConnecting(true);
    
    // Simulate connection delay
    setTimeout(() => {
      setIsConnected(true);
      setIsConnecting(false);
      setShowAuthModal(false);
    }, 2000);
  };

  const handleShowHelp = () => {
    showHelp("Connect your Canva account to import designs directly into My Social Spark or export content to Canva for further editing. This integration allows seamless workflow between platforms.");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center">
          <img 
            src="https://static.canva.com/static/images/canva_logo_blue.png" 
            alt="Canva Logo" 
            className="h-8 mr-3"
          />
          <div>
            <h2 className="text-xl font-bold">Canva Integration</h2>
            <p className="text-sm text-gray-600">Connect with Canva to import and export designs</p>
          </div>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-sm"></i>
          </button>
        </div>
        
        {isConnected ? (
          <button 
            className="btn btn-secondary py-2 px-4 flex items-center"
            onClick={handleDisconnect}
          >
            <i className="fas fa-unlink mr-2"></i> Disconnect
          </button>
        ) : (
          <button 
            className="btn btn-primary py-2 px-4 flex items-center"
            onClick={handleConnect}
          >
            <i className="fas fa-link mr-2"></i> Connect to Canva
          </button>
        )}
      </div>
      
      {isConnected ? (
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Recent Canva Designs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentDesigns.map((design) => (
                <div key={design.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-40 bg-gray-100 flex items-center justify-center">
                    <i className="fas fa-file-image text-3xl text-gray-300"></i>
                  </div>
                  <div className="p-3">
                    <h4 className="font-medium">{design.name}</h4>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">{design.date}</span>
                      <button className="text-[#8A4FFF] text-sm hover:underline">
                        Import
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="border border-dashed border-gray-300 rounded-lg flex items-center justify-center h-40 cursor-pointer hover:bg-gray-50">
                <div className="text-center p-4">
                  <div className="w-12 h-12 rounded-full bg-[#E9E0FF] flex items-center justify-center mx-auto mb-2">
                    <i className="fas fa-plus text-[#8A4FFF]"></i>
                  </div>
                  <p className="text-sm text-gray-600">Browse Canva Designs</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Export to Canva</h3>
            <div className="bg-[#E9E0FF] rounded-lg p-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center mr-4">
                  <i className="fas fa-file-export"></i>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Send My Social Spark content to Canva</h4>
                  <p className="text-sm text-gray-700">
                    Export your content directly to Canva for additional editing and design options.
                  </p>
                </div>
                <button className="ml-auto btn btn-primary py-2 px-4">
                  Export to Canva
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Canva Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-100 flex items-center justify-center">
                  <i className="fas fa-image text-3xl text-gray-300"></i>
                </div>
                <div className="p-3">
                  <h4 className="font-medium">Social Media Post</h4>
                  <button className="text-[#8A4FFF] text-sm hover:underline mt-2">
                    Use Template
                  </button>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-100 flex items-center justify-center">
                  <i className="fas fa-image text-3xl text-gray-300"></i>
                </div>
                <div className="p-3">
                  <h4 className="font-medium">Instagram Story</h4>
                  <button className="text-[#8A4FFF] text-sm hover:underline mt-2">
                    Use Template
                  </button>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-100 flex items-center justify-center">
                  <i className="fas fa-image text-3xl text-gray-300"></i>
                </div>
                <div className="p-3">
                  <h4 className="font-medium">Facebook Cover</h4>
                  <button className="text-[#8A4FFF] text-sm hover:underline mt-2">
                    Use Template
                  </button>
                </div>
              </div>
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 bg-gray-100 flex items-center justify-center">
                  <i className="fas fa-image text-3xl text-gray-300"></i>
                </div>
                <div className="p-3">
                  <h4 className="font-medium">YouTube Thumbnail</h4>
                  <button className="text-[#8A4FFF] text-sm hover:underline mt-2">
                    Use Template
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-[#E9E0FF] rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-link text-[#8A4FFF] text-2xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">Connect to Canva</h3>
            <p className="text-gray-600 mb-6">
              Link your Canva account to import designs directly into My Social Spark or export content to Canva for further editing.
            </p>
            <div className="flex justify-center">
              <button 
                className="btn btn-primary py-2 px-6"
                onClick={handleConnect}
              >
                Connect Now
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Canva Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="p-4 flex items-center border-b border-gray-200">
              <img 
                src="https://static.canva.com/static/images/canva_logo_blue.png" 
                alt="Canva Logo" 
                className="h-6 mr-3"
              />
              <h3 className="text-lg font-semibold">Connect to Canva</h3>
              <button 
                className="ml-auto text-gray-500 hover:text-gray-700"
                onClick={() => setShowAuthModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Connecting to Canva will allow My Social Spark to:
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Access your Canva designs</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Import designs into My Social Spark</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Export content to Canva for editing</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Use Canva templates in My Social Spark</span>
                </li>
              </ul>
              
              <div className="bg-gray-50 p-4 rounded-md mb-6">
                <div className="text-sm text-gray-500 mb-2">
                  You'll be redirected to Canva to authorize access
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gray-200 mr-2"></div>
                  <div className="text-sm">
                    <div>Sign in as:</div>
                    <div className="font-medium">admin@mysocialspark.com</div>
                  </div>
                  <button className="ml-auto text-[#8A4FFF] text-sm hover:underline">
                    Change
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  onClick={() => setShowAuthModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] flex items-center"
                  onClick={handleAuthConfirm}
                  disabled={isConnecting}
                >
                  {isConnecting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Connecting...
                    </>
                  ) : (
                    <>Connect</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
