'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// クライアントコンポーネントとして読み込む
const AudioPlayer = dynamic(() => import('../components/AudioPlayer'), {
  ssr: false,
});

export default function Home() {
  const [stars, setStars] = useState<{ id: number; top: string; left: string; duration: string; opacity: string }[]>([]);

  useEffect(() => {
    // クライアントサイドでのみ星を生成
    const newStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${3 + Math.random() * 7}s`,
      opacity: `${0.3 + Math.random() * 0.7}`
    }));
    setStars(newStars);
  }, []);

  return (
    <main className="min-h-screen bg-premium-dark text-foreground relative overflow-hidden flex flex-col font-sans">
      
      {/* Starry Background Layers */}
      <div className="stars">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              '--duration': star.duration,
              '--opacity': star.opacity,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col items-center justify-center p-6 md:p-12 relative z-10">
        
        <header className="text-center mb-16 md:mb-24 space-y-6 animate-fade-in">
          <div className="inline-block border-b border-indigo-500/30 pb-2 mb-2">
            <span className="text-xs md:text-sm tracking-[0.4em] text-indigo-300 uppercase font-light">Luna Resonance</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-extralight tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-indigo-200 drop-shadow-lg">
            月詠<span className="text-2xl md:text-4xl align-middle ml-4 opacity-80">レゾナンス</span>
          </h1>
          <p className="text-sm md:text-base text-indigo-300/80 font-light tracking-wider mt-4">
            Deep Sleep Frequency for Modern Mothers
          </p>
        </header>

        <section className="w-full max-w-4xl mx-auto grid md:grid-cols-1 gap-16 items-center">
          
          {/* Glass Card for Player */}
          <div className="glass-panel rounded-3xl p-8 md:p-16 w-full max-w-lg mx-auto transform hover:scale-[1.02] transition-transform duration-500">
            <div className="text-center mb-8">
              <h2 className="text-xl md:text-2xl font-light text-indigo-100 tracking-[0.2em]">OYASUMI WAVE</h2>
              <div className="h-px w-12 bg-indigo-500/50 mx-auto mt-4"></div>
            </div>
            
            <AudioPlayer />
            
          </div>

          {/* Text Content */}
          <div className="text-center max-w-2xl mx-auto space-y-12 mt-8">
            <div className="space-y-6">
              <p className="text-lg md:text-xl font-light leading-relaxed text-indigo-100/90">
                宇宙の静寂を、<br className="md:hidden" />あなたの寝室へ。
              </p>
              <p className="text-sm md:text-base text-indigo-300/70 leading-8 font-light">
                私たちは「宇宙の調律」を安らぎに変えるラボです。<br />
                深い夜空に包まれるような、心と体の休息をお届けします。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto pt-8 border-t border-white/5">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-200 font-medium mb-2 flex items-center">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                  宇宙の共鳴
                </h3>
                <p className="text-xs leading-relaxed text-indigo-300/60">
                  星々が発する微細な振動と、生体リズムの共通点に着目。自然な「ゆらぎ」を再現しました。
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <h3 className="text-indigo-200 font-medium mb-2 flex items-center">
                  <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                  安心の周波数
                </h3>
                <p className="text-xs leading-relaxed text-indigo-300/60">
                  胎内音に近い周波数と深海の重低音を調合。本能的な安心感を呼び覚まします。
                </p>
              </div>
            </div>
          </div>

        </section>
      </div>

      <footer className="w-full text-center py-8 text-indigo-500/40 text-xs tracking-widest relative z-10 border-t border-white/5 mt-12">
        <div className="flex justify-center gap-8 mb-4">
           <a href="#" className="hover:text-indigo-300 transition-colors">X (Twitter)</a>
           <a href="#" className="hover:text-indigo-300 transition-colors">NOTE</a>
        </div>
        <p>© 2024 LUNA RESONANCE LAB.</p>
      </footer>
    </main>
  );
}
