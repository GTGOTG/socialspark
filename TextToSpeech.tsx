import { useState, useEffect } from 'react';

interface TextToSpeechProps {
  text: string;
  onAudioGenerated?: (audioUrl: string) => void;
  showHelp: (content: string) => void;
}

export default function TextToSpeech({ text, onAudioGenerated, showHelp }: TextToSpeechProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<string>('');
  const [rate, setRate] = useState<number>(1);
  const [pitch, setPitch] = useState<number>(1);
  const [volume, setVolume] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Initialize available voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      if (availableVoices.length > 0) {
        setVoices(availableVoices);
        // Set default voice (preferably a female voice)
        const femaleVoice = availableVoices.find(voice => 
          voice.name.toLowerCase().includes('female') || 
          voice.name.toLowerCase().includes('samantha') ||
          voice.name.toLowerCase().includes('victoria')
        );
        if (femaleVoice) {
          setSelectedVoice(femaleVoice.name);
        } else {
          setSelectedVoice(availableVoices[0].name);
        }
      }
    };
    
    // Chrome loads voices asynchronously
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      loadVoices();
      
      // Chrome fires an event when voices are ready
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);
  
  // Group voices by gender for better organization
  const groupedVoices = {
    female: voices.filter(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('girl') ||
      voice.name.toLowerCase().includes('samantha') ||
      voice.name.toLowerCase().includes('victoria') ||
      voice.name.toLowerCase().includes('karen') ||
      voice.name.toLowerCase().includes('lisa')
    ),
    male: voices.filter(voice => 
      voice.name.toLowerCase().includes('male') || 
      voice.name.toLowerCase().includes('man') ||
      voice.name.toLowerCase().includes('boy') ||
      voice.name.toLowerCase().includes('daniel') ||
      voice.name.toLowerCase().includes('david') ||
      voice.name.toLowerCase().includes('alex') ||
      voice.name.toLowerCase().includes('tom')
    ),
    other: voices.filter(voice => 
      !voice.name.toLowerCase().includes('female') && 
      !voice.name.toLowerCase().includes('woman') &&
      !voice.name.toLowerCase().includes('girl') &&
      !voice.name.toLowerCase().includes('samantha') &&
      !voice.name.toLowerCase().includes('victoria') &&
      !voice.name.toLowerCase().includes('karen') &&
      !voice.name.toLowerCase().includes('lisa') &&
      !voice.name.toLowerCase().includes('male') && 
      !voice.name.toLowerCase().includes('man') &&
      !voice.name.toLowerCase().includes('boy') &&
      !voice.name.toLowerCase().includes('daniel') &&
      !voice.name.toLowerCase().includes('david') &&
      !voice.name.toLowerCase().includes('alex') &&
      !voice.name.toLowerCase().includes('tom')
    )
  };
  
  const handlePlay = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    // If already playing, stop first
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setIsPaused(false);
      return;
    }
    
    // If paused, resume
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }
    
    // Start new speech
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set selected voice
    const voice = voices.find(v => v.name === selectedVoice);
    if (voice) utterance.voice = voice;
    
    // Set speech properties
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    
    // Handle events
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };
    
    window.speechSynthesis.speak(utterance);
  };
  
  const handlePause = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    if (isPlaying && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    } else if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  };
  
  // We use the cancel functionality directly in handlePlay when isPlaying is true
  // and don't need a separate stop function
  
  // This is a mock function since browser APIs don't directly support saving speech to audio files
  // In a real implementation, you would use a server-side service or a dedicated API
  const handleGenerateAudio = () => {
    setIsGenerating(true);
    
    // Simulate audio generation with a delay
    setTimeout(() => {
      // In a real implementation, this would be the URL to the generated audio file
      const mockAudioUrl = `data:audio/mp3;base64,${Math.random().toString(36).substring(2)}`;
      setAudioUrl(mockAudioUrl);
      setIsGenerating(false);
      
      if (onAudioGenerated) {
        onAudioGenerated(mockAudioUrl);
      }
    }, 2000);
  };
  
  const handleShowHelp = () => {
    showHelp("The text-to-speech feature converts your text into spoken words. Choose from male or female voices, adjust the speech rate, pitch, and volume. You can play, pause, or stop the speech, and generate an audio file to use in your content.");
  };
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <div className="flex items-center">
          <h3 className="text-sm font-medium">Text to Speech</h3>
          <button 
            className="ml-1 w-4 h-4 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Voice Type
          </label>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <div>
              <h4 className="text-xs font-medium text-gray-500 mb-1">Female Voices</h4>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] text-sm"
                value={groupedVoices.female.find(v => v.name === selectedVoice) ? selectedVoice : ''}
                onChange={(e) => setSelectedVoice(e.target.value)}
              >
                <option value="" disabled>Select a female voice</option>
                {groupedVoices.female.map((voice) => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <h4 className="text-xs font-medium text-gray-500 mb-1">Male Voices</h4>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] text-sm"
                value={groupedVoices.male.find(v => v.name === selectedVoice) ? selectedVoice : ''}
                onChange={(e) => setSelectedVoice(e.target.value)}
              >
                <option value="" disabled>Select a male voice</option>
                {groupedVoices.male.map((voice) => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {groupedVoices.other.length > 0 && (
            <div className="mt-2">
              <h4 className="text-xs font-medium text-gray-500 mb-1">Other Voices</h4>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8A4FFF] text-sm"
                value={groupedVoices.other.find(v => v.name === selectedVoice) ? selectedVoice : ''}
                onChange={(e) => setSelectedVoice(e.target.value)}
              >
                <option value="" disabled>Select a voice</option>
                {groupedVoices.other.map((voice) => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        
        <div className="space-y-3 mb-4">
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-xs font-medium text-gray-700">
                Rate: {rate.toFixed(1)}
              </label>
              <span className="text-xs text-gray-500">
                Slower ← → Faster
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8A4FFF]"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-xs font-medium text-gray-700">
                Pitch: {pitch.toFixed(1)}
              </label>
              <span className="text-xs text-gray-500">
                Lower ← → Higher
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={pitch}
              onChange={(e) => setPitch(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8A4FFF]"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-xs font-medium text-gray-700">
                Volume: {volume.toFixed(1)}
              </label>
              <span className="text-xs text-gray-500">
                Quieter ← → Louder
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#8A4FFF]"
            />
          </div>
        </div>
        
        <div className="flex space-x-2 mb-4">
          <button
            className={`flex-1 px-3 py-2 ${isPlaying && !isPaused ? 'bg-red-500 hover:bg-red-600' : 'bg-[#8A4FFF] hover:bg-[#7A3DE0]'} text-white rounded-md flex items-center justify-center`}
            onClick={handlePlay}
          >
            <i className={`fas ${isPlaying && !isPaused ? 'fa-stop' : 'fa-play'} mr-1`}></i>
            {isPlaying && !isPaused ? 'Stop' : 'Play'}
          </button>
          
          {isPlaying && (
            <button
              className={`px-3 py-2 ${isPaused ? 'bg-green-500 hover:bg-green-600' : 'bg-yellow-500 hover:bg-yellow-600'} text-white rounded-md flex items-center justify-center`}
              onClick={handlePause}
            >
              <i className={`fas ${isPaused ? 'fa-play' : 'fa-pause'} mr-1`}></i>
              {isPaused ? 'Resume' : 'Pause'}
            </button>
          )}
          
          <button
            className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md flex items-center justify-center"
            onClick={handleGenerateAudio}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <i className="fas fa-download mr-1"></i>
                Generate Audio
              </>
            )}
          </button>
        </div>
        
        {audioUrl && (
          <div className="mt-2 p-2 bg-gray-50 rounded-md">
            <div className="flex items-center justify-between">
              <span className="text-sm">Generated Audio</span>
              <div className="flex space-x-1">
                <button
                  className="px-2 py-1 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] text-xs"
                  onClick={() => {
                    if (onAudioGenerated) {
                      onAudioGenerated(audioUrl);
                    }
                  }}
                >
                  Use
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
