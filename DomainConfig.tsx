import { useState, useEffect } from 'react';
import { PaymentDetails } from '../payment/PaymentProcessing';

interface DomainConfigProps {
  showHelp: (content: string) => void;
}

export default function DomainConfig({ showHelp }: DomainConfigProps) {
  const [domain, setDomain] = useState('mysocialspark.social');
  const [isConfiguring, setIsConfiguring] = useState(false);
  const [configStatus, setConfigStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [dnsRecords, setDnsRecords] = useState([
    { type: 'A', name: '@', value: '123.45.67.89', ttl: '3600' },
    { type: 'CNAME', name: 'www', value: 'mysocialspark.social', ttl: '3600' },
    { type: 'MX', name: '@', value: 'mail.mysocialspark.social', ttl: '3600', priority: '10' },
    { type: 'TXT', name: '@', value: 'v=spf1 include:_spf.mysocialspark.social ~all', ttl: '3600' }
  ]);
  
  const handleShowHelp = () => {
    showHelp("The Domain Configuration panel allows you to connect your custom domain to MySocialSpark and manage DNS settings.");
  };
  
  const handleUpdateDomain = () => {
    setIsConfiguring(true);
    setStatusMessage('Updating domain configuration...');
    
    // Simulate API call to update domain
    setTimeout(() => {
      setIsConfiguring(false);
      setConfigStatus('success');
      setStatusMessage('Domain configuration updated successfully!');
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setConfigStatus('idle');
        setStatusMessage('');
      }, 5000);
    }, 2000);
  };
  
  const handleVerifyDomain = () => {
    setIsConfiguring(true);
    setStatusMessage('Verifying domain configuration...');
    
    // Simulate API call to verify domain
    setTimeout(() => {
      setIsConfiguring(false);
      setConfigStatus('success');
      setStatusMessage('Domain verified successfully! MySocialSpark is now accessible at ' + domain);
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setConfigStatus('idle');
        setStatusMessage('');
      }, 5000);
    }, 2000);
  };
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <h3 className="text-xl font-semibold">Domain Configuration</h3>
          <button 
            className="ml-2 w-6 h-6 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
      </div>
      
      <div className="mb-6 bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h4 className="font-medium">Custom Domain</h4>
        </div>
        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Domain Name
            </label>
            <div className="flex">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="flex-grow px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]"
                placeholder="yourdomain.com"
              />
              <button 
                className="px-4 py-2 bg-[#8A4FFF] text-white rounded-r-md hover:bg-[#7A3DE0] transition-colors"
                onClick={handleUpdateDomain}
                disabled={isConfiguring}
              >
                {isConfiguring ? 'Updating...' : 'Update'}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Enter your custom domain name without 'http://' or 'https://'
            </p>
          </div>
          
          {configStatus !== 'idle' && (
            <div className={`mb-4 p-3 rounded-md text-sm ${
              configStatus === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {statusMessage}
            </div>
          )}
          
          <div className="mb-6">
            <h5 className="font-medium mb-3">DNS Configuration</h5>
            <p className="text-sm text-gray-600 mb-4">
              To connect your domain to MySocialSpark, add the following DNS records at your domain registrar:
            </p>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Value
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      TTL
                    </th>
                    {dnsRecords.some(record => 'priority' in record) && (
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Priority
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dnsRecords.map((record, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {record.type}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {record.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {record.value}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {record.ttl}
                      </td>
                      {'priority' in record && (
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {record.priority}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mb-6">
            <h5 className="font-medium mb-3">SSL Certificate</h5>
            <p className="text-sm text-gray-600 mb-4">
              MySocialSpark automatically provisions and renews SSL certificates for your domain.
              Once your DNS records are properly configured, we'll issue a certificate to enable HTTPS.
            </p>
            
            <div className="flex items-center p-3 bg-green-50 text-green-700 rounded-md">
              <i className="fas fa-shield-alt mr-2"></i>
              <span className="text-sm">SSL certificate is active for {domain}</span>
            </div>
          </div>
          
          <div>
            <button 
              className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors"
              onClick={handleVerifyDomain}
              disabled={isConfiguring}
            >
              {isConfiguring ? 'Verifying...' : 'Verify Domain Configuration'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h4 className="font-medium">Domain Settings</h4>
        </div>
        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Primary Domain
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF]">
              <option value="mysocialspark.social">mysocialspark.social</option>
              <option value="www.mysocialspark.social">www.mysocialspark.social</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Select which domain version should be the primary URL for your site
            </p>
          </div>
          
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-medium">Redirects</h5>
              <button className="text-sm text-[#8A4FFF] hover:text-[#7A3DE0]">
                <i className="fas fa-plus mr-1"></i> Add Redirect
              </button>
            </div>
            
            <div className="border rounded-md overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b text-sm font-medium">
                Active Redirects
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between p-3 border rounded-md mb-2">
                  <div>
                    <div className="text-sm font-medium">www.mysocialspark.social → mysocialspark.social</div>
                    <div className="text-xs text-gray-500">301 Permanent Redirect</div>
                  </div>
                  <div>
                    <button className="text-gray-400 hover:text-gray-600 mr-2">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="text-red-400 hover:text-red-600">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <div className="text-sm font-medium">mysocialspark.social/blog → mysocialspark.social/articles</div>
                    <div className="text-xs text-gray-500">302 Temporary Redirect</div>
                  </div>
                  <div>
                    <button className="text-gray-400 hover:text-gray-600 mr-2">
                      <i className="fas fa-edit"></i>
                    </button>
                    <button className="text-red-400 hover:text-red-600">
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <button className="py-2 px-4 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] transition-colors">
              Save Domain Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
