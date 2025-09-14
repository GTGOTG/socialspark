import { useState } from 'react';

interface ExportOptionsProps {
  showHelp: (content: string) => void;
}

export default function ExportOptions({ showHelp }: ExportOptionsProps) {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [showExportModal, setShowExportModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportName, setExportName] = useState('My Content');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  
  const exportFormats = [
    { id: 'pdf', name: 'PDF Document', icon: 'fas fa-file-pdf', color: '#FF5733' },
    { id: 'excel', name: 'Excel Spreadsheet', icon: 'fas fa-file-excel', color: '#1D6F42' },
    { id: 'gdocs', name: 'Google Docs', icon: 'fas fa-file-alt', color: '#4285F4' },
    { id: 'gsheets', name: 'Google Sheets', icon: 'fas fa-file-excel', color: '#0F9D58' },
    { id: 'jpg', name: 'JPG Image', icon: 'fas fa-file-image', color: '#FFB400' },
    { id: 'png', name: 'PNG Image', icon: 'fas fa-file-image', color: '#7D4CDB' },
    { id: 'ppt', name: 'PowerPoint', icon: 'fas fa-file-powerpoint', color: '#D24726' },
    { id: 'csv', name: 'CSV File', icon: 'fas fa-file-csv', color: '#5F6368' },
    { id: 'html', name: 'HTML File', icon: 'fas fa-file-code', color: '#E34F26' },
    { id: 'txt', name: 'Text File', icon: 'fas fa-file-alt', color: '#333333' }
  ];

  const handleExport = () => {
    setShowExportModal(true);
  };

  const handleExportConfirm = () => {
    setIsExporting(true);
    
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false);
      setShowExportModal(false);
      setShowSuccessMessage(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    }, 2000);
  };

  const handleShowHelp = () => {
    showHelp("Export your content in various formats for different purposes. Choose PDF for high-quality documents, Excel or Google Sheets for data, or image formats for social media. All exports can be saved to your computer or mobile device.");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-[#8A4FFF] text-white flex items-center justify-center mr-3">
            <i className="fas fa-file-export"></i>
          </div>
          <div>
            <h2 className="text-xl font-bold">Export & Download</h2>
            <p className="text-sm text-gray-600">Save your content in multiple formats</p>
          </div>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-sm"></i>
          </button>
        </div>
        
        <button 
          className="btn btn-primary py-2 px-4 flex items-center"
          onClick={handleExport}
        >
          <i className="fas fa-download mr-2"></i> Export Content
        </button>
      </div>
      
      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Available Export Formats</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {exportFormats.map((format) => (
              <div 
                key={format.id}
                className={`border rounded-lg p-4 text-center cursor-pointer transition-all hover:shadow-md ${selectedFormat === format.id ? 'border-[#8A4FFF] bg-[#8A4FFF10]' : 'border-gray-200'}`}
                onClick={() => setSelectedFormat(format.id)}
              >
                <div 
                  className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center" 
                  style={{ backgroundColor: `${format.color}20`, color: format.color }}
                >
                  <i className={`${format.icon} text-xl`}></i>
                </div>
                <div className="font-medium text-sm">{format.name}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Quick Export</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="flex-1 mb-4 md:mb-0">
                <p className="text-gray-700">
                  Quickly export your current content to your preferred format.
                </p>
              </div>
              <div className="flex space-x-2">
                <select 
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                >
                  {exportFormats.map((format) => (
                    <option key={format.id} value={format.id}>{format.name}</option>
                  ))}
                </select>
                <button 
                  className="btn btn-primary py-2 px-4"
                  onClick={handleExport}
                >
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Recent Exports</h3>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Format
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Size
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <i className="fas fa-file-pdf text-[#FF5733] mr-3"></i>
                      <span className="font-medium">Monthly Content Plan</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    PDF Document
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Today, 10:23 AM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    2.4 MB
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                      <i className="fas fa-download"></i>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <i className="fas fa-file-excel text-[#1D6F42] mr-3"></i>
                      <span className="font-medium">Social Media Analytics</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Excel Spreadsheet
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Yesterday, 3:45 PM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    1.8 MB
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                      <i className="fas fa-download"></i>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <i className="fas fa-file-image text-[#FFB400] mr-3"></i>
                      <span className="font-medium">Brand Logo Collection</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    JPG Image
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    May 24, 2025
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    4.2 MB
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-[#8A4FFF] hover:text-[#7A3DE0] mr-3">
                      <i className="fas fa-download"></i>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Export Settings</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Default Export Format
                </label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  value={selectedFormat}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                >
                  {exportFormats.map((format) => (
                    <option key={format.id} value={format.id}>{format.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Export Quality
                </label>
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 mr-2">Low</span>
                  <input 
                    type="range" 
                    min="1" 
                    max="3" 
                    defaultValue="2" 
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm text-gray-500 ml-2">High</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" id="include-metadata" defaultChecked />
                  <label htmlFor="include-metadata" className="ml-2 text-sm text-gray-700">Include metadata</label>
                </div>
                
                <div className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" id="mobile-optimize" defaultChecked />
                  <label htmlFor="mobile-optimize" className="ml-2 text-sm text-gray-700">Optimize for mobile</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="p-4 flex items-center border-b border-gray-200">
              <div 
                className="w-8 h-8 rounded-full mr-3 flex items-center justify-center" 
                style={{ 
                  backgroundColor: `${exportFormats.find(f => f.id === selectedFormat)?.color}20`, 
                  color: exportFormats.find(f => f.id === selectedFormat)?.color 
                }}
              >
                <i className={`${exportFormats.find(f => f.id === selectedFormat)?.icon}`}></i>
              </div>
              <h3 className="text-lg font-semibold">Export as {exportFormats.find(f => f.id === selectedFormat)?.name}</h3>
              <button 
                className="ml-auto text-gray-500 hover:text-gray-700"
                onClick={() => setShowExportModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File Name
                </label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                  value={exportName}
                  onChange={(e) => setExportName(e.target.value)}
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Export Options
                </label>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" id="export-images" defaultChecked />
                    <label htmlFor="export-images" className="ml-2 text-sm text-gray-700">Include images</label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" id="export-comments" defaultChecked />
                    <label htmlFor="export-comments" className="ml-2 text-sm text-gray-700">Include comments</label>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="form-checkbox h-5 w-5 text-[#8A4FFF]" id="export-analytics" />
                    <label htmlFor="export-analytics" className="ml-2 text-sm text-gray-700">Include analytics data</label>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Export Destination
                </label>
                <div className="flex space-x-2">
                  <button className="flex-1 py-2 px-3 bg-[#8A4FFF10] border border-[#8A4FFF] text-[#8A4FFF] rounded-md flex items-center justify-center">
                    <i className="fas fa-desktop mr-2"></i> Computer
                  </button>
                  <button className="flex-1 py-2 px-3 bg-white border border-gray-300 text-gray-700 rounded-md flex items-center justify-center">
                    <i className="fas fa-mobile-alt mr-2"></i> Mobile
                  </button>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  onClick={() => setShowExportModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="px-4 py-2 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] flex items-center"
                  onClick={handleExportConfirm}
                  disabled={isExporting}
                >
                  {isExporting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Exporting...
                    </>
                  ) : (
                    <>Export</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed bottom-4 right-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow-md z-50 flex items-center">
          <i className="fas fa-check-circle mr-3 text-green-500"></i>
          <div>
            <p className="font-medium">Export Successful!</p>
            <p className="text-sm">Your content has been exported as {exportFormats.find(f => f.id === selectedFormat)?.name}</p>
          </div>
          <button 
            className="ml-4 text-green-500 hover:text-green-700"
            onClick={() => setShowSuccessMessage(false)}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}
    </div>
  );
}
