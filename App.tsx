import React, { useState, useEffect } from 'react';
import { SectionSkin } from './components/SectionSkin';
import { SectionSlice } from './components/SectionSlice';
import { SectionCore } from './components/SectionCore';
import { OracleModal } from './components/OracleModal';
import { LetterModal } from './components/IntroLetter';

function App() {
  const [isOracleOpen, setIsOracleOpen] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-apple-base text-apple-dark selection:bg-apple-green selection:text-white overflow-x-hidden relative font-serif">
      
      {/* Global Grain Texture */}
      <div className="fixed inset-0 bg-noise opacity-40 pointer-events-none z-0 mix-blend-multiply"></div>

      {/* Sticky Progress Bar */}
      <div className="fixed top-0 left-0 h-2 bg-apple-green z-50 transition-all duration-100" style={{ width: `${scrollProgress * 100}%` }}></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-apple-base/90 backdrop-blur-md border-b border-apple-dark/10 py-4 px-6 flex justify-between items-center">
        <div className="font-serif font-bold text-xl tracking-tighter text-apple-dark flex items-center gap-2">
          <div className="w-3 h-3 bg-apple-green rounded-full"></div>
          G.A. <span className="text-xs font-sans font-normal tracking-widest text-gray-500">26 REPORT</span>
        </div>
        <button 
          onClick={() => setIsOracleOpen(true)}
          className="bg-apple-dark text-apple-base font-sans text-[10px] uppercase font-bold px-4 py-2 hover:bg-apple-green hover:text-white transition-all tracking-widest border border-transparent hover:border-apple-dark"
        >
          询问神谕 / Oracle
        </button>
      </nav>

      {/* Hero Section with Integrated Envelope */}
      <header className="relative pt-32 pb-32 px-6 min-h-[90vh] flex flex-col items-center justify-center border-b border-apple-dark/10">
        
        {/* Background Graphic Elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-apple-green rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-apple-accent rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
           {/* Text Content */}
           <div className="text-left order-2 md:order-1">
              <div className="mb-4 flex items-center gap-4">
                 <span className="bg-apple-dark text-white px-2 py-1 text-[10px] font-bold tracking-widest uppercase inline-block">2025 Zine</span>
                 <span className="text-[10px] font-bold tracking-widest uppercase text-apple-sour">● Unripe / 未成熟</span>
              </div>
              <h1 className="font-serif text-7xl md:text-9xl font-bold text-apple-dark mb-6 leading-[1.1] tracking-tight">
                青苹果<br/>
                <span className="text-apple-green italic stroke-black">风味。</span>
              </h1>
              <p className="font-sans text-lg text-gray-600 max-w-md leading-relaxed mb-8 border-l-4 border-apple-green pl-6 text-justify">
                一本关于我表皮、切片与果核的合集。
                我的26岁，既不红润也不甜腻。它是清脆的。
              </p>
              
              <div className="flex gap-4 text-xs font-bold uppercase tracking-widest opacity-60">
                 <span>↓ 下滑阅读</span>
                 <span>— 或 —</span>
                 <span>打开信件 →</span>
              </div>
           </div>

           {/* Interactive Envelope Graphic */}
           <div className="order-1 md:order-2 flex justify-center perspective-1000">
              <button 
                onClick={() => setIsLetterOpen(true)}
                className="group relative w-72 h-48 bg-[#f0e6d2] shadow-2xl flex items-center justify-center transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer"
              >
                {/* Envelope Flap */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-[#e6dcc5] origin-top z-20 group-hover:scale-y-75 transition-transform duration-500 clip-path-triangle"></div>
                
                {/* Wax Seal */}
                <div className="absolute z-30 w-10 h-10 bg-apple-sour rounded-full flex items-center justify-center shadow-lg group-hover:bg-red-600 transition-colors">
                  <span className="text-white font-serif font-bold italic">26</span>
                </div>

                {/* Content Hint */}
                <div className="absolute bottom-4 left-0 w-full text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 translate-y-2 group-hover:translate-y-0">
                   <span className="font-sans text-[10px] uppercase tracking-widest text-apple-dark font-bold">阅读信件</span>
                </div>
                
                {/* Envelope border details */}
                <div className="absolute inset-2 border border-dashed border-gray-400/30 pointer-events-none"></div>
              </button>
           </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main className="relative z-10">
        <section id="skin">
          <SectionSkin />
        </section>
        
        <section id="slice">
          <SectionSlice />
        </section>
        
        <section id="core">
          <SectionCore />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-apple-dark text-apple-base py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-apple-green rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
        <div className="relative z-10">
            <h2 className="font-serif text-4xl md:text-6xl mb-8">"酸涩是风味的来源。"</h2>
            <div className="inline-block border border-apple-base/30 px-6 py-2 rounded-full">
              <span className="font-sans text-xs uppercase tracking-[0.3em]">报告结束 / End</span>
            </div>
            <p className="mt-12 text-[10px] opacity-40 font-sans">
              DESIGNED WITH GEMINI 2.5 • 2025
            </p>
        </div>
      </footer>

      {/* Modals */}
      <OracleModal isOpen={isOracleOpen} onClose={() => setIsOracleOpen(false)} />
      <LetterModal isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </div>
  );
}

export default App;