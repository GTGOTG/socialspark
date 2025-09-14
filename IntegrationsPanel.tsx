import { useState, useEffect } from 'react';

interface IntegrationsPanelProps {
  showHelp: (content: string) => void;
}

interface IntegrationPlatform {
  id: string;
  name: string;
  logo: string;
  description: string;
  isConnected: boolean;
  category: 'design' | 'publishing' | 'collaboration' | 'productivity';
}

export default function IntegrationsPanel({ showHelp }: IntegrationsPanelProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'design' | 'publishing' | 'collaboration' | 'productivity'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<IntegrationPlatform | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  
  const platforms: IntegrationPlatform[] = [
    {
      id: 'canva',
      name: 'Canva',
      logo: 'https://static.canva.com/static/images/canva_logo_blue.png',
      description: 'Design platform for creating graphics, presentations, and other visual content.',
      isConnected: true,
      category: 'design'
    },
    {
      id: 'medium',
      name: 'Medium',
      logo: 'https://cdn-static-1.medium.com/_/fp/icons/Medium-Avatar-500x500.svg',
      description: 'Online publishing platform for articles and blogs.',
      isConnected: false,
      category: 'publishing'
    },
    {
      id: 'buffer',
      name: 'Buffer',
      logo: 'https://buffer.com/static/icons/favicon-32x32.png',
      description: 'Social media management platform for scheduling posts.',
      isConnected: true,
      category: 'publishing'
    },
    {
      id: 'wordpress',
      name: 'WordPress',
      logo: 'https://s.w.org/style/images/about/WordPress-logotype-standard.png',
      description: 'Content management system for websites and blogs.',
      isConnected: false,
      category: 'publishing'
    },
    {
      id: 'notion',
      name: 'Notion',
      logo: 'https://www.notion.so/front-static/favicon.ico',
      description: 'All-in-one workspace for notes, tasks, wikis, and databases.',
      isConnected: false,
      category: 'productivity'
    },
    {
      id: 'substack',
      name: 'Substack',
      logo: 'https://substack.com/img/substack.png',
      description: 'Platform for subscription newsletters and podcasts.',
      isConnected: false,
      category: 'publishing'
    },
    {
      id: 'descript',
      name: 'Descript',
      logo: 'https://assets-global.website-files.com/5d5143eb95957f96f872b9c5/5d5143eb95957f2cc072ba1d_descript-favicon.png',
      description: 'All-in-one audio/video editing, transcription, and collaboration.',
      isConnected: false,
      category: 'collaboration'
    },
    {
      id: 'caput',
      name: 'Caput',
      logo: 'https://via.placeholder.com/32',
      description: 'Content creation and collaboration platform.',
      isConnected: false,
      category: 'collaboration'
    },
    {
      id: 'adobe',
      name: 'Adobe Create',
      logo: 'https://www.adobe.com/content/dam/cc/icons/Adobe_Corporate_Horizontal_Red_HEX.svg',
      description: 'Creative tools for design, video, and photography.',
      isConnected: false,
      category: 'design'
    },
    {
      id: 'google',
      name: 'Google Workspace',
      logo: 'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg',
      description: 'Productivity and collaboration tools including Docs, Sheets, and Slides.',
      isConnected: true,
      category: 'productivity'
    }
  ];
  
  const [filteredPlatforms, setFilteredPlatforms] = useState(platforms);
  
  useEffect(() => {
    let filtered = [...platforms];
    
    // Filter by tab
    if (activeTab !== 'all') {
      filtered = filtered.filter(platform => platform.category === activeTab);
    }
    
    // Filter by search term
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      filtered = filtered.filter(platform => 
        platform.name.toLowerCase().includes(lowerSearchTerm) ||
        platform.description.toLowerCase().includes(lowerSearchTerm)
      );
    }
    
    setFilteredPlatforms(filtered);
  }, [activeTab, searchTerm]);
  
  const handleConnect = (platform: IntegrationPlatform) => {
    setSelectedPlatform(platform);
    setShowConnectModal(true);
  };
  
  const handleDisconnect = (platform: IntegrationPlatform) => {
    // In a real app, this would call an API to disconnect
    const updatedPlatforms = platforms.map(p => 
      p.id === platform.id ? { ...p, isConnected: false } : p
    );
    setFilteredPlatforms(updatedPlatforms.filter(p => 
      activeTab === 'all' || p.category === activeTab
    ));
  };
  
  const handleConnectConfirm = () => {
    if (!selectedPlatform) return;
    
    setIsConnecting(true);
    
    // Simulate connection process
    setTimeout(() => {
      const updatedPlatforms = platforms.map(p => 
        p.id === selectedPlatform.id ? { ...p, isConnected: true } : p
      );
      setFilteredPlatforms(updatedPlatforms.filter(p => 
        activeTab === 'all' || p.category === activeTab
      ));
      
      setIsConnecting(false);
      setShowConnectModal(false);
    }, 2000);
  };
  
  const handleShowHelp = () => {
    showHelp("Connect My Social Spark with your favorite content creation and collaboration platforms. These integrations allow you to seamlessly work across multiple tools and services.");
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center mr-3">
            <i className="fas fa-plug"></i>
          </div>
          <div>
            <h2 className="text-xl font-bold">Integrations & Connections</h2>
            <p className="text-sm text-gray-600">Connect with your favorite content creation platforms</p>
          </div>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-sm"></i>
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search integrations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex border-b border-gray-200">
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'all' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('all')}
            >
              All Integrations
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'design' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('design')}
            >
              Design
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'publishing' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('publishing')}
            >
              Publishing
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'collaboration' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('collaboration')}
            >
              Collaboration
            </button>
            <button
              className={`px-4 py-2 font-medium text-sm ${activeTab === 'productivity' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('productivity')}
            >
              Productivity
            </button>
          </div>
        </div>
        
        {filteredPlatforms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlatforms.map((platform) => (
              <div 
                key={platform.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-4 flex items-center justify-between border-b border-gray-100">
                  <div className="flex items-center">
                    <img 
                      src={platform.logo} 
                      alt={`${platform.name} logo`}
                      className="h-8 w-8 object-contain mr-3"
                    />
                    <div>
                      <h3 className="font-medium">{platform.name}</h3>
                      <span className="text-xs text-gray-500 capitalize">{platform.category}</span>
                    </div>
                  </div>
                  <div>
                    {platform.isConnected ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                        Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        <span className="w-2 h-2 bg-gray-500 rounded-full mr-1"></span>
                        Not Connected
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 mb-4">{platform.description}</p>
                  <div className="flex justify-end">
                    {platform.isConnected ? (
                      <button 
                        className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => handleDisconnect(platform)}
                      >
                        Disconnect
                      </button>
                    ) : (
                      <button 
                        className="px-3 py-1 bg-[#8A4FFF] text-white rounded-md text-sm hover:bg-[#7A3DE0]"
                        onClick={() => handleConnect(platform)}
                      >
                        Connect
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#E9E0FF] rounded-full flex items-center justify-center text-[#8A4FFF] mx-auto mb-4">
              <i className="fas fa-search text-2xl"></i>
            </div>
            <h3 className="text-xl font-semibold mb-2">No Integrations Found</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              We couldn't find any integrations matching your search criteria. Try adjusting your search terms or selecting a different category.
            </p>
          </div>
        )}
      </div>
      
      {/* Connect Modal */}
      {showConnectModal && selectedPlatform && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b border-gray-200">
              <div className="flex items-center">
                <img 
                  src={selectedPlatform.logo} 
                  alt={`${selectedPlatform.name} logo`}
                  className="h-6 w-6 object-contain mr-2"
                />
                <h3 className="text-lg font-semibold">Connect to {selectedPlatform.name}</h3>
              </div>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowConnectModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Connecting to {selectedPlatform.name} will allow My Social Spark to:
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Access your {selectedPlatform.name} account</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Import content from {selectedPlatform.name}</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Export content to {selectedPlatform.name}</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Publish directly to {selectedPlatform.name}</span>
                </li>
              </ul>
              
              <div className="bg-gray-50 p-4 rounded-md mb-6">
                <div className="text-sm text-gray-500 mb-2">
                  You'll be redirected to {selectedPlatform.name} to authorize access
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
                  onClick={() => setShowConnectModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] flex items-center"
                  onClick={handleConnectConfirm}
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
