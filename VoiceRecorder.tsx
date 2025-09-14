import { useState, useEffect } from 'react';
import { AudioRecorder, useAudioRecorder } from 'react-audio-voice-recorder';

interface VoiceRecorderProps {
  onAudioSave: (audioBlob: Blob, audioUrl: string) => void;
  showHelp: (content: string) => void;
}

export default function VoiceRecorder({ onAudioSave, showHelp }: VoiceRecorderProps) {
  const [recordings, setRecordings] = useState<{ url: string; blob: Blob }[]>([]);
  const [selectedRecording, setSelectedRecording] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);
  
  const recorderControls = useAudioRecorder();
  const {
    recordingBlob,
    isRecording,
    isPaused,
    startRecording,
    stopRecording,
    togglePauseResume,
    recordingTime
    // mediaRecorder is unused but part of the returned object
  } = recorderControls;
  
  useEffect(() => {
    if (recordingBlob) {
      const url = URL.createObjectURL(recordingBlob);
      setRecordings(prev => [...prev, { url, blob: recordingBlob }]);
    }
  }, [recordingBlob]);
  
  useEffect(() => {
    return () => {
      // Clean up audio URLs when component unmounts
      recordings.forEach(recording => URL.revokeObjectURL(recording.url));
      if (audioPlayer) {
        audioPlayer.pause();
        audioPlayer.src = '';
      }
    };
  }, [recordings, audioPlayer]);
  
  const handlePlayRecording = (index: number) => {
    if (audioPlayer) {
      audioPlayer.pause();
    }
    
    if (isPlaying && selectedRecording === index) {
      setIsPlaying(false);
      setSelectedRecording(null);
      return;
    }
    
    const newAudioPlayer = new Audio(recordings[index].url);
    setAudioPlayer(newAudioPlayer);
    setSelectedRecording(index);
    setIsPlaying(true);
    
    newAudioPlayer.play();
    newAudioPlayer.onended = () => {
      setIsPlaying(false);
    };
  };
  
  const handleDeleteRecording = (index: number) => {
    if (isPlaying && selectedRecording === index) {
      if (audioPlayer) {
        audioPlayer.pause();
      }
      setIsPlaying(false);
      setSelectedRecording(null);
    }
    
    URL.revokeObjectURL(recordings[index].url);
    setRecordings(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleUseRecording = (index: number) => {
    onAudioSave(recordings[index].blob, recordings[index].url);
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleShowHelp = () => {
    showHelp("Use the voice recorder to add narration to your content. Click the microphone button to start recording, and use the pause/resume button if needed. Your recordings will appear in the list below where you can play, delete, or use them in your content.");
  };
  
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <div className="flex items-center">
          <h3 className="text-sm font-medium">Voice Recorder</h3>
          <button 
            className="ml-1 w-4 h-4 rounded-full bg-[#FFD166] text-white flex items-center justify-center"
            onClick={handleShowHelp}
          >
            <i className="fas fa-lightbulb text-xs"></i>
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex flex-col items-center mb-4">
          <div className="mb-3">
            <AudioRecorder 
              onRecordingComplete={() => {
                // The AudioRecorder component handles this via the recordingBlob state
              }}
              recorderControls={recorderControls}
              audioTrackConstraints={{
                noiseSuppression: true,
                echoCancellation: true,
              }}
              downloadOnSavePress={false}
              downloadFileExtension="mp3"
              showVisualizer={true}
            />
          </div>
          
          <div className="flex items-center justify-center space-x-2 mt-2">
            {!isRecording ? (
              <button
                className="px-3 py-1 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] flex items-center"
                onClick={startRecording}
              >
                <i className="fas fa-microphone mr-1"></i> Start Recording
              </button>
            ) : (
              <>
                <button
                  className={`px-3 py-1 ${isPaused ? 'bg-green-500 hover:bg-green-600' : 'bg-yellow-500 hover:bg-yellow-600'} text-white rounded-md flex items-center`}
                  onClick={togglePauseResume}
                >
                  {isPaused ? (
                    <>
                      <i className="fas fa-play mr-1"></i> Resume
                    </>
                  ) : (
                    <>
                      <i className="fas fa-pause mr-1"></i> Pause
                    </>
                  )}
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center"
                  onClick={stopRecording}
                >
                  <i className="fas fa-stop mr-1"></i> Stop
                </button>
              </>
            )}
          </div>
          
          {isRecording && (
            <div className="mt-2 text-sm font-medium text-[#8A4FFF]">
              Recording: {formatTime(recordingTime)}
            </div>
          )}
        </div>
        
        <div className="mt-4">
          <h4 className="text-sm font-medium mb-2">Your Recordings</h4>
          
          {recordings.length === 0 ? (
            <div className="text-center py-4 text-gray-500 text-sm">
              No recordings yet. Click the microphone button to start recording.
            </div>
          ) : (
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {recordings.map((_, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded-md"
                >
                  <div className="flex items-center">
                    <button
                      className={`w-8 h-8 rounded-full ${isPlaying && selectedRecording === index ? 'bg-red-500' : 'bg-[#8A4FFF]'} text-white flex items-center justify-center mr-2`}
                      onClick={() => handlePlayRecording(index)}
                    >
                      <i className={`fas ${isPlaying && selectedRecording === index ? 'fa-stop' : 'fa-play'}`}></i>
                    </button>
                    <span className="text-sm">Recording {index + 1}</span>
                  </div>
                  
                  <div className="flex space-x-1">
                    <button
                      className="px-2 py-1 bg-[#8A4FFF] text-white rounded-md hover:bg-[#7A3DE0] text-xs"
                      onClick={() => handleUseRecording(index)}
                    >
                      Use
                    </button>
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 text-xs"
                      onClick={() => handleDeleteRecording(index)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
