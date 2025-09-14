import { useState } from 'react';

export interface DigitalProduct {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  previewUrl?: string;
  fileUrl: string;
  price: number;
  discountPrice?: number;
  category: 'template' | 'graphic' | 'preset' | 'audio' | 'video' | 'other';
  tags: string[];
  featured: boolean;
  downloadCount: number;
  rating: number;
  reviewCount: number;
  dateAdded: string;
  creator: {
    id: string;
    name: string;
    avatar: string;
  };
}

interface ContentMarketplaceProps {
  showHelp: (content: string) => void;
}

export default function ContentMarketplace({ showHelp }: ContentMarketplaceProps) {
  const [products, setProducts] = useState<DigitalProduct[]>([
    {
      id: 'prod-1',
      title: 'Social Media Post Templates Bundle',
      description: 'A collection of 50 premium social media post templates for Instagram, Facebook, Twitter, and LinkedIn. Perfect for businesses looking to maintain a consistent and professional brand presence.',
      imageUrl: 'https://via.placeholder.com/300x200',
      previewUrl: 'https://via.placeholder.com/800x600',
      fileUrl: '/downloads/social-media-templates-bundle.zip',
      price: 29.99,
      discountPrice: 19.99,
      category: 'template',
      tags: ['social media', 'templates', 'instagram', 'facebook', 'twitter', 'linkedin'],
      featured: true,
      downloadCount: 248,
      rating: 4.8,
      reviewCount: 56,
      dateAdded: '2025-04-15',
      creator: {
        id: 'creator-1',
        name: 'Design Studio Pro',
        avatar: 'https://via.placeholder.com/40x40'
      }
    },
    {
      id: 'prod-2',
      title: 'Video Editing Presets Pack',
      description: 'Professional video editing presets for Adobe Premiere Pro and Final Cut Pro. Includes color grading, transitions, and effects to make your videos stand out.',
      imageUrl: 'https://via.placeholder.com/300x200',
      previewUrl: 'https://via.placeholder.com/800x600',
      fileUrl: '/downloads/video-editing-presets.zip',
      price: 39.99,
      category: 'preset',
      tags: ['video editing', 'presets', 'adobe premiere', 'final cut pro', 'color grading'],
      featured: false,
      downloadCount: 172,
      rating: 4.6,
      reviewCount: 38,
      dateAdded: '2025-04-20',
      creator: {
        id: 'creator-2',
        name: 'VideoFX Masters',
        avatar: 'https://via.placeholder.com/40x40'
      }
    },
    {
      id: 'prod-3',
      title: 'Royalty-Free Background Music Collection',
      description: '50 high-quality royalty-free background music tracks for your videos, podcasts, and presentations. Various genres and moods included.',
      imageUrl: 'https://via.placeholder.com/300x200',
      previewUrl: 'https://via.placeholder.com/800x600',
      fileUrl: '/downloads/background-music-collection.zip',
      price: 24.99,
      discountPrice: 19.99,
      category: 'audio',
      tags: ['music', 'audio', 'background music', 'royalty-free', 'soundtrack'],
      featured: true,
      downloadCount: 315,
      rating: 4.9,
      reviewCount: 72,
      dateAdded: '2025-04-10',
      creator: {
        id: 'creator-3',
        name: 'AudioCraft Studios',
        avatar: 'https://via.placeholder.com/40x40'
      }
    },
    {
      id: 'prod-4',
      title: 'Professional Logo Templates',
      description: '25 professional logo templates in various styles. Fully editable in Adobe Illustrator and Photoshop.',
      imageUrl: 'https://via.placeholder.com/300x200',
      previewUrl: 'https://via.placeholder.com/800x600',
      fileUrl: '/downloads/logo-templates.zip',
      price: 19.99,
      category: 'graphic',
      tags: ['logo', 'branding', 'templates', 'illustrator', 'photoshop'],
      featured: false,
      downloadCount: 198,
      rating: 4.5,
      reviewCount: 42,
      dateAdded: '2025-04-25',
      creator: {
        id: 'creator-4',
        name: 'Brand Identity Pro',
        avatar: 'https://via.placeholder.com/40x40'
      }
    }
  ]);
  
  const [activeTab, setActiveTab] = useState('products');
  const [editingProduct, setEditingProduct] = useState<DigitalProduct | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  
  const handleShowHelp = () => {
    showHelp("The Content Marketplace allows you to manage digital products for sale, track sales and revenue, and manage customer purchases.");
  };
  
  const handleEditProduct = (product: DigitalProduct) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };
  
  const handleSaveProduct = (updatedProduct: DigitalProduct) => {
    setProducts(products.map(product => 
      product.id === updatedProduct.id ? updatedProduct : product
    ));
    setShowEditModal(false);
  };
  
  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(product => product.id !== productId));
  };
  
  const handleCreateProduct = () => {
    const newProduct: DigitalProduct = {
      id: `prod-${Date.now()}`,
      title: 'New Digital Product',
      description: 'Product description',
      imageUrl: 'https://via.placeholder.com/300x200',
      fileUrl: '/downloads/new-product.zip',
      price: 19.99,
      category: 'other',
      tags: [],
      featured: false,
      downloadCount: 0,
      rating: 0,
      reviewCount: 0,
      dateAdded: new Date().toISOString().split('T')[0],
      creator: {
        id: 'creator-1',
        name: 'MySocialSpark',
        avatar: 'https://via.placeholder.com/40x40'
      }
    };
    
    setEditingProduct(newProduct);
    setShowEditModal(true);
  };
  
  // Filter products based on search query and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'featured':
        return a.featured === b.featured ? 0 : a.featured ? -1 : 1;
      case 'newest':
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      case 'price-low':
        return (a.discountPrice || a.price) - (b.discountPrice || b.price);
      case 'price-high':
        return (b.discountPrice || b.price) - (a.discountPrice || a.price);
      case 'popular':
        return b.downloadCount - a.downloadCount;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });
  
  // Calculate total revenue
  const totalRevenue = products.reduce((sum, product) => sum + (product.downloadCount * (product.discountPrice || product.price)), 0);
  const totalDownloads = products.reduce((sum, product) => sum + product.downloadCount, 0);
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <h3 className="text-xl font-semibold">Content Marketplace</h3>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
        <button 
          className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors"
          onClick={handleCreateProduct}
        >
          <i className="fas fa-plus mr-2"></i> Add New Product
        </button>
      </div>
      
      <div className="mb-6 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'products' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('products')}
          >
            Products
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'sales' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('sales')}
          >
            Sales & Revenue
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'customers' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('customers')}
          >
            Customers
          </button>
          <button
            className={`px-4 py-3 font-medium ${activeTab === 'settings' ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>
        
        {activeTab === 'products' && (
          <div className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] w-full md:w-64"
                  />
                  <i className="fas fa-search absolute left-3 top-2.5 text-gray-400 text-sm"></i>
                </div>
                
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-md text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                >
                  <option value="all">All Categories</option>
                  <option value="template">Templates</option>
                  <option value="graphic">Graphics</option>
                  <option value="preset">Presets</option>
                  <option value="audio">Audio</option>
                  <option value="video">Video</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="flex items-center">
                <span className="text-sm text-gray-500 mr-2">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <div key={product.id} className="border rounded-lg overflow-hidden bg-white">
                  <div className="relative h-40 bg-gray-200">
                    <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                    {product.featured && (
                      <div className="absolute top-0 left-0 bg-[#8A4FFF] text-white text-xs font-bold px-3 py-1 rounded-br-lg">
                        Featured
                      </div>
                    )}
                    {product.discountPrice && (
                      <div className="absolute top-0 right-0 bg-[#FF6B6B] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                        Sale
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center mb-2">
                      <img src={product.creator.avatar} alt={product.creator.name} className="w-6 h-6 rounded-full mr-2" />
                      <span className="text-xs text-gray-500">{product.creator.name}</span>
                    </div>
                    
                    <h4 className="font-medium text-lg mb-1">{product.title}</h4>
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="flex items-center mr-3">
                          <i className="fas fa-star text-yellow-400 mr-1 text-xs"></i>
                          <span className="text-sm">{product.rating.toFixed(1)}</span>
                          <span className="text-xs text-gray-500 ml-1">({product.reviewCount})</span>
                        </div>
                        <div className="flex items-center">
                          <i className="fas fa-download text-gray-400 mr-1 text-xs"></i>
                          <span className="text-sm">{product.downloadCount}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        {product.discountPrice ? (
                          <>
                            <span className="text-sm text-gray-500 line-through mr-1">${product.price.toFixed(2)}</span>
                            <span className="font-bold text-[#8A4FFF]">${product.discountPrice.toFixed(2)}</span>
                          </>
                        ) : (
                          <span className="font-bold text-[#8A4FFF]">${product.price.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap">
                        {product.tags.slice(0, 2).map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                            {tag}
                          </span>
                        ))}
                        {product.tags.length > 2 && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                            +{product.tags.length - 2}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex">
                        <button 
                          className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2"
                          onClick={() => handleEditProduct(product)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="text-red-500 hover:text-red-700"
                          onClick={() => handleDeleteProduct(product.id)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-5xl text-gray-300 mb-4">
                  <i className="fas fa-box-open"></i>
                </div>
                <h4 className="text-xl font-medium text-gray-500 mb-2">No products found</h4>
                <p className="text-gray-400">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'sales' && (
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
                  <span className="text-green-300">↑ 15%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#00C2A3] to-[#00A389] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-download text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Total Downloads</p>
                    <h4 className="text-2xl font-bold">{totalDownloads}</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 8%</span> from last month
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-[#FF6B6B] to-[#EE5253] text-white rounded-lg p-4">
                <div className="flex items-center">
                  <div className="rounded-full bg-white bg-opacity-20 p-3 mr-4">
                    <i className="fas fa-shopping-cart text-xl"></i>
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Conversion Rate</p>
                    <h4 className="text-2xl font-bold">4.8%</h4>
                  </div>
                </div>
                <div className="mt-2 text-sm opacity-80">
                  <span className="text-green-300">↑ 0.5%</span> from last month
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">Revenue by Product</h4>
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
                    {products.map((product) => {
                      const productRevenue = product.downloadCount * (product.discountPrice || product.price);
                      const percentage = (productRevenue / totalRevenue) * 100;
                      
                      return (
                        <div key={product.id} className="mb-4">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">{product.title}</span>
                            <span className="text-sm text-gray-500">${productRevenue.toFixed(2)} ({percentage.toFixed(0)}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-[#8A4FFF] h-2 rounded-full" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                    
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
                <h4 className="font-medium">Recent Sales</h4>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Product
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 26, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center">
                            <span className="font-medium text-xs">JD</span>
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">John Doe</div>
                            <div className="text-xs text-gray-500">john.doe@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">Social Media Post Templates Bundle</div>
                        <div className="text-xs text-gray-500">Template</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $19.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 25, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-[#00C2A3] text-white flex items-center justify-center">
                            <span className="font-medium text-xs">JS</span>
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">Jane Smith</div>
                            <div className="text-xs text-gray-500">jane.smith@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">Royalty-Free Background Music Collection</div>
                        <div className="text-xs text-gray-500">Audio</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $19.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 24, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-[#FF6B6B] text-white flex items-center justify-center">
                            <span className="font-medium text-xs">RJ</span>
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">Robert Johnson</div>
                            <div className="text-xs text-gray-500">robert.j@example.com</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">Video Editing Presets Pack</div>
                        <div className="text-xs text-gray-500">Preset</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $39.99
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Completed
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'customers' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">Customer Overview</h4>
                <select className="border border-gray-300 rounded-md text-sm px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                  <option value="all">All Time</option>
                </select>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="rounded-full bg-[#E9E0FF] p-3 mr-4 text-[#8A4FFF]">
                        <i className="fas fa-users text-xl"></i>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Customers</p>
                        <h4 className="text-xl font-bold">248</h4>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="rounded-full bg-[#E9E0FF] p-3 mr-4 text-[#8A4FFF]">
                        <i className="fas fa-user-plus text-xl"></i>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">New Customers</p>
                        <h4 className="text-xl font-bold">32</h4>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="rounded-full bg-[#E9E0FF] p-3 mr-4 text-[#8A4FFF]">
                        <i className="fas fa-dollar-sign text-xl"></i>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Avg. Purchase Value</p>
                        <h4 className="text-xl font-bold">$24.85</h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h4 className="font-medium">Customer List</h4>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="pl-8 pr-4 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                  <i className="fas fa-search absolute left-3 top-2 text-gray-400 text-sm"></i>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Purchases
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Total Spent
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Purchase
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        5
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $124.95
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 26, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0]">
                          <i className="fas fa-envelope"></i>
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        3
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $79.97
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 25, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0]">
                          <i className="fas fa-envelope"></i>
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        2
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        $59.98
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        May 24, 2025
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0]">
                          <i className="fas fa-envelope"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  Showing 3 of 248 customers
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
        
        {activeTab === 'settings' && (
          <div className="p-6">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="font-medium">Marketplace Settings</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Marketplace Name
                    </label>
                    <input
                      type="text"
                      value="MySocialSpark Marketplace"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Default Currency
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
                      <option value="USD">USD - US Dollar</option>
                      <option value="EUR">EUR - Euro</option>
                      <option value="GBP">GBP - British Pound</option>
                      <option value="CAD">CAD - Canadian Dollar</option>
                      <option value="AUD">AUD - Australian Dollar</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Commission Rate (%)
                    </label>
                    <input
                      type="number"
                      value="10"
                      min="0"
                      max="100"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Commission percentage for third-party creators
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      File Size Limit (MB)
                    </label>
                    <input
                      type="number"
                      value="500"
                      min="1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Maximum file size for uploaded products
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
                      <span className="ml-2 text-sm text-gray-700">Allow third-party creators to sell products</span>
                    </label>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Require product approval before listing</span>
                    </label>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Enable product reviews and ratings</span>
                    </label>
                  </div>
                  
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                        checked
                      />
                      <span className="ml-2 text-sm text-gray-700">Send email notifications for new sales</span>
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
                <h4 className="font-medium">Product Categories</h4>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="font-medium">Manage Categories</h5>
                    <button className="text-sm text-[#8A4FFF] hover:text-[#7A3DE0]">
                      <i className="fas fa-plus mr-1"></i> Add Category
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-file-image text-[#8A4FFF] mr-3"></i>
                        <span>Templates</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">42 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-palette text-[#8A4FFF] mr-3"></i>
                        <span>Graphics</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">28 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-sliders-h text-[#8A4FFF] mr-3"></i>
                        <span>Presets</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">15 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-music text-[#8A4FFF] mr-3"></i>
                        <span>Audio</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">23 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-video text-[#8A4FFF] mr-3"></i>
                        <span>Video</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">12 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <i className="fas fa-box text-[#8A4FFF] mr-3"></i>
                        <span>Other</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-4">8 products</span>
                        <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-2">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-red-500 hover:text-red-700">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {showEditModal && editingProduct && (
        <ProductEditModal
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => setShowEditModal(false)}
          isNew={!products.some(product => product.id === editingProduct.id)}
        />
      )}
    </div>
  );
}

interface ProductEditModalProps {
  product: DigitalProduct;
  onSave: (product: DigitalProduct) => void;
  onCancel: () => void;
  isNew: boolean;
}

function ProductEditModal({ product, onSave, onCancel, isNew }: ProductEditModalProps) {
  const [formData, setFormData] = useState<DigitalProduct>({...product});
  const [newTag, setNewTag] = useState('');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({
        ...formData,
        [name]: checked
      });
    } else if (name === 'price' || name === 'discountPrice') {
      setFormData({
        ...formData,
        [name]: parseFloat(value) || 0
      });
    } else if (name === 'category') {
      setFormData({
        ...formData,
        [name]: value as DigitalProduct['category']
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };
  
  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()]
      });
      setNewTag('');
    }
  };
  
  const handleRemoveTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(t => t !== tag)
    });
  };
  
  const handleToggleFeatured = () => {
    setFormData({
      ...formData,
      featured: !formData.featured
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
          <h3 className="text-lg font-medium">{isNew ? 'Add New Product' : 'Edit Product'}</h3>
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
                Product Title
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
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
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
              <p className="text-xs text-gray-500 mt-1">
                Main product thumbnail image
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preview URL
              </label>
              <input
                type="url"
                name="previewUrl"
                value={formData.previewUrl || ''}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              />
              <p className="text-xs text-gray-500 mt-1">
                Optional larger preview image
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                File URL
              </label>
              <input
                type="text"
                name="fileUrl"
                value={formData.fileUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Path to downloadable file
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              >
                <option value="template">Template</option>
                <option value="graphic">Graphic</option>
                <option value="preset">Preset</option>
                <option value="audio">Audio</option>
                <option value="video">Video</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price ($)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount Price ($)
              </label>
              <input
                type="number"
                name="discountPrice"
                value={formData.discountPrice || ''}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
              />
              <p className="text-xs text-gray-500 mt-1">
                Optional sale price (leave empty for no discount)
              </p>
            </div>
            
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={handleToggleFeatured}
                  className="rounded text-[#8A4FFF] focus:ring-[#8A4FFF]"
                />
                <label htmlFor="featured" className="ml-2 text-sm text-gray-700">
                  Featured product (shown prominently in marketplace)
                </label>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tags
              </label>
              <div className="flex flex-wrap mb-2">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#E9E0FF] text-[#8A4FFF] mr-2 mb-2">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 text-[#8A4FFF] hover:text-[#7A3DE0]"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag"
                  className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-r-md hover:bg-[#7A3DE0]"
                >
                  Add
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Press Enter or click Add to add a tag
              </p>
            </div>
            
            {!isNew && (
              <>
                <div className="md:col-span-2 border-t border-gray-200 pt-4">
                  <h4 className="font-medium mb-4">Performance Metrics</h4>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Download Count
                  </label>
                  <input
                    type="number"
                    name="downloadCount"
                    value={formData.downloadCount}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rating (0-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Review Count
                  </label>
                  <input
                    type="number"
                    name="reviewCount"
                    value={formData.reviewCount}
                    onChange={handleChange}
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
              {isNew ? 'Create Product' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
