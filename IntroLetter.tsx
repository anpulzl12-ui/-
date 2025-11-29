import React from 'react';

interface LetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LetterModal: React.FC<LetterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-apple-dark/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Letter Content */}
      <div className="relative w-full max-w-lg bg-[#fffdf5] shadow-2xl p-8 md:p-12 animate-slide-up border border-gray-100 rotate-1">
        {/* Paper Texture Effect */}
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none"></div>

        {/* Decorative Tape */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-apple-green/20 backdrop-blur-md shadow-sm -rotate-2"></div>

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-apple-dark hover:text-apple-sour text-2xl font-serif"
        >
          &times;
        </button>

        <div className="relative z-10">
          <div className="flex justify-between items-end mb-8 border-b-2 border-apple-green pb-4 border-dashed">
              <div>
                <h2 className="font-serif text-3xl font-bold text-apple-dark">致自己，</h2>
                <span className="font-sans text-[10px] text-apple-green font-bold tracking-widest uppercase">主题: 关于26岁</span>
              </div>
              <span className="font-serif text-xl italic opacity-50">2025</span>
          </div>

          <div className="font-serif text-lg text-gray-700 leading-relaxed space-y-6 text-justify">
            <p>
              你常担心自己依然<span className="text-apple-green font-bold italic bg-apple-green/10 px-1">青涩</span>。
              担心对于这个世界甜腻的味蕾来说，你太酸了；担心在别人圆滑的时候，你太硬了。
            </p>
            <p>
              但请记住，青苹果拥有一种红苹果早已失去的清脆。
              这一年无关完美的成熟，而关乎在坠落中幸存。
            </p>
            <p>
              这是关于你瘀伤、肌理与内核的记录。
              别急着变甜。<span className="underline decoration-apple-sour decoration-wavy">享受这一口咬下去的滋味。</span>
            </p>
          </div>

          <div className="mt-12 flex justify-between items-end">
             <div className="w-16 h-16 border border-apple-dark rounded-full flex items-center justify-center opacity-30 rotate-12">
               <span className="text-[10px] font-bold uppercase text-center leading-none">Official<br/>Record</span>
             </div>
            <div className="font-serif italic text-apple-dark text-right">
              真诚地，<br/>
              27岁的架构师
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};