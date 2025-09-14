import { useState } from 'react';

export interface Advertisement {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  placement: 'top' | 'bottom' | 'sidebar' | 'inline';
  pages: string[];
  isActive: boolean;
  startDate: string;
  endDate: string;
  // Revenue tracking fields
  impressions: number;
  clicks: number;
  revenue: number;
  cpm: number; // Cost per mille (thousand impressions)
  cpc: number; // Cost per click
  isAffiliate: boolean;
  affiliateCommission: number; // Percentage commission for affiliate links
}

interface AdManagerProps {
  showHelp: (content: string) => void;
}

export default function AdManager({ showHelp }: AdManagerProps) {
  const [ads, setAds] = useState<Advertisement[]>([
    {
      id: '1',
      title: 'Premium Template Collection',
      description: 'Exclusive social media templates for MySocialSpark users',
      imageUrl: 'https://via.placeholder.com/300x200',
      linkUrl: 'https://mysocialspark.social/templates',
      placement: 'sidebar',
      pages: ['dashboard', 'studio'],
      isActive: true,
      startDate: '2025-05-01',
      endDate: '2025-06-01',
      impressions: 1248,
      clicks: 86,
      revenue: 124.80,
      cpm: 20.00,
      cpc: 1.45,
      isAffiliate: false,
      affiliateCommission: 0
    },
    {
      id: '2',
      title: 'Canva Pro Special Offer',
      description: 'Get 30% off Canva Pro annual subscription',
      imageUrl: 'https://via.placeholder.com/300x200',
      linkUrl: 'https://partner.canva.com/mysocialspark',
      placement: 'top',
      pages: ['studio', 'photo-library'],
      isActive: true,
      startDate: '2025-05-15',
      endDate: '2025-06-15',
      impressions: 876,
      clicks: 52,
      revenue: 156.00,
      cpm: 0,
      cpc: 3.00,
      isAffiliate: true,
      affiliateCommission: 15
    }
  ]);
  
  const [activeTab, setActiveTab] = useState('ads');
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  
  const handleShowHelp = () => {
    showHelp("The Ad Manager allows you to create and manage advertisements across your platform, track performance metrics, and manage affiliate partnerships.");
  };
  
  const handleEditAd = (ad: Advertisement) => {
    setEditingAd(ad);
    setShowEditModal(true);
  };
  
  const handleSaveAd = (updatedAd: Advertisement) => {
    setAds(ads.map(ad => 
      ad.id === updatedAd.id ? updatedAd : ad
    ));
    setShowEditModal(false);
  };
  
  const handleDeleteAd = (adId: string) => {
    setAds(ads.filter(ad => ad.id !== adId));
  };
  
  const handleCreateAd = () => {
    const newAd: Advertisement = {
      id: `ad-${Date.now()}`,
      title: 'New Advertisement',
      description: 'Advertisement description',
      imageUrl: 'https://via.placeholder.com/300x200',
      linkUrl: 'https://mysocialspark.social',
      placement: 'sidebar',
      pages: ['dashboard'],
      isActive: false,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      impressions: 0,
      clicks: 0,
      revenue: 0,
      cpm: 0,
      cpc: 0,
      isAffiliate: false,
      affiliateCommission: 0
    };
    
    setEditingAd(newAd);
    setShowEditModal(true);
  };
  
  // Calculate total revenue
  const totalRevenue = ads.reduce((sum, ad) => sum + ad.revenue, 0);
  const totalImpressions = ads.reduce((sum, ad) => sum + ad.impressions, 0);
  const totalClicks = ads.reduce((sum, ad) => sum + ad.clicks, 0);
  const averageCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <h3 className="text-xl font-semibold">Ad Manager</h3>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
        <button 
          className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors"
          onClick={handleCreateAd}
        >
          <i className="fas fa-plus mr-2"></i> Create New Ad
        </button>
      </div>
      
      <div className="mb-6 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'ads' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('ads')}
          >
            All Advertisements
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'performance' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('performance')}
          >
            Performance
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'affiliates' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('affiliates')}
          >
            Affiliate Programs
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'settings' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>
        
        {activeTab === 'ads' && (
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ad
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Placement
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pages
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Duration
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Performance
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {ads.map((ad) => (
                    <tr key={ad.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded bg-gray-200 overflow-hidden">
                            <img src={ad.imageUrl} alt={ad.title} className="h-full w-full object-cover" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{ad.title}</div>
                            <div className="text-sm text-gray-500">{ad.description.substring(0, 50)}...</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                          {ad.placement.charAt(0).toUpperCase() + ad.placement.slice(1)}
                        </span>
                        {ad.isAffiliate && (
                          <span className="ml-2 px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                            Affiliate
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {ad.pages.map(page => page.charAt(0).toUpperCase() + page.slice(1)).join(', ')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {ad.startDate} to {ad.endDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{ad.impressions} impressions</div>
                        <div className="text-sm text-gray-500">{ad.clicks} clicks ({((ad.clicks / ad.impressions) * 100).toFixed(2)}% CTR)</div>
                        <div className="text-sm font-medium text-green-600">${ad.revenue.toFixed(2)} revenue</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${ad.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {ad.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button 
                          className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3"
                          onClick={() => handleEditAd(ad)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="text-red-500 hover:text-red-700"
                          onClick={() => handleDeleteAd(ad.id)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {activeTab === 'performance' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-r from-[#8A4FFF] to-[#7A3DE0] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-dollar-sign text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Total Revenue</p>
                    <h4 className="text-2xl font-bold">${totalRevenue.toFixed(2)}</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 12%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#00C2A3] to-[#00A389] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-eye text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Total Impressions</p>
                    <h4 className="text-2xl font-bold">{totalImpressions.toLocaleString()}</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 8%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#FF6B6B] to-[#EE5253] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-mouse-pointer text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Average CTR</p>
                    <h4 className="text-2xl font-bold">{averageCTR.toFixed(2)}%</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 5%</span> from last month
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">Revenue by Ad</h4>
                <select className="border border-gray-300 rounded-md text-sm px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                  <option value="all">All Time</option>
                </select>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-center justify-center">
                  <div className="w-full max-w-md">
                    {ads.map((ad) => (
                      <div key={ad.id} className="mb-4">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{ad.title}</span>
                          <span className="text-sm text-gray-500">${ad.revenue.toFixed(2)} ({((ad.revenue / totalRevenue) * 100).toFixed(0)}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`${ad.isAffiliate ? 'bg-yellow-500' : 'bg-[#8A4FFF]'} h-2 rounded-full`} 
                            style={{ width: `${(ad.revenue / totalRevenue) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Total Revenue</span>
                        <span className="text-sm font-bold">${totalRevenue.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Performance Metrics</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ad
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Impressions
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Clicks
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        CTR
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Revenue
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        eCPM
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        eCPC
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {ads.map((ad) => (
                      <tr key={ad.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 rounded bg-gray-200 overflow-hidden">
                              <img src={ad.imageUrl} alt={ad.title} className="h-full w-full object-cover" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{ad.title}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {ad.impressions.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {ad.clicks.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {((ad.clicks / ad.impressions) * 100).toFixed(2)}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                          ${ad.revenue.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${((ad.revenue / ad.impressions) * 1000).toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${(ad.revenue / ad.clicks).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'affiliates' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Affiliate Programs</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center">
                      <img src="https://via.placeholder.com/40x40" alt="Canva" className="w-10 h-10 mr-3" />
                      <div>
                        <h5 className="font-medium">Canva Partner Program</h5>
                        <p className="text-sm text-gray-500">15% commission on referred subscriptions</p>
                      </div>
                      <div className="ml-auto">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Active
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-4">
                        <div className="text-sm font-medium mb-1">Performance</div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-[#8A4FFF]">876</div>
                            <div className="text-xs text-gray-500">Impressions</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-[#8A4FFF]">52</div>
                            <div className="text-xs text-gray-500">Clicks</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-600">$156.00</div>
                            <div className="text-xs text-gray-500">Revenue</div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Affiliate Link</div>
                        <div className="flex">
                          <input
                            type="text"
                            value="https://partner.canva.com/mysocialspark"
                            readOnly
                            className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] bg-gray-50 text-sm"
                          />
                          <button className="px-3 py-2 bg-[#8A4FFF] text-white rounded-r-md hover:bg-[#7A3DE0]">
                            <i className="fas fa-copy"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg overflow-hidden">
                    <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center">
                      <img src="https://via.placeholder.com/40x40" alt="Adobe" className="w-10 h-10 mr-3" />
                      <div>
                        <h5 className="font-medium">Adobe Creative Cloud</h5>
                        <p className="text-sm text-gray-500">10% commission on referred subscriptions</p>
                      </div>
                      <div className="ml-auto">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Active
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="mb-4">
                        <div className="text-sm font-medium mb-1">Performance</div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center">
                            <div className="text-lg font-bold text-[#8A4FFF]">542</div>
                            <div className="text-xs text-gray-500">Impressions</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-[#8A4FFF]">28</div>
                            <div className="text-xs text-gray-500">Clicks</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-600">$84.00</div>
                            <div className="text-xs text-gray-500">Revenue</div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium mb-1">Affiliate Link</div>
                        <div className="flex">
                          <input
                            type="text"
                            value="https://adobe.com/creativecloud?ref=mysocialspark"
                            readOnly
                            className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] bg-gray-50 text-sm"
                          />
                          <button className="px-3 py-2 bg-[#8A4FFF] text-white rounded-r-md hover:bg-[#7A3DE0]">
                            <i className="fas fa-copy"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    <i className="fas fa-plus mr-2"></i> Add New Affiliate Program
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Affiliate Payout History</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Program
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Conversions
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Revenue
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 1, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://via.placeholder.com/24x24" alt="Canva" className="w-6 h-6 mr-2" />
                          <div className="text-sm font-medium text-gray-900">Canva Partner Program</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        12
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $72.00
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        April 1, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://via.placeholder.com/24x24" alt="Canva" className="w-6 h-6 mr-2" />
                          <div className="text-sm font-medium text-gray-900">Canva Partner Program</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        8
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $48.00
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 1, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://via.placeholder.com/24x24" alt="Adobe" className="w-6 h-6 mr-2" />
                          <div className="text-sm font-medium text-gray-900">Adobe Creative Cloud</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        5
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $60.00
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Ad Display Settings</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Default Ad Refresh Rate (seconds)
                    </label>
                    <input
                      type="number"
                      value="60"
                      min="30"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      How often ads should refresh when displayed on a page
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Maximum Ads Per Page
                    </label>
                    <input
                      type="number"
                      value="3"
                      min="1"
                      max="5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum number of ads to display on a single page
                    </p>
                  </div>
                </div>
                
                <div className="mt-6">
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Enable ad tracking and analytics</span>
                    </label>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Show "Sponsored" label on ads</span>
                    </label>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Allow users to dismiss ads</span>
                    </label>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    Save Settings
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Revenue Settings</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Default CPM Rate ($)
                    </label>
                    <input
                      type="number"
                      value="20.00"
                      step="0.01"
                      min="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Default cost per thousand impressions for new ads
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Default CPC Rate ($)
                    </label>
                    <input
                      type="number"
                      value="1.50"
                      step="0.01"
                      min="0"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Default cost per click for new ads
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Default Affiliate Commission (%)
                    </label>
                    <input
                      type="number"
                      value="10"
                      min="0"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Default commission percentage for new affiliate programs
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Method
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                      <option value="paypal">PayPal</option>
                      <option value="bank">Bank Transfer</option>
                      <option value="check">Check</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    Save Revenue Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {showEditModal && editingAd && (
        <AdEditModal
          ad={editingAd}
          onSave={handleSaveAd}
          onCancel={() => setShowEditModal(false)}
          isNew={!ads.some(ad => ad.id === editingAd.id)}
        />
      )}
    </div>
  );
}

interface AdEditModalProps {
  ad: Advertisement;
  onSave: (ad: Advertisement) => void;
  onCancel: () => void;
  isNew: boolean;
}

function AdEditModal({ ad, onSave, onCancel, isNew }: AdEditModalProps) {
  const [formData, setFormData] = useState<Advertisement>({...ad});
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({
        ...formData,
        [name]: checked
      });
    } else if (name === 'cpm' || name === 'cpc' || name === 'affiliateCommission') {
      setFormData({
        ...formData,
        [name]: parseFloat(value) || 0
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };
  
  const handlePagesChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = e.target.options;
    const selectedPages: string[] = [];
    
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selectedPages.push(options[i].value);
      }
    }
    
    setFormData({
      ...formData,
      pages: selectedPages
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-medium">{isNew ? 'Create New Advertisement' : 'Edit Advertisement'}</h3>
          <button 
            className="text-gray-400 hover:text-gray-500"
            onClick={onCancel}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ad Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              ></textarea>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Image URL
              </label>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Link URL
              </label>
              <input
                type="url"
                name="linkUrl"
                value={formData.linkUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Placement
              </label>
              <select
                name="placement"
                value={formData.placement}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              >
                <option value="top">Top</option>
                <option value="bottom">Bottom</option>
                <option value="sidebar">Sidebar</option>
                <option value="inline">Inline</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pages
              </label>
              <select
                multiple
                value={formData.pages}
                onChange={handlePagesChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
                size={4}
              >
                <option value="dashboard">Dashboard</option>
                <option value="studio">My Studio</option>
                <option value="calendar">Calendar</option>
                <option value="analytics">Analytics</option>
                <option value="photo-library">Photo Library</option>
                <option value="ai-creator">AI Creator</option>
                <option value="community">Community</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Hold Ctrl/Cmd to select multiple pages
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="isActive"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                />
                <label htmlFor="isActive" className="ml-2 text-sm text-gray-700">
                  Active
                </label>
              </div>
            </div>
            
            <div className="md:col-span-2 border-t border-gray-200 pt-4">
              <h4 className="font-medium mb-4">Revenue Settings</h4>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPM Rate ($)
              </label>
              <input
                type="number"
                name="cpm"
                value={formData.cpm}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              />
              <p className="text-xs text-gray-500 mt-1">
                Cost per thousand impressions
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CPC Rate ($)
              </label>
              <input
                type="number"
                name="cpc"
                value={formData.cpc}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              />
              <p className="text-xs text-gray-500 mt-1">
                Cost per click
              </p>
            </div>
            
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="isAffiliate"
                  name="isAffiliate"
                  checked={formData.isAffiliate}
                  onChange={handleChange}
                  className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                />
                <label htmlFor="isAffiliate" className="ml-2 text-sm text-gray-700">
                  This is an affiliate advertisement
                </label>
              </div>
            </div>
            
            {formData.isAffiliate && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Affiliate Commission (%)
                </label>
                <input
                  type="number"
                  name="affiliateCommission"
                  value={formData.affiliateCommission}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                />
              </div>
            )}
            
            {!isNew && (
              <>
                <div className="md:col-span-2 border-t border-gray-200 pt-4">
                  <h4 className="font-medium mb-4">Performance Metrics</h4>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Impressions
                  </label>
                  <input
                    type="number"
                    name="impressions"
                    value={formData.impressions}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Clicks
                  </label>
                  <input
                    type="number"
                    name="clicks"
                    value={formData.clicks}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Revenue ($)
                  </label>
                  <input
                    type="number"
                    name="revenue"
                    value={formData.revenue}
                    onChange={handleChange}
                    step="0.01"
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                </div>
              </>
            )}
          </div>
          
          <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3">
            <button
              type="button"
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0]"
            >
              {isNew ? 'Create Advertisement' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
