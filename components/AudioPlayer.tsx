import { useState, useRef, useEffect } from 'react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Playback error:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  if (!isLoaded) return <div className="h-32 flex items-center justify-center text-indigo-300">Loading Player...</div>;

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-10 py-4">
      <audio 
        ref={audioRef} 
        src="/proto_v1.mp3" 
        onEnded={() => setIsPlaying(false)}
        preload="metadata"
      />
      
      <div className="relative">
        {/* 外側の光輪 */}
        <div className={`absolute -inset-8 bg-indigo-500/20 rounded-full blur-2xl transition-opacity duration-1000 ${isPlaying ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
        
        {/* メインボタン */}
        <button
          onClick={togglePlay}
          className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center rounded-full bg-white text-indigo-900 shadow-[0_0_50px_rgba(165,180,252,0.5)] transition-all duration-500 hover:scale-110 active:scale-95 z-20 group"
        >
          {isPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16">
              <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 md:w-16 md:h-16 ml-2 text-indigo-600 group-hover:text-indigo-500 transition-colors">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </div>

      <div className="text-center space-y-2">
        <p className="text-indigo-100 font-medium tracking-[0.3em] text-sm animate-pulse">
          {isPlaying ? "RESONATING..." : "TAP TO HEAL"}
        </p>
        <div className="flex gap-1 justify-center h-4 items-end">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className={`w-1 bg-indigo-400/40 rounded-full transition-all duration-300 ${isPlaying ? 'animate-bounce' : 'h-1'}`}
              style={{ animationDelay: `${i * 0.1}s`, height: isPlaying ? '100%' : '20%' }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
