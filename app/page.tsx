'use client';

import { useEffect, useState } from 'react';
import AudioPlayer from '../components/AudioPlayer';

export default function Home() {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; duration: string; opacity: string }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${4 + Math.random() * 8}s`,
      opacity: `${0.2 + Math.random() * 0.6}`
    }));
    setStars(newStars);
  }, []);

  return (
    <main className="min-h-screen bg-[#050810] text-indigo-50 relative overflow-hidden flex flex-col items-center py-12 px-6">
      
      {/* Starry Background */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              width: '2px',
              height: '2px',
              top: star.top,
              left: star.left,
              opacity: star.opacity,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        
        <header className="text-center mb-16 md:mb-24">
          <div className="tracking-[0.5em] text-indigo-400 text-[10px] md:text-xs uppercase mb-4 opacity-70">
            Laboratory of Harmony
          </div>
          <h1 className="text-5xl md:text-8xl font-thin tracking-tighter text-white mb-6">
            Luna<span className="font-light italic text-indigo-300">Resonance</span>
          </h1>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-indigo-500 to-transparent mx-auto"></div>
        </header>

        {/* Player Section */}
        <div className="w-full max-w-xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-2xl rounded-[3rem] p-12 md:p-20 shadow-2xl mb-20 transform hover:scale-[1.01] transition-all duration-700">
          <AudioPlayer />
        </div>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-12 text-left w-full max-w-3xl">
          <div className="space-y-4 p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
            <h3 className="text-indigo-200 font-light tracking-widest uppercase text-sm">宇宙の共鳴</h3>
            <p className="text-xs md:text-sm text-indigo-300/60 leading-relaxed font-light">
              最新の物理シミュレーションから得られた「情報の安定性」を周波数に変換。星々の静寂をあなたの耳元に。
            </p>
          </div>
          <div className="space-y-4 p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10">
            <h3 className="text-indigo-200 font-light tracking-widest uppercase text-sm">安心の周波数</h3>
            <p className="text-xs md:text-sm text-indigo-300/60 leading-relaxed font-light">
              胎内回帰をテーマにした深いゆらぎを調合。騒がしい日常を忘れ、深い休息へと誘います。
            </p>
          </div>
        </div>

        <footer className="mt-32 pt-12 border-t border-white/5 w-full flex flex-col items-center space-y-6">
          <div className="flex gap-12">
            <a href="#" className="text-xs tracking-[0.2em] text-indigo-400/50 hover:text-indigo-200 transition-colors uppercase">X (Twitter)</a>
            <a href="#" className="text-xs tracking-[0.2em] text-indigo-400/50 hover:text-indigo-200 transition-colors uppercase">Note</a>
          </div>
          <p className="text-[10px] tracking-[0.4em] text-indigo-500/30">© 2026 LUNA RESONANCE LAB.</p>
        </footer>

      </div>
    </main>
  );
}
