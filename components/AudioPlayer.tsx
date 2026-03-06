'use client';

import { useState, useRef } from 'react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Generate random heights for waveform simulation
  const bars = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    delay: i * 0.1,
    duration: 0.8 + Math.random() * 0.5
  }));

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center justify-center space-y-8 py-8">
      
      {/* Audio Element (Hidden) */}
      <audio 
        ref={audioRef} 
        src="/proto_v1.mp3" 
        onEnded={() => setIsPlaying(false)}
        className="hidden"
        preload="metadata"
      />
      
      {/* Main Play Button */}
      <div className="relative group">
        {/* Glow Effect */}
        <div className={`absolute -inset-4 bg-indigo-500/20 rounded-full blur-xl transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></div>
        
        <button
          onClick={togglePlay}
          className="relative w-24 h-24 md:w-28 md:h-28 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-indigo-400/30 z-10"
          aria-label={isPlaying ? "一時停止" : "再生"}
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 md:w-12 md:h-12">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 md:w-12 md:h-12 ml-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 0 1 0 1.971l-11.54 6.347a1.125 1.125 0 0 1-1.667-.985V5.653Z" />
            </svg>
          )}
        </button>
      </div>

      {/* Waveform Visualization */}
      <div className="h-12 flex items-center gap-1.5 justify-center w-full px-8">
        {bars.map((bar) => (
          <div
            key={bar.id}
            className={`w-1.5 bg-indigo-300/50 rounded-full transition-all duration-500 ease-in-out ${isPlaying ? 'animate-pulse' : 'h-1.5'}`}
            style={{
              height: isPlaying ? '100%' : '6px',
              animation: isPlaying ? `wave ${bar.duration}s ease-in-out infinite alternate` : 'none',
              animationDelay: `${bar.delay}s`
            }}
          />
        ))}
      </div>

      <div className="text-center space-y-1">
        <p className="text-indigo-200 font-light tracking-widest text-sm">
          {isPlaying ? "NOW PLAYING" : "TAP TO START"}
        </p>
        <p className="text-indigo-400/60 text-xs font-light">
          Recommended with headphones
        </p>
      </div>
    </div>
  );
}
