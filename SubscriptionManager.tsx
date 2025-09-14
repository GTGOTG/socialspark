import { useState } from 'react';

export interface SubscriptionTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  isPopular?: boolean;
}

interface SubscriptionManagerProps {
  showHelp: (content: string) => void;
}

export default function SubscriptionManager({ showHelp }: SubscriptionManagerProps) {
  const [subscriptionTiers, setSubscriptionTiers] = useState<SubscriptionTier[]>([
    {
      id: 'basic',
      name: 'Basic',
      description: 'Essential tools for social media management',
      monthlyPrice: 9.99,
      annualPrice: 89.99, // ~25% discount from monthly
      features: [
        'Schedule up to 30 posts per month',
        'Basic analytics',
        'Connect up to 3 social platforms',
        'Standard content templates',
        'Email support'
      ]
    },
    {
      id: 'pro',
      name: 'Professional',
      description: 'Advanced features for growing businesses',
      monthlyPrice: 19.99,
      annualPrice: 179.99, // ~25% discount from monthly
      features: [
        'Unlimited scheduled posts',
        'Advanced analytics and reporting',
        'Connect up to 10 social platforms',
        'Premium content templates',
        'AI post suggestions',
        'Priority email support',
        'Team collaboration (up to 3 users)'
      ],
      isPopular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Complete solution for marketing teams',
      monthlyPrice: 49.99,
      annualPrice: 449.99, // ~25% discount from monthly
      features: [
        'Everything in Professional',
        'Connect unlimited social platforms',
        'Advanced AI content generation',
        'Custom branded templates',
        'Advanced team permissions',
        'Dedicated account manager',
        'Phone support',
        'Team collaboration (unlimited users)',
        'API access'
      ]
    }
  ]);
  
  const [activeTab, setActiveTab] = useState('tiers');
  const [editingTier, setEditingTier] = useState<SubscriptionTier | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  
  const handleShowHelp = () => {
    showHelp("The Subscription Manager allows you to create and manage subscription tiers, view subscriber information, and track revenue from subscriptions.");
  };
  
  const handleEditTier = (tier: SubscriptionTier) => {
    setEditingTier(tier);
    setShowEditModal(true);
  };
  
  const handleSaveTier = (updatedTier: SubscriptionTier) => {
    setSubscriptionTiers(subscriptionTiers.map(tier => 
      tier.id === updatedTier.id ? updatedTier : tier
    ));
    setShowEditModal(false);
  };
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <h3 className="text-xl font-semibold">Subscription Manager</h3>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
      </div>
      
      <div className="mb-6 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'tiers' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('tiers')}
          >
            Subscription Tiers
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'subscribers' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('subscribers')}
          >
            Subscribers
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'revenue' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('revenue')}
          >
            Revenue
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'settings' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('settings')}
          >
            Payment Settings
          </button>
        </div>
        
        {activeTab === 'tiers' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subscriptionTiers.map((tier) => (
                <div 
                  key={tier.id}
                  className={`border rounded-lg overflow-hidden relative ${tier.isPopular ? 'border-[#8A4FFF] shadow-md' : 'border-gray-200'}`}
                >
                  {tier.isPopular && (
                    <div className="absolute top-0 right-0 bg-[#8A4FFF] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      Most Popular
                    </div>
                  )}
                  <div className={`p-6 ${tier.isPopular ? 'bg-[#F9F5FF]' : 'bg-white'}`}>
                    <h3 className="text-xl font-bold text-[#2D3E50]">{tier.name}</h3>
                    <p className="text-gray-600 mt-1">{tier.description}</p>
                    
                    <div className="mt-4">
                      <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-[#8A4FFF]">${tier.monthlyPrice}</span>
                        <span className="text-gray-600 ml-1">/month</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        or ${tier.annualPrice}/year (save 25%)
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h4 className="font-medium text-[#2D3E50] mb-2">Features</h4>
                      <ul className="space-y-2">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                            <span className="text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 border-t border-gray-200">
                    <button 
                      className="w-full py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors"
                      onClick={() => handleEditTier(tier)}
                    >
                      Edit Tier
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {activeTab === 'subscribers' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">All Subscribers</h4>
                <div className="flex space-x-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search subscribers..."
                      className="pl-8 pr-4 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <i className="fas fa-search absolute left-3 top-2 text-gray-400 text-sm"></i>
                  </div>
                  <select className="border border-gray-300 rounded-md text-sm px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                    <option value="all">All Tiers</option>
                    <option value="basic">Basic</option>
                    <option value="pro">Professional</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subscription
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Billing Cycle
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Start Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Next Billing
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
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center">
                            <span className="font-medium">JD</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">John Doe</div>
                            <div className="text-sm text-gray-500">john.doe@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                          Professional
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Monthly ($19.99)
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 1, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        June 1, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#00C2A3] text-white flex items-center justify-center">
                            <span className="font-medium">JS</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">Jane Smith</div>
                            <div className="text-sm text-gray-500">jane.smith@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          Enterprise
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Annual ($449.99)
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        April 15, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        April 15, 2026
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-[#FF6B6B] text-white flex items-center justify-center">
                            <span className="font-medium">RJ</span>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">Robert Johnson</div>
                            <div className="text-sm text-gray-500">robert.j@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Basic
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        Monthly ($9.99)
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 10, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        June 10, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                          Trial
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Showing 3 of 3 subscribers
                </div>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                    Previous
                  </button>
                  <button className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'revenue' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-r from-[#8A4FFF] to-[#7A3DE0] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-dollar-sign text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Monthly Revenue</p>
                    <h4 className="text-2xl font-bold">$1,248.50</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 12%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#00C2A3] to-[#00A389] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-user-plus text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">New Subscribers</p>
                    <h4 className="text-2xl font-bold">24</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 8%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#FF6B6B] to-[#EE5253] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-chart-line text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Annual Projection</p>
                    <h4 className="text-2xl font-bold">$15,472</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 24%</span> from last year
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">Revenue by Subscription Tier</h4>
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
                    <div className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Basic</span>
                        <span className="text-sm text-gray-500">$299.70 (24%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '24%' }}></div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Professional</span>
                        <span className="text-sm text-gray-500">$599.70 (48%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#8A4FFF] h-2 rounded-full" style={{ width: '48%' }}></div>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Enterprise</span>
                        <span className="text-sm text-gray-500">$349.93 (28%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[#FF6B6B] h-2 rounded-full" style={{ width: '28%' }}></div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Total Revenue</span>
                        <span className="text-sm font-bold">$1,248.50</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Recent Transactions</h4>
              </div>
              <div className="divide-y divide-gray-200">
                <div className="px-6 py-4 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#E9E0FF] flex items-center justify-center text-[#8A4FFF] mr-4">
                    <i className="fas fa-credit-card"></i>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-gray-500">Professional Plan - Monthly</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$19.99</p>
                    <p className="text-sm text-gray-500">May 1, 2025</p>
                  </div>
                </div>
                
                <div className="px-6 py-4 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#E9E0FF] flex items-center justify-center text-[#8A4FFF] mr-4">
                    <i className="fas fa-credit-card"></i>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Jane Smith</p>
                    <p className="text-sm text-gray-500">Enterprise Plan - Annual</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$449.99</p>
                    <p className="text-sm text-gray-500">April 15, 2025</p>
                  </div>
                </div>
                
                <div className="px-6 py-4 flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#E9E0FF] flex items-center justify-center text-[#8A4FFF] mr-4">
                    <i className="fas fa-credit-card"></i>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Robert Johnson</p>
                    <p className="text-sm text-gray-500">Basic Plan - Monthly</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">$9.99</p>
                    <p className="text-sm text-gray-500">May 10, 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Payment Gateway</h4>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 flex items-center justify-center mr-4">
                    <img src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_111x69.jpg" alt="PayPal" className="w-full h-auto" />
                  </div>
                  <div>
                    <h5 className="font-medium">PayPal</h5>
                    <p className="text-sm text-gray-500">Accept credit cards and PayPal payments</p>
                  </div>
                  <div className="ml-auto">
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Connected
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      PayPal Client ID
                    </label>
                    <input
                      type="text"
                      value="AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQq"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                      readOnly
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      PayPal Secret
                    </label>
                    <input
                      type="password"
                      value="••••••••••••••••••••••••••••••"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                      readOnly
                    />
                  </div>
                </div>
                
                <div className="mt-6 flex space-x-3">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    Update PayPal Settings
                  </button>
                  <button className="py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                    Disconnect
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Billing Settings</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value="MySocialSpark, Inc."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email for Receipts
                    </label>
                    <input
                      type="email"
                      value="billing@mysocialspark.social"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Invoice Prefix
                    </label>
                    <input
                      type="text"
                      value="MSS-"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Currency
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                      <option value="AUD">AUD - Australian Dollar</option>
                    </select>
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    Save Billing Settings
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Tax Settings</h4>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                      checked
                    />
                    <span className="ml-2 text-sm text-gray-700">Collect tax on subscriptions</span>
                  </label>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tax Rate (%)
                    </label>
                    <input
                      type="number"
                      value="7.5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tax ID
                    </label>
                    <input
                      type="text"
                      value="US123456789"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
                    Save Tax Settings
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {showEditModal && editingTier && (
        <SubscriptionTierModal
          tier={editingTier}
          onSave={handleSaveTier}
          onCancel={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
}

interface SubscriptionTierModalProps {
  tier: SubscriptionTier;
  onSave: (tier: SubscriptionTier) => void;
  onCancel: () => void;
}

function SubscriptionTierModal({ tier, onSave, onCancel }: SubscriptionTierModalProps) {
  const [formData, setFormData] = useState<SubscriptionTier>({...tier});
  const [newFeature, setNewFeature] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'monthlyPrice' || name === 'annualPrice' ? parseFloat(value) : value
    });
  };
  
  const handleTogglePopular = () => {
    setFormData({
      ...formData,
      isPopular: !formData.isPopular
    });
  };
  
  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFormData({
        ...formData,
        features: [...formData.features, newFeature.trim()]
      });
      setNewFeature('');
    }
  };
  
  const handleRemoveFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index)
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-medium">Edit Subscription Tier</h3>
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
                Tier Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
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
                Monthly Price ($)
              </label>
              <input
                type="number"
                name="monthlyPrice"
                value={formData.monthlyPrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Annual Price ($)
              </label>
              <input
                type="number"
                name="annualPrice"
                value={formData.annualPrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Recommended: {(formData.monthlyPrice * 12 * 0.75).toFixed(2)} (25% off monthly)
              </p>
            </div>
            
            <div className="md:col-span-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isPopular"
                  checked={formData.isPopular || false}
                  onChange={handleTogglePopular}
                  className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                />
                <label htmlFor="isPopular" className="ml-2 text-sm text-gray-700">
                  Mark as most popular tier
                </label>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Features
              </label>
              <div className="space-y-2 mb-4">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    <span className="text-sm text-gray-600 flex-grow">{feature}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="Add a new feature"
                  className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                />
                <button
                  type="button"
                  onClick={handleAddFeature}
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-r-md hover:bg-[#7A3DE0]"
                >
                  Add
                </button>
              </div>
            </div>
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
