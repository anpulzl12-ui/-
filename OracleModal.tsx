import React, { useState } from 'react';
import { askGreenAppleOracle } from '../services/geminiService';
import { OracleResponse } from '../types';

interface OracleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categoryMap: Record<string, string> = {
  SKIN: '果皮 / THE SKIN',
  SLICE: '切片 / THE SLICE',
  CORE: '果核 / THE CORE'
};

export const OracleModal: React.FC<OracleModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OracleResponse | null>(null);

  if (!isOpen) return null;

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const response = await askGreenAppleOracle(input);
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm p-4">
      <div className="bg-apple-base border-2 border-apple-green w-full max-w-md p-6 rounded-none shadow-2xl relative">
        <button 
          onClick={onClose} 
          className="absolute top-2 right-4 text-2xl text-apple-dark hover:text-apple-sour"
        >
          &times;
        </button>
        
        <h3 className="font-serif text-2xl font-bold text-apple-dark mb-2">青苹果神谕</h3>
        <p className="text-sm text-gray-600 mb-4 italic font-serif">
          "告诉我你26岁的一个碎片，我会告诉你它属于哪里。"
        </p>

        {!result ? (
          <>
            <textarea
              className="w-full h-32 p-3 border border-gray-300 focus:border-apple-green focus:ring-1 focus:ring-apple-green outline-none resize-none bg-white font-sans text-sm"
              placeholder="例如：当无法向客户解释我的设计理念时，我感到很尴尬..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              onClick={handleAsk}
              disabled={loading || !input}
              className={`mt-4 w-full py-2 px-4 font-serif font-bold tracking-wider text-white transition-colors ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-apple-green hover:bg-apple-dark'
              }`}
            >
              {loading ? '正在品尝...' : '分析风味'}
            </button>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="mb-4 p-3 bg-white border-l-4 border-apple-green shadow-sm">
              <span className="text-xs uppercase tracking-widest text-apple-dark font-bold">归属类别</span>
              <p className="font-serif text-xl text-apple-dark mt-1">
                {categoryMap[result.category] || result.category}
              </p>
            </div>
            
            <div className="mb-4">
               <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">风味解析</span>
               <p className="text-sm font-sans text-gray-700 mt-1 leading-relaxed">{result.reasoning}</p>
            </div>

            <div className="p-4 border border-apple-sour bg-orange-50 relative mt-6">
               <div className="absolute -top-3 left-4 bg-orange-50 px-2 text-xs text-apple-sour font-bold uppercase">神谕建议</div>
               <p className="font-serif italic text-lg text-apple-sour leading-relaxed">
                 "{result.advice}"
               </p>
            </div>

            <button
              onClick={() => { setResult(null); setInput(''); }}
              className="mt-6 w-full py-2 border border-apple-dark text-apple-dark hover:bg-apple-dark hover:text-white transition-colors font-serif"
            >
              再尝一口
            </button>
          </div>
        )}
      </div>
    </div>
  );
};