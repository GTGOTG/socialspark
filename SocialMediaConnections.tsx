import { useState } from 'react';

interface SocialMediaConnectionsProps {
  showHelp: (content: string) => void;
}

export default function SocialMediaConnections({ showHelp }: SocialMediaConnectionsProps) {
  // Use the showHelp prop to provide guidance on connecting social accounts
  const showSocialMediaHelp = () => {
    showHelp("Connect your social media accounts to manage all your content in one place. Click the Connect button to authorize access to each platform.");
  };

  const [platforms, setPlatforms] = useState([
    // Meta Platforms
    { 
      id: 'facebook', 
      name: 'Facebook', 
      icon: 'fab fa-facebook-f', 
      color: '#1877F2', 
      connected: true,
      accounts: [
        { username: 'Your Brand Page', type: 'Page', followers: '8.7K', status: 'active' },
        { username: 'Fashion Community Group', type: 'Group', followers: '3.2K', status: 'active' }
      ],
      company: 'Meta'
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: 'fab fa-instagram', 
      color: '#E1306C', 
      connected: true,
      accounts: [
        { username: 'yourbrand', type: 'Business', followers: '12.4K', status: 'active' },
        { username: 'yourbrand.studio', type: 'Creator', followers: '5.8K', status: 'active' }
      ],
      company: 'Meta'
    },
    { 
      id: 'whatsapp', 
      name: 'WhatsApp', 
      icon: 'fab fa-whatsapp', 
      color: '#25D366', 
      connected: false,
      accounts: [],
      company: 'Meta'
    },
    { 
      id: 'messenger', 
      name: 'Messenger', 
      icon: 'fab fa-facebook-messenger', 
      color: '#00B2FF', 
      connected: false,
      accounts: [],
      company: 'Meta'
    },
    { 
      id: 'threads', 
      name: 'Threads', 
      icon: 'fas fa-at', 
      color: '#000000', 
      connected: false,
      accounts: [],
      company: 'Meta'
    },
    
    // Google Platforms
    { 
      id: 'youtube', 
      name: 'YouTube', 
      icon: 'fab fa-youtube', 
      color: '#FF0000', 
      connected: true,
      accounts: [
        { username: 'Your Brand Channel', type: 'Channel', followers: '5.3K', status: 'active' }
      ],
      company: 'Google'
    },
    
    // ByteDance Platforms
    { 
      id: 'tiktok', 
      name: 'TikTok', 
      icon: 'fab fa-tiktok', 
      color: '#000000', 
      connected: false,
      accounts: [],
      company: 'ByteDance'
    },
    { 
      id: 'douyin', 
      name: 'Douyin', 
      icon: 'fab fa-tiktok', 
      color: '#000000', 
      connected: false,
      accounts: [],
      company: 'ByteDance'
    },
    
    // Tencent Platforms
    { 
      id: 'wechat', 
      name: 'WeChat', 
      icon: 'fab fa-weixin', 
      color: '#07C160', 
      connected: false,
      accounts: [],
      company: 'Tencent'
    },
    { 
      id: 'qq', 
      name: 'QQ', 
      icon: 'fab fa-qq', 
      color: '#12B7F5', 
      connected: false,
      accounts: [],
      company: 'Tencent'
    },
    { 
      id: 'qzone', 
      name: 'Qzone', 
      icon: 'fas fa-user-circle', 
      color: '#FFCE00', 
      connected: false,
      accounts: [],
      company: 'Tencent'
    },
    
    // Other Major Platforms
    { 
      id: 'twitter', 
      name: 'X (Twitter)', 
      icon: 'fab fa-twitter', 
      color: '#1DA1F2', 
      connected: true,
      accounts: [
        { username: 'YourBrand', type: 'Business', followers: '7.2K', status: 'active' }
      ],
      company: 'X Corp'
    },
    { 
      id: 'linkedin', 
      name: 'LinkedIn', 
      icon: 'fab fa-linkedin-in', 
      color: '#0A66C2', 
      connected: true,
      accounts: [
        { username: 'Your Brand Company Page', type: 'Company', followers: '3.8K', status: 'active' },
        { username: 'Your Brand Showcase Page', type: 'Showcase', followers: '1.2K', status: 'active' }
      ],
      company: 'Microsoft'
    },
    { 
      id: 'telegram', 
      name: 'Telegram', 
      icon: 'fab fa-telegram-plane', 
      color: '#0088CC', 
      connected: false,
      accounts: [],
      company: 'Telegram FZ LLC'
    },
    { 
      id: 'snapchat', 
      name: 'Snapchat', 
      icon: 'fab fa-snapchat-ghost', 
      color: '#FFFC00', 
      connected: false,
      accounts: [],
      company: 'Snap Inc.'
    },
    { 
      id: 'pinterest', 
      name: 'Pinterest', 
      icon: 'fab fa-pinterest-p', 
      color: '#E60023', 
      connected: false,
      accounts: [],
      company: 'Pinterest Inc.'
    },
    { 
      id: 'reddit', 
      name: 'Reddit', 
      icon: 'fab fa-reddit-alien', 
      color: '#FF4500', 
      connected: false,
      accounts: [],
      company: 'Reddit Inc.'
    },
    { 
      id: 'viber', 
      name: 'Viber', 
      icon: 'fab fa-viber', 
      color: '#7360F2', 
      connected: false,
      accounts: [],
      company: 'Rakuten'
    },
    { 
      id: 'spotify', 
      name: 'Spotify', 
      icon: 'fab fa-spotify', 
      color: '#1DB954', 
      connected: false,
      accounts: [],
      company: 'Spotify AB'
    },
    { 
      id: 'teams', 
      name: 'Teams', 
      icon: 'fas fa-users', 
      color: '#6264A7', 
      connected: false,
      accounts: [],
      company: 'Microsoft'
    },
    { 
      id: 'twitch', 
      name: 'Twitch', 
      icon: 'fab fa-twitch', 
      color: '#9146FF', 
      connected: false,
      accounts: [],
      company: 'Amazon'
    },
    { 
      id: 'discord', 
      name: 'Discord', 
      icon: 'fab fa-discord', 
      color: '#5865F2', 
      connected: false,
      accounts: [],
      company: 'Discord Inc.'
    },
    
    // Chinese Platforms
    { 
      id: 'weibo', 
      name: 'Weibo', 
      icon: 'fab fa-weibo', 
      color: '#E6162D', 
      connected: false,
      accounts: [],
      company: 'Sina Corp'
    },
    { 
      id: 'kuaishou', 
      name: 'Kuaishou', 
      icon: 'fas fa-video', 
      color: '#FF7E00', 
      connected: false,
      accounts: [],
      company: 'Kuaishou'
    },
    { 
      id: 'baidu', 
      name: 'Baidu', 
      icon: 'fas fa-paw', 
      color: '#2932E1', 
      connected: false,
      accounts: [],
      company: 'Baidu Inc.'
    },
    { 
      id: 'bilibili', 
      name: 'Bilibili', 
      icon: 'fas fa-play-circle', 
      color: '#00A1D6', 
      connected: false,
      accounts: [],
      company: 'Bilibili Inc.'
    },
    { 
      id: 'xiaohongshu', 
      name: 'Xiaohongshu (RedNote)', 
      icon: 'fas fa-book-open', 
      color: '#FE2C55', 
      connected: false,
      accounts: [],
      company: 'Xiaohongshu'
    },
    
    // Other Platforms
    { 
      id: 'quora', 
      name: 'Quora', 
      icon: 'fab fa-quora', 
      color: '#B92B27', 
      connected: false,
      accounts: [],
      company: 'Quora Inc.'
    },
    { 
      id: 'vimeo', 
      name: 'Vimeo', 
      icon: 'fab fa-vimeo-v', 
      color: '#1AB7EA', 
      connected: false,
      accounts: [],
      company: 'Vimeo'
    },
    { 
      id: 'sharechat', 
      name: 'ShareChat', 
      icon: 'fas fa-share-alt', 
      color: '#FF3B30', 
      connected: false,
      accounts: [],
      company: 'Mohalla Tech'
    },
    { 
      id: 'line', 
      name: 'Line', 
      icon: 'fab fa-line', 
      color: '#00C300', 
      connected: false,
      accounts: [],
      company: 'Naver'
    },
    { 
      id: 'tumblr', 
      name: 'Tumblr', 
      icon: 'fab fa-tumblr', 
      color: '#36465D', 
      connected: false,
      accounts: [],
      company: 'Automattic'
    },
    { 
      id: 'vk', 
      name: 'VK (Vkontakte)', 
      icon: 'fab fa-vk', 
      color: '#4C75A3', 
      connected: false,
      accounts: [],
      company: 'VK'
    },
    { 
      id: 'medium', 
      name: 'Medium', 
      icon: 'fab fa-medium-m', 
      color: '#000000', 
      connected: false,
      accounts: [],
      company: 'Medium'
    },
    { 
      id: 'rumble', 
      name: 'Rumble', 
      icon: 'fas fa-video', 
      color: '#85C742', 
      connected: false,
      accounts: [],
      company: 'Rumble'
    }
  ]);

  const [showConnectModal, setShowConnectModal] = useState(false);
  const [currentPlatform, setCurrentPlatform] = useState<any>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [accountType, setAccountType] = useState('');
  const [accountName, setAccountName] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const handleConnect = (platform: any) => {
    setCurrentPlatform(platform);
    setShowConnectModal(true);
  };

  const handleDisconnect = (platformId: string) => {
    setPlatforms(platforms.map(p => 
      p.id === platformId 
        ? { ...p, connected: false, accounts: [] } 
        : p
    ));
  };

  const simulateConnection = () => {
    setIsConnecting(true);
    
    // Simulate API connection delay
    setTimeout(() => {
      setPlatforms(platforms.map(p => 
        p.id === currentPlatform.id 
          ? { 
              ...p, 
              connected: true, 
              accounts: [{ 
                username: p.id === 'instagram' ? 'yourbrand' : 
                          p.id === 'facebook' ? 'Your Brand Page' : 
                          p.id === 'linkedin' ? 'Your Brand Company Page' : 
                          p.id === 'twitter' ? 'YourBrand' : 
                          p.id === 'tiktok' ? '@yourbrand' : 
                          p.id === 'pinterest' ? 'yourbrand' : 
                          'Your Brand Channel',
                type: p.id === 'facebook' ? 'Page' :
                      p.id === 'linkedin' ? 'Company' :
                      p.id === 'youtube' ? 'Channel' :
                      'Business',
                followers: '0',
                status: 'active'
              }] 
            } 
          : p
      ));
      setIsConnecting(false);
      setShowConnectModal(false);
    }, 2000);
  };

  const handleAddAccount = () => {
    if (currentPlatform && accountName.trim() !== '' && accountType.trim() !== '') {
      setPlatforms(platforms.map(p => 
        p.id === currentPlatform.id 
          ? { 
              ...p, 
              accounts: [
                ...p.accounts,
                {
                  username: accountName,
                  type: accountType,
                  followers: '0',
                  status: 'active'
                }
              ]
            } 
          : p
      ));
      setShowAccountModal(false);
      setAccountName('');
      setAccountType('');
    }
  };

  const handleCalendarSetup = () => {
    setShowCalendarModal(true);
  };

  const togglePlatformSelection = (platformId: string) => {
    if (selectedPlatforms.includes(platformId)) {
      setSelectedPlatforms(selectedPlatforms.filter(id => id !== platformId));
    } else {
      setSelectedPlatforms([...selectedPlatforms, platformId]);
    }
  };

  const filteredPlatforms = platforms
    .filter(platform => {
      if (filterType === 'all') return true;
      if (filterType === 'connected') return platform.connected;
      if (filterType === 'not-connected') return !platform.connected;
      return platform.company.toLowerCase() === filterType.toLowerCase();
    })
    .filter(platform => 
      platform.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      platform.company.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const companies = [...new Set(platforms.map(p => p.company))].sort();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">Connected Social Media Accounts</h3>
        <p className="text-gray-600">
          Connect your social media accounts to manage and schedule content across all platforms.
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center inline-flex"
            onClick={showSocialMediaHelp}
          >
            <i className="fas fa-lightbulb text-sm"></i>
          </button>
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search platforms..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>
          
          <select 
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Platforms</option>
            <option value="connected">Connected Only</option>
            <option value="not-connected">Not Connected</option>
            <optgroup label="By Company">
              {companies.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </optgroup>
          </select>
          
          <div className="flex bg-gray-100 rounded-md p-1">
            <button 
              className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <i className="fas fa-th-large"></i>
            </button>
            <button 
              className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <i className="fas fa-list"></i>
            </button>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button 
            className="btn btn-secondary py-2 px-4 flex items-center"
            onClick={handleCalendarSetup}
          >
            <i className="fas fa-calendar-alt mr-2"></i> Setup Auto-Posting Calendar
          </button>
          <button className="btn btn-primary py-2 px-4 flex items-center">
            <i className="fas fa-plus mr-2"></i> Bulk Connect
          </button>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="text-sm text-gray-500">
          Showing {filteredPlatforms.length} of {platforms.length} platforms
          {filterType !== 'all' && (
            <button 
              className="ml-2 text-[#8A4FFF] hover:underline"
              onClick={() => setFilterType('all')}
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
      
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredPlatforms.map((platform) => (
            <div 
              key={platform.id} 
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              <div 
                className="p-4 flex items-center justify-between" 
                style={{ backgroundColor: `${platform.color}10` }}
              >
                <div className="flex items-center">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center mr-3" 
                    style={{ backgroundColor: platform.color, color: 'white' }}
                  >
                    <i className={platform.icon}></i>
                  </div>
                  <div>
                    <h4 className="font-medium">{platform.name}</h4>
                    <div className="text-xs text-gray-500">
                      {platform.company}
                    </div>
                  </div>
                </div>
                
                {platform.connected ? (
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    <span className="text-xs text-green-600 mr-2">Connected</span>
                    <button 
                      className="p-1 text-gray-400 hover:text-gray-600"
                      onClick={() => handleDisconnect(platform.id)}
                    >
                      <i className="fas fa-unlink"></i>
                    </button>
                  </div>
                ) : (
                  <button 
                    className="px-3 py-1 bg-[#8A4FFF] text-white rounded-md text-sm hover:bg-[#7A3DE0]"
                    onClick={() => handleConnect(platform)}
                  >
                    Connect
                  </button>
                )}
              </div>
              
              {platform.connected && (
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="text-sm font-medium">Connected Accounts</h5>
                    <button 
                      className="text-xs text-[#8A4FFF] hover:underline"
                      onClick={() => {
                        setCurrentPlatform(platform);
                        setShowAccountModal(true);
                      }}
                    >
                      <i className="fas fa-plus mr-1"></i> Add Account
                    </button>
                  </div>
                  
                  {platform.accounts.length > 0 ? (
                    <div className="space-y-3">
                      {platform.accounts.map((account, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-gray-200 rounded-full mr-2"></div>
                            <div>
                              <div className="text-sm font-medium">{account.username}</div>
                              <div className="flex items-center">
                                <span className="text-xs text-gray-500 mr-2">{account.type}</span>
                                <span className="text-xs text-gray-500">{account.followers} followers</span>
                              </div>
                            </div>
                          </div>
                          <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                            {account.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-2 text-sm text-gray-500">
                      No accounts connected yet
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-8">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Platform
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Accounts
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPlatforms.map((platform) => (
                <tr key={platform.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center mr-3" 
                        style={{ backgroundColor: platform.color, color: 'white' }}
                      >
                        <i className={platform.icon}></i>
                      </div>
                      <span className="font-medium">{platform.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {platform.company}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {platform.connected ? (
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        Connected
                      </span>
                    ) : (
                      <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                        Not Connected
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {platform.connected ? (
                      <div className="flex items-center">
                        <span>{platform.accounts.length} account(s)</span>
                        <button 
                          className="ml-2 text-xs text-[#8A4FFF] hover:underline"
                          onClick={() => {
                            setCurrentPlatform(platform);
                            setShowAccountModal(true);
                          }}
                        >
                          <i className="fas fa-plus"></i>
                        </button>
                      </div>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {platform.connected ? (
                      <button 
                        className="text-red-600 hover:text-red-900 mr-3"
                        onClick={() => handleDisconnect(platform.id)}
                      >
                        Disconnect
                      </button>
                    ) : (
                      <button 
                        className="text-[#8A4FFF] hover:text-[#7A3DE0]"
                        onClick={() => handleConnect(platform)}
                      >
                        Connect
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="bg-[#E9E0FF] rounded-lg p-6">
        <div className="flex items-start">
          <div className="w-10 h-10 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center mr-4">
            <i className="fas fa-lightbulb"></i>
          </div>
          <div>
            <h4 className="font-medium mb-2">Pro Tip: Cross-Platform Publishing</h4>
            <p className="text-gray-700 mb-4">
              Connect all your social media accounts to enable cross-platform publishing. 
              Our AI will automatically optimize your content for each platform, saving you hours of work.
            </p>
            <button className="text-[#8A4FFF] font-medium hover:underline">
              Learn more about cross-platform publishing
            </button>
          </div>
        </div>
      </div>
      
      {/* Connection Modal */}
      {showConnectModal && currentPlatform && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div 
              className="p-4 flex items-center" 
              style={{ backgroundColor: `${currentPlatform.color}10` }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center mr-3" 
                style={{ backgroundColor: currentPlatform.color, color: 'white' }}
              >
                <i className={currentPlatform.icon}></i>
              </div>
              <h3 className="text-lg font-semibold">Connect to {currentPlatform.name}</h3>
              <button 
                className="ml-auto text-gray-500 hover:text-gray-700"
                onClick={() => setShowConnectModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Connecting your {currentPlatform.name} account will allow My Social Spark to:
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Post content on your behalf</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Access your account analytics</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>View and respond to comments</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span>Schedule posts for future publishing</span>
                </li>
              </ul>
              
              <div className="bg-gray-50 p-4 rounded-md mb-6">
                <div className="text-sm text-gray-500 mb-2">
                  You'll be redirected to {currentPlatform.name} to authorize access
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
                  onClick={simulateConnection}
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
      
      {/* Add Account Modal */}
      {showAccountModal && currentPlatform && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div 
              className="p-4 flex items-center" 
              style={{ backgroundColor: `${currentPlatform.color}10` }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center mr-3" 
                style={{ backgroundColor: currentPlatform.color, color: 'white' }}
              >
                <i className={currentPlatform.icon}></i>
              </div>
              <h3 className="text-lg font-semibold">Add {currentPlatform.name} Account</h3>
              <button 
                className="ml-auto text-gray-500 hover:text-gray-700"
                onClick={() => setShowAccountModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Type
                </label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                >
                  <option value="">Select account type</option>
                  {currentPlatform.id === 'facebook' && (
                    <>
                      <option value="Profile">Personal Profile</option>
                      <option value="Page">Business Page</option>
                      <option value="Group">Group</option>
                    </>
                  )}
                  {currentPlatform.id === 'instagram' && (
                    <>
                      <option value="Personal">Personal Account</option>
                      <option value="Business">Business Account</option>
                      <option value="Creator">Creator Account</option>
                    </>
                  )}
                  {currentPlatform.id === 'linkedin' && (
                    <>
                      <option value="Profile">Personal Profile</option>
                      <option value="Company">Company Page</option>
                      <option value="Showcase">Showcase Page</option>
                    </>
                  )}
                  {currentPlatform.id === 'youtube' && (
                    <>
                      <option value="Channel">Channel</option>
                      <option value="Brand">Brand Account</option>
                    </>
                  )}
                  {(currentPlatform.id !== 'facebook' && 
                    currentPlatform.id !== 'instagram' && 
                    currentPlatform.id !== 'linkedin' && 
                    currentPlatform.id !== 'youtube') && (
                    <>
                      <option value="Profile">Profile</option>
                      <option value="Business">Business Account</option>
                      <option value="Channel">Channel</option>
                    </>
                  )}
                </select>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Name/Username
                </label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  placeholder={`Enter ${currentPlatform.name} username or account name`}
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  onClick={() => setShowAccountModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0]"
                  onClick={handleAddAccount}
                  disabled={!accountType || !accountName.trim()}
                >
                  Add Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Calendar Setup Modal */}
      {showCalendarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl">
            <div className="p-4 flex items-center bg-[#8A4FFF] text-white">
              <i className="fas fa-calendar-alt mr-3 text-xl"></i>
              <h3 className="text-lg font-semibold">Auto-Posting Calendar Setup</h3>
              <button 
                className="ml-auto text-white hover:text-gray-200"
                onClick={() => setShowCalendarModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-medium mb-2">Select Platforms for Auto-Posting</h4>
                <p className="text-gray-600 mb-4">
                  Choose which platforms you want to include in your automated posting schedule.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
                  {platforms.filter(p => p.connected).map(platform => (
                    <div 
                      key={platform.id}
                      className={`flex items-center p-3 border rounded-md cursor-pointer ${
                        selectedPlatforms.includes(platform.id) 
                          ? 'border-[#8A4FFF] bg-[#8A4FFF10]' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => togglePlatformSelection(platform.id)}
                    >
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center mr-3" 
                        style={{ backgroundColor: platform.color, color: 'white' }}
                      >
                        <i className={platform.icon}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{platform.name}</div>
                        <div className="text-xs text-gray-500 truncate">
                          {platform.accounts.length} account(s)
                        </div>
                      </div>
                      <div className="ml-2">
                        {selectedPlatforms.includes(platform.id) && (
                          <i className="fas fa-check-circle text-[#8A4FFF]"></i>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                {platforms.filter(p => p.connected).length === 0 && (
                  <div className="text-center py-6 bg-gray-50 rounded-md">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-exclamation-triangle text-gray-400 text-xl"></i>
                    </div>
                    <h5 className="text-lg font-medium mb-2">No Connected Platforms</h5>
                    <p className="text-gray-500 max-w-md mx-auto">
                      You need to connect at least one social media platform before setting up auto-posting.
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium mb-2">Posting Schedule</h4>
                <p className="text-gray-600 mb-4">
                  Set up your preferred posting schedule for automated content distribution.
                </p>
                
                <div className="bg-gray-50 p-4 rounded-md mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="font-medium">Optimal Posting Times</h5>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-500 mr-2">AI Recommendations</span>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none">
                        <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-gray-300 appearance-none cursor-pointer" defaultChecked />
                        <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-3 rounded-md border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <i className="fab fa-instagram text-[#E1306C] mr-2"></i>
                          <span className="font-medium">Instagram</span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Recommended
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div className="flex justify-between mb-1">
                          <span>Weekdays:</span>
                          <span>12:00 PM, 6:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Weekends:</span>
                          <span>11:00 AM, 4:00 PM</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-3 rounded-md border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <i className="fab fa-facebook-f text-[#1877F2] mr-2"></i>
                          <span className="font-medium">Facebook</span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Recommended
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div className="flex justify-between mb-1">
                          <span>Weekdays:</span>
                          <span>9:00 AM, 3:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Weekends:</span>
                          <span>12:00 PM, 5:00 PM</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white p-3 rounded-md border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <i className="fab fa-linkedin-in text-[#0A66C2] mr-2"></i>
                          <span className="font-medium">LinkedIn</span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Recommended
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div className="flex justify-between mb-1">
                          <span>Weekdays:</span>
                          <span>8:00 AM, 5:30 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Weekends:</span>
                          <span>10:00 AM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border border-gray-200 rounded-md overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                    <h5 className="font-medium">Custom Schedule</h5>
                  </div>
                  
                  <div className="p-4">
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => (
                        <div key={index} className="text-center">
                          <div className="mb-2 font-medium text-sm">{day}</div>
                          <label className="flex items-center justify-center">
                            <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" defaultChecked={index > 0 && index < 6} />
                          </label>
                        </div>
                      ))}
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>9:00 AM</option>
                          <option>10:00 AM</option>
                          <option>11:00 AM</option>
                          <option>12:00 PM</option>
                          <option>1:00 PM</option>
                          <option>2:00 PM</option>
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                          <option>5:00 PM</option>
                          <option>6:00 PM</option>
                        </select>
                        
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>All Platforms</option>
                          <option>Instagram Only</option>
                          <option>Facebook Only</option>
                          <option>LinkedIn Only</option>
                          <option>Twitter Only</option>
                        </select>
                        
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>12:00 PM</option>
                          <option>1:00 PM</option>
                          <option>2:00 PM</option>
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                          <option>5:00 PM</option>
                          <option>6:00 PM</option>
                        </select>
                        
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>All Platforms</option>
                          <option>Instagram Only</option>
                          <option>Facebook Only</option>
                          <option>LinkedIn Only</option>
                          <option>Twitter Only</option>
                        </select>
                        
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>3:00 PM</option>
                          <option>4:00 PM</option>
                          <option>5:00 PM</option>
                          <option>6:00 PM</option>
                        </select>
                        
                        <select className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                          <option>All Platforms</option>
                          <option>Instagram Only</option>
                          <option>Facebook Only</option>
                          <option>LinkedIn Only</option>
                          <option>Twitter Only</option>
                        </select>
                        
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <button className="mt-4 text-[#8A4FFF] hover:underline flex items-center">
                      <i className="fas fa-plus mr-1"></i> Add Time Slot
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium mb-2">Content Adaptation</h4>
                <p className="text-gray-600 mb-4">
                  Configure how your content should be adapted for different platforms.
                </p>
                
                <div className="bg-white border border-gray-200 rounded-md overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                    <h5 className="font-medium">AI Content Optimization</h5>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-500 mr-2">Enable</span>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none">
                        <input type="checkbox" name="toggle-ai" id="toggle-ai" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-gray-300 appearance-none cursor-pointer" defaultChecked />
                        <label htmlFor="toggle-ai" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" defaultChecked />
                        <span className="ml-2">Optimize caption length for each platform</span>
                      </div>
                      
                      <div className="flex items-center">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" defaultChecked />
                        <span className="ml-2">Adjust hashtag usage based on platform best practices</span>
                      </div>
                      
                      <div className="flex items-center">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" defaultChecked />
                        <span className="ml-2">Resize images and videos to optimal dimensions</span>
                      </div>
                      
                      <div className="flex items-center">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" defaultChecked />
                        <span className="ml-2">Suggest trending hashtags for each platform</span>
                      </div>
                      
                      <div className="flex items-center">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" />
                        <span className="ml-2">Generate platform-specific variations of content</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  onClick={() => setShowCalendarModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0]"
                  onClick={() => {
                    // Simulate saving the calendar setup
                    setShowCalendarModal(false);
                    // Show success message or update UI as needed
                  }}
                >
                  Save Calendar Setup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
