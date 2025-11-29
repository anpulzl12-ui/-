
import React from 'react';

export const SectionCore: React.FC = () => {
  return (
    <div className="w-full bg-haze-blue bg-opacity-10 py-24 px-6 relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-5xl font-serif text-slate-700 mb-4">Part III: 果核</h2>
          <p className="font-serif text-slate-500 italic text-xl">The Core</p>
          <div className="w-16 h-1 bg-slate-400 mx-auto mt-4"></div>
          <p className="mt-8 text-sm font-sans text-slate-500 tracking-widest uppercase">
            3.5 Keywords of Self-Analysis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-y-32">
          
          {/* Keyword 1 */}
          <div className="relative group">
            <div className="absolute -left-8 -top-8 font-serif text-[120px] text-white opacity-50 leading-none select-none -z-10 group-hover:text-blue-100 transition-colors">01</div>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mb-4">界限</h3>
            <span className="block text-xs font-bold tracking-[0.3em] text-slate-400 mb-6 uppercase">Boundaries</span>
            <p className="font-serif text-lg text-slate-600 leading-relaxed text-justify">
              果皮是苹果的界限。我学会了对外界说“不”，不是因为冷漠，而是为了保护内部的果肉不被氧化。
              界限让我变得清晰，不再是一团模糊的好意。
            </p>
          </div>

          {/* Keyword 2 */}
          <div className="relative group md:mt-12">
            <div className="absolute -left-8 -top-8 font-serif text-[120px] text-white opacity-50 leading-none select-none -z-10 group-hover:text-green-100 transition-colors">02</div>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mb-4">具体</h3>
            <span className="block text-xs font-bold tracking-[0.3em] text-slate-400 mb-6 uppercase">Concrete</span>
            <p className="font-serif text-lg text-slate-600 leading-relaxed text-justify">
              焦虑往往来自模糊的宏大叙事。而“具体”是解药。
              具体的散步路线，具体的面包配方，具体的人。爱具体的生活，胜过爱生活的意义。
            </p>
          </div>

          {/* Keyword 3 */}
          <div className="relative group">
            <div className="absolute -left-8 -top-8 font-serif text-[120px] text-white opacity-50 leading-none select-none -z-10 group-hover:text-orange-100 transition-colors">03</div>
            <h3 className="text-3xl font-serif font-bold text-slate-800 mb-4">笨拙</h3>
            <span className="block text-xs font-bold tracking-[0.3em] text-slate-400 mb-6 uppercase">Clumsiness</span>
            <p className="font-serif text-lg text-slate-600 leading-relaxed text-justify">
              我接纳我的笨拙。像刚学会走路的孩子，摇摇晃晃。
              圆滑是成熟的假象，笨拙才是生长的证据。它意味着我正在尝试我还不擅长的事情。
            </p>
          </div>

          {/* Keyword 3.5 */}
          <div className="relative group md:mt-12 opacity-80">
            <div className="absolute -left-4 -top-6 font-serif text-[80px] text-white opacity-50 leading-none select-none -z-10 group-hover:text-yellow-100 transition-colors">3.5</div>
            <h3 className="text-2xl font-serif font-bold text-slate-800 mb-3 flex items-center gap-2">
              微光 <span className="text-xs font-normal border border-slate-300 px-2 py-0.5 rounded-full text-slate-500">0.5 Keyword</span>
            </h3>
            <span className="block text-xs font-bold tracking-[0.3em] text-slate-400 mb-4 uppercase">Glimmer</span>
            <p className="font-serif text-base text-slate-600 leading-relaxed text-justify">
              这剩下的一半，我留给不确定性。是裂缝里透进来的那一点点光。
              我不必完全看清它，只要知道它在那里。
            </p>
          </div>

        </div>
        
        <div className="mt-32 text-center border-t border-slate-300/30 pt-12">
            <p className="font-serif italic text-2xl text-slate-700 mb-2">"Stay crisp, stay true."</p>
            <p className="font-sans text-xs uppercase tracking-widest text-slate-400">致27岁</p>
        </div>
      </div>
    </div>
  );
};
