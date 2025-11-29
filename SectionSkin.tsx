
import React, { useState, useRef } from 'react';
import { TimelineEvent } from '../types';

const initialEvents: TimelineEvent[] = [
  { 
    id: '01', 
    month: 'JAN', 
    title: '独自京都行', 
    description: '买了一张单程票去京都。空气清脆，像咬下的第一口苹果。我在祗园迷路了，却找到了一种未曾知晓的宁静。', 
    isFirstExperience: true, 
    isChallenge: false,
    images: [
      'https://picsum.photos/seed/kyoto1/600/800', 
      'https://picsum.photos/seed/kyoto2/600/800',
      'https://picsum.photos/seed/kyoto3/600/800',
    ],
    rotation: '-rotate-1',
    tapeColor: 'bg-apple-green',
    handwrittenNote: 'Lost but happy.',
    location: 'Kyoto, Japan'
  },
  { 
    id: '03', 
    month: 'MAR', 
    title: '设计稿被拒', 
    description: '客户评价说“太稚嫩”。失败的酸涩味在嘴里残留了几周。我意识到我的品味并不通用，这刺痛了我的自尊。', 
    isFirstExperience: false, 
    isChallenge: true,
    images: [
      'https://picsum.photos/seed/design_fail/600/800',
      'https://picsum.photos/seed/trash_bin/600/800',
    ],
    rotation: 'rotate-1',
    tapeColor: 'bg-apple-sour',
    handwrittenNote: 'Too raw?',
    location: 'Studio Desk'
  },
  { 
    id: '06', 
    month: 'JUN', 
    title: '搬离旧居', 
    description: '搬着箱子爬上5楼。身体的精疲力竭遇上精神的重置。脱去旧的表皮（和旧家具），为了挤进一个新的外壳。', 
    isFirstExperience: true, 
    isChallenge: false,
    images: [
      'https://picsum.photos/seed/boxes/600/800',
      'https://picsum.photos/seed/empty_room/600/800',
    ],
    rotation: '-rotate-2',
    tapeColor: 'bg-blue-300',
    handwrittenNote: 'New shell.',
    location: 'Apt. 502'
  },
  { 
    id: '08', 
    month: 'AUG', 
    title: '社交尴尬', 
    description: '把咖啡洒在了一位潜在导师的身上。当时只想原地消失。这提醒我，我依然笨拙，依然在成熟中，依然受重力牵引。', 
    isFirstExperience: false, 
    isChallenge: true,
    images: [
      'https://picsum.photos/seed/coffee_spill/600/800',
    ],
    rotation: 'rotate-1',
    tapeColor: 'bg-apple-sour',
    handwrittenNote: 'Oops!',
    location: 'Downtown Cafe'
  },
  { 
    id: '11', 
    month: 'NOV', 
    title: '“咔嚓”时刻', 
    description: '突然意识到，我不需要完美才能变得专业。表皮变硬了一点点，足以保护内部，却未失去感知力。', 
    isFirstExperience: false, 
    isChallenge: false,
    images: [
      'https://picsum.photos/seed/light_bulb/600/800',
      'https://picsum.photos/seed/mirror/600/800',
      'https://picsum.photos/seed/sky/600/800',
    ],
    rotation: '-rotate-1',
    tapeColor: 'bg-apple-green',
    handwrittenNote: 'Click.',
    location: 'Mindset'
  },
];

interface ImageGalleryProps {
  images: string[];
  title: string;
  onUpload: (index: number, file: File) => void;
}

