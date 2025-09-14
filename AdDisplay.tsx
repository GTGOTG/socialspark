import { useAds } from '../../context/AdContext';

interface AdDisplayProps {
  pageName: string;
  placement: 'top' | 'bottom' | 'sidebar' | 'inline';
}

export default function AdDisplay({ pageName, placement }: AdDisplayProps) {
  const { getAdsForPage } = useAds();
  const ads = getAdsForPage(pageName, placement);
  
  if (ads.length === 0) return null;
  
  // For simplicity, we'll just display the first matching ad
  const ad = ads[0];
  
  return (
    <div className={`ad-container ad-${placement} my-4 rounded-lg overflow-hidden border border-gray-200 shadow-sm`}>
      <a 
        href={ad.linkUrl} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block hover:opacity-95 transition-opacity"
      >
        <div className="relative">
          {ad.imageUrl ? (
            <div className="relative">
              <img 
                src={ad.imageUrl} 
                alt={ad.title} 
                className={`w-full object-cover ${placement === 'sidebar' ? 'h-40' : 'h-auto'}`}
              />
              <div className="absolute top-2 right-2 bg-gray-800 bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                Ad
              </div>
            </div>
          ) : (
            <div className={`bg-gradient-to-r from-[#8A4FFF] to-[#7A3DE0] ${placement === 'sidebar' ? 'h-40' : 'h-24'} flex items-center justify-center`}>
              <div className="absolute top-2 right-2 bg-gray-800 bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                Ad
              </div>
            </div>
          )}
          
          <div className="p-4 bg-white">
            <h3 className="font-semibold text-[#8A4FFF]">{ad.title}</h3>
            {ad.description && (
              <p className="text-sm text-gray-600 mt-1">{ad.description}</p>
            )}
          </div>
        </div>
      </a>
    </div>
  );
}
