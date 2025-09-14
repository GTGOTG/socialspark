import { ReactNode } from 'react';
import AdDisplay from '../ads/AdDisplay';

interface PageLayoutProps {
  children: ReactNode;
  pageName: string;
}

export default function PageLayout({ children, pageName }: PageLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Ad */}
      <div className="w-full max-w-7xl mx-auto px-4">
        <AdDisplay pageName={pageName} placement="top" />
      </div>
      
      <div className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto px-4 py-4">
        {/* Main Content */}
        <div className="flex-grow">
          {children}
        </div>
        
        {/* Sidebar Ad */}
        <div className="md:w-64 mt-6 md:mt-0 md:ml-6">
          <AdDisplay pageName={pageName} placement="sidebar" />
        </div>
      </div>
      
      {/* Bottom Ad */}
      <div className="w-full max-w-7xl mx-auto px-4 mb-6">
        <AdDisplay pageName={pageName} placement="bottom" />
      </div>
    </div>
  );
}
