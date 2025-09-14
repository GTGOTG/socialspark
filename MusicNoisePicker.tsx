import { useState } from 'react';
import { FaMusic, FaVolumeUp, FaPlay, FaPause, FaStop, FaDownload } from 'react-icons/fa';

interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  category: string;
  duration: string;
  url: string;
  imageUrl: string;
  tags: string[];
}

interface SoundEffect {
  id: string;
  title: string;
  category: string;
  duration: string;
  url: string;
  tags: string[];
}

interface MusicNoisePickerProps {
  onSelectTrack: (track: MusicTrack | SoundEffect) => void;
  isPremium: boolean;
}

export default function MusicNoisePicker({ onSelectTrack, isPremium }: MusicNoisePickerProps) {
  const [activeTab, setActiveTab] = useState<'music' | 'sound'>('music');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  
  // Sample music tracks (in a real app, these would come from an API)
  const musicTracks: MusicTrack[] = [
    {
      id: 'music-1',
      title: 'Upbeat Summer',
      artist: 'AudioCraft Studios',
      category: 'Upbeat',
      duration: '2:45',
      url: '/assets/audio/music/upbeat-summer.mp3',
      imageUrl: '/assets/images/music/upbeat-summer.jpg',
      tags: ['upbeat', 'summer', 'positive', 'energetic']
    },
    {
      id: 'music-2',
      title: 'Ambient Reflection',
      artist: 'SoundScape',
      category: 'Ambient',
      duration: '3:12',
      url: '/assets/audio/music/ambient-reflection.mp3',
      imageUrl: '/assets/images/music/ambient-reflection.jpg',
      tags: ['ambient', 'calm', 'relaxing', 'background']
    },
    {
      id: 'music-3',
      title: 'Corporate Success',
      artist: 'Business Beats',
      category: 'Corporate',
      duration: '2:30',
      url: '/assets/audio/music/corporate-success.mp3',
      imageUrl: '/assets/images/music/corporate-success.jpg',
      tags: ['corporate', 'business', 'professional', 'motivational']
    },
    {
      id: 'music-4',
      title: 'Epic Cinematic',
      artist: 'Film Score Productions',
      category: 'Cinematic',
      duration: '3:45',
      url: '/assets/audio/music/epic-cinematic.mp3',
      imageUrl: '/assets/images/music/epic-cinematic.jpg',
      tags: ['cinematic', 'epic', 'dramatic', 'trailer']
    },
    {
      id: 'music-5',
      title: 'Acoustic Morning',
      artist: 'Indie Acoustics',
      category: 'Acoustic',
      duration: '2:55',
      url: '/assets/audio/music/acoustic-morning.mp3',
      imageUrl: '/assets/images/music/acoustic-morning.jpg',
      tags: ['acoustic', 'guitar', 'folk', 'indie']
    }
  ];
  
  // Premium music tracks (only available for Pro plan)
  const premiumMusicTracks: MusicTrack[] = [
    {
      id: 'premium-music-1',
      title: 'Electronic Pulse',
      artist: 'Digital Waves',
      category: 'Electronic',
      duration: '3:20',
      url: '/assets/audio/music/premium/electronic-pulse.mp3',
      imageUrl: '/assets/images/music/premium/electronic-pulse.jpg',
      tags: ['electronic', 'dance', 'energetic', 'modern']
    },
    {
      id: 'premium-music-2',
      title: 'Jazz Cafe',
      artist: 'Smooth Jazz Ensemble',
      category: 'Jazz',
      duration: '4:10',
      url: '/assets/audio/music/premium/jazz-cafe.mp3',
      imageUrl: '/assets/images/music/premium/jazz-cafe.jpg',
      tags: ['jazz', 'smooth', 'cafe', 'relaxing']
    },
    {
      id: 'premium-music-3',
      title: 'Hip Hop Groove',
      artist: 'Urban Beats',
      category: 'Hip Hop',
      duration: '2:50',
      url: '/assets/audio/music/premium/hip-hop-groove.mp3',
      imageUrl: '/assets/images/music/premium/hip-hop-groove.jpg',
      tags: ['hip hop', 'urban', 'groove', 'beats']
    }
  ];
  
  // Sample sound effects
  const soundEffects: SoundEffect[] = [
    {
      id: 'sound-1',
      title: 'Notification Chime',
      category: 'UI Sounds',
      duration: '0:02',
      url: '/assets/audio/sounds/notification-chime.mp3',
      tags: ['notification', 'chime', 'alert', 'ui']
    },
    {
      id: 'sound-2',
      title: 'Success Jingle',
      category: 'UI Sounds',
      duration: '0:03',
      url: '/assets/audio/sounds/success-jingle.mp3',
      tags: ['success', 'jingle', 'achievement', 'positive']
    },
    {
      id: 'sound-3',
      title: 'Camera Shutter',
      category: 'Effects',
      duration: '0:01',
      url: '/assets/audio/sounds/camera-shutter.mp3',
      tags: ['camera', 'shutter', 'photo', 'click']
    },
    {
      id: 'sound-4',
      title: 'Crowd Cheering',
      category: 'Ambience',
      duration: '0:05',
      url: '/assets/audio/sounds/crowd-cheering.mp3',
      tags: ['crowd', 'cheering', 'applause', 'celebration']
    },
    {
      id: 'sound-5',
      title: 'Typing Keyboard',
      category: 'Office',
      duration: '0:04',
      url: '/assets/audio/sounds/typing-keyboard.mp3',
      tags: ['typing', 'keyboard', 'office', 'work']
    }
  ];
  
  // Premium sound effects (only available for Pro plan)
  const premiumSoundEffects: SoundEffect[] = [
    {
      id: 'premium-sound-1',
      title: 'Cinematic Impact',
      category: 'Cinematic',
      duration: '0:04',
      url: '/assets/audio/sounds/premium/cinematic-impact.mp3',
      tags: ['cinematic', 'impact', 'dramatic', 'trailer']
    },
    {
      id: 'premium-sound-2',
      title: 'Futuristic UI',
      category: 'UI Sounds',
      duration: '0:02',
      url: '/assets/audio/sounds/premium/futuristic-ui.mp3',
      tags: ['futuristic', 'ui', 'technology', 'sci-fi']
    },
    {
      id: 'premium-sound-3',
      title: 'Nature Ambience',
      category: 'Ambience',
      duration: '0:10',
      url: '/assets/audio/sounds/premium/nature-ambience.mp3',
      tags: ['nature', 'ambience', 'forest', 'birds']
    }
  ];
  
  // Combine regular and premium tracks based on user's plan
  const allMusicTracks = isPremium 
    ? [...musicTracks, ...premiumMusicTracks]
    : musicTracks;
    
  const allSoundEffects = isPremium
    ? [...soundEffects, ...premiumSoundEffects]
    : soundEffects;
  
  // Get unique categories for filtering
  const musicCategories = ['all', ...new Set(allMusicTracks.map(track => track.category))];
  const soundCategories = ['all', ...new Set(allSoundEffects.map(effect => effect.category))];
  
  // Filter tracks based on search query and category
  const filteredMusic = allMusicTracks.filter(track => {
    const matchesSearch = 
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || track.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  const filteredSounds = allSoundEffects.filter(sound => {
    const matchesSearch = 
      sound.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sound.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || sound.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  // Handle playing audio preview
  const handlePlayPreview = (track: MusicTrack | SoundEffect) => {
    if (playingTrackId === track.id) {
      // If the same track is clicked, pause/resume
      if (audioElement?.paused) {
        audioElement.play();
      } else {
        audioElement?.pause();
      }
    } else {
      // Stop current audio if playing
      if (audioElement) {
        audioElement.pause();
        audioElement.currentTime = 0;
      }
      
      // Play new track
      const audio = new Audio(track.url);
      audio.addEventListener('ended', () => {
        setPlayingTrackId(null);
      });
      audio.play();
      setAudioElement(audio);
      setPlayingTrackId(track.id);
    }
  };
  
  // Handle stopping audio preview
  const handleStopPreview = () => {
    if (audioElement) {
      audioElement.pause();
      audioElement.currentTime = 0;
      setPlayingTrackId(null);
    }
  };
  
  // Handle selecting a track
  const handleSelectTrack = (track: MusicTrack | SoundEffect) => {
    handleStopPreview();
    onSelectTrack(track);
  };
  
  return (
    <div className="music-noise-picker">
      <div className="mb-6">
        <div className="flex border-b border-gray-200">
          <button
            className={`py-2 px-4 font-medium text-sm ${
              activeTab === 'music'
                ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => {
              setActiveTab('music');
              setSelectedCategory('all');
              handleStopPreview();
            }}
          >
            <FaMusic className="inline mr-2" />
            Music
          </button>
          <button
            className={`py-2 px-4 font-medium text-sm ${
              activeTab === 'sound'
                ? 'text-[#8A4FFF] border-b-2 border-[#8A4FFF]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => {
              setActiveTab('sound');
              setSelectedCategory('all');
              handleStopPreview();
            }}
          >
            <FaVolumeUp className="inline mr-2" />
            Sound Effects
          </button>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 space-y-4 md:space-y-0">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder={`Search ${activeTab === 'music' ? 'music' : 'sound effects'}...`}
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
            {activeTab === 'music' 
              ? musicCategories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))
              : soundCategories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))
            }
          </select>
        </div>
        
        {playingTrackId && (
          <button
            className="py-1 px-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors text-sm"
            onClick={handleStopPreview}
          >
            <FaStop className="inline mr-1" /> Stop Preview
          </button>
        )}
      </div>
      
      {activeTab === 'music' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMusic.map((track) => {
            const isPremiumTrack = premiumMusicTracks.some(pt => pt.id === track.id);
            const isPlaying = playingTrackId === track.id;
            
            return (
              <div 
                key={track.id}
                className={`border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow ${
                  isPremiumTrack && !isPremium ? 'opacity-60' : ''
                }`}
              >
                <div className="relative h-32 bg-gray-200">
                  <img src={track.imageUrl} alt={track.title} className="w-full h-full object-cover" />
                  {isPremiumTrack && (
                    <div className="absolute top-0 right-0 bg-[#8A4FFF] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                      Pro
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      className={`w-12 h-12 rounded-full bg-white bg-opacity-80 flex items-center justify-center text-[#8A4FFF] hover:bg-opacity-100 transition-all ${
                        isPremiumTrack && !isPremium ? 'cursor-not-allowed opacity-50' : ''
                      }`}
                      onClick={() => {
                        if (!isPremiumTrack || isPremium) {
                          handlePlayPreview(track);
                        }
                      }}
                      disabled={isPremiumTrack && !isPremium}
                    >
                      {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
                    </button>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-medium text-lg mb-1">{track.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{track.artist}</p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-gray-500">
                      <span className="inline-block px-2 py-1 bg-gray-100 rounded-full mr-1">
                        {track.category}
                      </span>
                      <span>{track.duration}</span>
                    </div>
                    
                    {isPremiumTrack && !isPremium ? (
                      <div className="text-xs text-[#8A4FFF]">
                        Pro Plan Only
                      </div>
                    ) : (
                      <button
                        className="text-xs bg-[#8A4FFF] text-white px-3 py-1 rounded-md hover:bg-opacity-90"
                        onClick={() => handleSelectTrack(track)}
                      >
                        <FaDownload className="inline mr-1" /> Use
                      </button>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap">
                    {track.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                        {tag}
                      </span>
                    ))}
                    {track.tags.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                        +{track.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSounds.map((sound) => {
            const isPremiumSound = premiumSoundEffects.some(ps => ps.id === sound.id);
            const isPlaying = playingTrackId === sound.id;
            
            return (
              <div 
                key={sound.id}
                className={`border rounded-lg overflow-hidden bg-white hover:shadow-md transition-shadow ${
                  isPremiumSound && !isPremium ? 'opacity-60' : ''
                }`}
              >
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-lg">{sound.title}</h3>
                    <button
                      className={`w-8 h-8 rounded-full bg-[#8A4FFF] bg-opacity-10 flex items-center justify-center text-[#8A4FFF] hover:bg-opacity-20 transition-all ${
                        isPremiumSound && !isPremium ? 'cursor-not-allowed opacity-50' : ''
                      }`}
                      onClick={() => {
                        if (!isPremiumSound || isPremium) {
                          handlePlayPreview(sound);
                        }
                      }}
                      disabled={isPremiumSound && !isPremium}
                    >
                      {isPlaying ? <FaPause size={14} /> : <FaPlay size={14} />}
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-xs text-gray-500">
                      <span className="inline-block px-2 py-1 bg-gray-100 rounded-full mr-1">
                        {sound.category}
                      </span>
                      <span>{sound.duration}</span>
                    </div>
                    
                    {isPremiumSound && !isPremium ? (
                      <div className="text-xs text-[#8A4FFF]">
                        Pro Plan Only
                      </div>
                    ) : (
                      <button
                        className="text-xs bg-[#8A4FFF] text-white px-3 py-1 rounded-md hover:bg-opacity-90"
                        onClick={() => handleSelectTrack(sound)}
                      >
                        <FaDownload className="inline mr-1" /> Use
                      </button>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap">
                    {sound.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                        {tag}
                      </span>
                    ))}
                    {sound.tags.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full mr-1 mb-1">
                        +{sound.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {((activeTab === 'music' && filteredMusic.length === 0) || 
        (activeTab === 'sound' && filteredSounds.length === 0)) && (
        <div className="text-center py-12">
          <div className="text-5xl text-gray-300 mb-4">
            <i className="fas fa-music"></i>
          </div>
          <h4 className="text-xl font-medium text-gray-500 mb-2">No {activeTab === 'music' ? 'music' : 'sound effects'} found</h4>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      )}
      
      <div className="mt-8 text-center">
        <div className="inline-block bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-2xl">
          <p className="text-blue-800 font-medium text-sm">
            <i className="fas fa-info-circle mr-2"></i>
            All music and sound effects are copyright-free and licensed for commercial use.
            {!isPremium && (
              <span className="block mt-1">
                Upgrade to Pro for access to 500+ premium tracks and sound effects.
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
