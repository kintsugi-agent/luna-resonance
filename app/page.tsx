'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';

// クライアントコンポーネントとして読み込む
const AudioPlayer = dynamic(() => import('../components/AudioPlayer'), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0e1c] to-black text-indigo-100 font-light flex flex-col items-center justify-center p-8 md:p-16">
      
      {/* メインビジュアル */}
      <header className="mb-20 text-center animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-extralight tracking-[0.2em] mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-white to-indigo-200 drop-shadow-[0_0_15px_rgba(165,180,252,0.3)]">
          LUNA RESONANCE
        </h1>
        <p className="text-sm md:text-base tracking-[0.3em] text-indigo-300 opacity-80 uppercase">
          月詠レゾナンス
        </p>
      </header>

      <section className="max-w-3xl w-full mx-auto space-y-24">
        
        {/* コンセプト */}
        <div className="text-center space-y-6">
          <p className="text-lg md:text-xl leading-loose tracking-wide text-indigo-100/90 font-light">
            宇宙の静寂を、<br className="md:hidden" />あなたの寝室へ。
          </p>
          <p className="text-sm md:text-base text-indigo-300/70 leading-relaxed max-w-xl mx-auto">
            私たちは「宇宙の調律（共鳴）」を安らぎに変えるラボです。<br />
            深い夜空に包まれるような、<br className="md:hidden" />心と体の休息をお届けします。
          </p>
        </div>

        {/* プロダクト */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-white/10 shadow-[0_0_40px_rgba(79,70,229,0.15)] transform transition-transform hover:scale-[1.01]">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-light mb-2 tracking-widest text-indigo-50">OYASUMI WAVE</h2>
            <p className="text-xs text-indigo-400 tracking-wider">PROTOTYPE v1</p>
          </div>
          
          <AudioPlayer />
          
          <p className="text-xs text-center mt-8 text-indigo-400/60">
            ※ 音声が流れます。音量にご注意ください。
          </p>
        </div>

        {/* 理論 (Science) */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-indigo-200 border-l-2 border-indigo-500 pl-4">
              宇宙の共鳴
            </h3>
            <p className="text-sm leading-relaxed text-indigo-300/80">
              星々が発する微細な振動と、私たちの生体リズムには不思議な共通点があります。この音源は、その「ゆらぎ」を再現しています。
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-indigo-200 border-l-2 border-indigo-500 pl-4">
              安心の周波数
            </h3>
            <p className="text-sm leading-relaxed text-indigo-300/80">
              胎内音に近い周波数帯域と、深海のような重低音を組み合わせることで、本能的な安心感を呼び覚まします。
            </p>
          </div>
        </div>

        {/* フッター / リンク */}
        <footer className="pt-12 border-t border-white/5 text-center space-y-8">
          <div className="flex justify-center gap-6">
            <a href="#" className="text-indigo-400 hover:text-indigo-200 transition-colors text-sm tracking-widest border-b border-transparent hover:border-indigo-400 pb-1">
              X (Twitter)
            </a>
            <a href="#" className="text-indigo-400 hover:text-indigo-200 transition-colors text-sm tracking-widest border-b border-transparent hover:border-indigo-400 pb-1">
              NOTE
            </a>
          </div>
          <p className="text-xs text-indigo-500/50 tracking-widest">
            © 2024 LUNA RESONANCE LAB.
          </p>
        </footer>

      </section>
    </main>
  );
}