const ImageGallery = ({ images, title, onUpload }: ImageGalleryProps) => {
  const [idx, setIdx] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prev) => (prev + 1) % images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(idx, e.target.files[0]);
    }
  };

  const triggerUpload = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  return (
    <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden group border-b-2 border-gray-100">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Current Image */}
      <img 
        src={images[idx]} 
        alt={`${title} ${idx + 1}`} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 bg-noise opacity-20 mix-blend-multiply pointer-events-none"></div>

      {/* Upload Button (Visible on Hover) */}
      <button 
        onClick={triggerUpload}
        className="absolute top-3 left-3 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-20"
        title="Replace Photo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
          <circle cx="12" cy="13" r="4"></circle>
        </svg>
      </button>

      {/* Navigation Overlays */}
      {images.length > 1 && (
        <>
          <div 
            onClick={prev}
            className="absolute left-0 top-0 bottom-0 w-1/3 opacity-0 group-hover:opacity-100 flex items-center justify-start pl-2 transition-opacity hover:bg-black/5 cursor-w-resize z-10"
          >
            <div className="bg-white/80 backdrop-blur text-apple-dark rounded-full p-2 shadow-sm">
              ←
            </div>
          </div>
          <div 
            onClick={next}
            className="absolute right-0 top-0 bottom-0 w-1/3 opacity-0 group-hover:opacity-100 flex items-center justify-end pr-2 transition-opacity hover:bg-black/5 cursor-e-resize z-10"
          >
             <div className="bg-white/80 backdrop-blur text-apple-dark rounded-full p-2 shadow-sm">
              →
            </div>
          </div>
          
          {/* Counter Badge */}
          <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] px-2 py-1 rounded-full font-sans tracking-widest backdrop-blur-sm z-20">
            {idx + 1} / {images.length}
          </div>

          {/* Stack Indicator */}
          <div className="absolute top-3 right-3 flex gap-1 z-20">
            {images.map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-full shadow-sm ${i === idx ? 'bg-white' : 'bg-white/40'}`}
              ></div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const SectionSkin: React.FC = () => {
  const [events, setEvents] = useState<TimelineEvent[]>(initialEvents);

  const handleImageUpload = (eventId: string, imageIndex: number, file: File) => {
    const newImageUrl = URL.createObjectURL(file);
    setEvents(prev => prev.map(event => {
      if (event.id === eventId) {
        const newImages = [...event.images];
        newImages[imageIndex] = newImageUrl;
        return { ...event, images: newImages };
      }
      return event;
    }));
  };

  return (
    <div className="w-full py-32 px-4 md:px-12 bg-apple-base relative overflow-hidden">
      
      {/* Header Area */}
      <div className="max-w-6xl mx-auto mb-24 relative z-10">
        <div className="flex flex-col md:flex-row items-end gap-8 border-b-2 border-apple-dark/10 pb-12">
           <div>
              <span className="inline-block px-3 py-1 bg-apple-green text-white text-xs font-bold uppercase tracking-widest mb-4 rotate-2">
                Chapter 01
              </span>
              <h2 className="text-7xl md:text-9xl font-serif text-apple-dark leading-[0.85] tracking-tight">
                果皮<span className="block text-4xl md:text-5xl italic text-apple-green opacity-80 mt-2 ml-2">Collection</span>
              </h2>
           </div>
           <div className="md:ml-auto text-right">
             <p className="font-sans text-gray-500 max-w-sm text-sm leading-relaxed mb-2 ml-auto">
               [ The Skin ]<br/>
               收集26岁的表层样本。每一次快门都是一次对现实的切片。
             </p>
             <p className="text-[10px] text-apple-green uppercase font-bold tracking-wider mt-2">
               * Try clicking images to upload yours
             </p>
           </div>
        </div>
      </div>

      {/* Masonry / Strip Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-8 px-4">
        
        {events.map((event, index) => {
          const offsetClass = index % 2 !== 0 ? 'md:mt-24' : 'md:mt-0';
          
          return (
            <div key={event.id} className={`relative group ${offsetClass} ${event.rotation}`}>
              
              {/* The "Poster Strip" Container */}
              <div className="bg-white shadow-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-2xl relative overflow-hidden">
                
                {/* Tape Graphic */}
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 ${event.tapeColor} opacity-80 rotate-1 z-20 mix-blend-multiply shadow-sm`}></div>

                {/* Top Info Bar */}
                <div className="flex justify-between items-center p-3 border-b border-gray-100 bg-gray-50/50">
                  <span className="font-serif font-bold text-2xl text-gray-300">{event.id}</span>
                  <div className="text-[10px] font-sans uppercase tracking-widest text-gray-400 flex flex-col items-end leading-tight">
                    <span>2025</span>
                    <span className="text-apple-dark font-bold">{event.month}</span>
                  </div>
                </div>

                {/* Image Gallery Area */}
                <ImageGallery 
                  images={event.images} 
                  title={event.title} 
                  onUpload={(idx, file) => handleImageUpload(event.id, idx, file)}
                />

                {/* Content Area */}
                <div className="p-6 relative">
                  
                  {/* Location Tag */}
                  {event.location && (
                    <div className="flex items-center gap-1 mb-3 opacity-50">
                      <div className="w-2 h-2 rounded-full border border-apple-dark"></div>
                      <span className="text-[10px] font-sans uppercase tracking-widest">{event.location}</span>
                    </div>
                  )}

                  <h3 className="font-serif text-3xl text-apple-dark mb-4 leading-none font-bold">
                    {event.title}
                  </h3>

                  {/* Decorative Line */}
                  <div className="w-12 h-0.5 bg-apple-green mb-4"></div>

                  <p className="font-serif text-gray-600 text-sm leading-relaxed text-justify mb-8">
                    {event.description}
                  </p>

                  {/* Stickers / Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {event.isFirstExperience && (
                      <span className="px-2 py-1 border border-apple-green text-apple-green text-[10px] font-bold uppercase tracking-wider">
                        First Time
                      </span>
                    )}
                    {event.isChallenge && (
                      <span className="px-2 py-1 bg-apple-sour text-white text-[10px] font-bold uppercase tracking-wider">
                        Sour
                      </span>
                    )}
                  </div>
                  
                  {/* Handwritten Note - Absolute Positioned */}
                  {event.handwrittenNote && (
                    <div className="absolute bottom-4 right-4 transform -rotate-12 pointer-events-none">
                      <span className="font-serif italic text-xl text-red-600 opacity-80 mix-blend-multiply" style={{ fontFamily: '"Brush Script MT", cursive' }}>
                        {event.handwrittenNote}
                      </span>
                    </div>
                  )}
                  
                  {/* Barcode / Footer Deco */}
                  <div className="mt-8 pt-4 border-t border-dashed border-gray-300 flex justify-between items-end opacity-40 hover:opacity-100 transition-opacity">
                     <div className="h-6 w-32 bg-gray-800" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)' }}></div>
                     <span className="text-[9px] font-mono">NO.{event.id}-26-REP</span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}

      </div>
      
      {/* Decorative Bottom */}
      <div className="text-center mt-32">
        <p className="font-serif italic text-gray-400">End of Skin Collection</p>
      </div>

    </div>
  );
};
