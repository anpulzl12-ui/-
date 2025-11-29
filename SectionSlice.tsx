
import React, { useState, useRef } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { HobbyItem, DiaryEntry, MusicItem } from '../types';

// --- Initial Data ---

const initialRadarData = [
  { subject: '输入 Input', A: 90, fullMark: 100 },
  { subject: '输出 Output', A: 50, fullMark: 100 },
  { subject: '快乐 Joy', A: 85, fullMark: 100 },
  { subject: '独处 Solitude', A: 80, fullMark: 100 },
  { subject: '社交 Social', A: 40, fullMark: 100 },
  { subject: '技能 Skill', A: 65, fullMark: 100 },
];

const initialHobbies: HobbyItem[] = [
  {
    id: 'books_movies',
    name: '书影 Books & Films',
    icon: <span className="text-2xl">📚</span>,
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    stats: '50+ Items',
    description: '我的主要输入来源。今年迷恋村上春树的失落感和黑白电影的质感。',
    isNew: false,
    images: []
  },
  {
    id: 'swimming',
    name: '游泳 Swimming',
    icon: <span className="text-2xl">🏊‍♀️</span>,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    stats: '150km Total',
    description: '在水里的时间是完全属于身体的。听不到噪音，只有心跳。',
    isNew: true,
    images: []
  },
  {
    id: 'walking',
    name: '散步 Walking',
    icon: <span className="text-2xl">🚶</span>,
    color: 'text-lime-600',
    bgColor: 'bg-lime-50',
    stats: '300k Steps',
    description: '没有目的地的行走。观察路边的野花和奇怪的招牌。',
    isNew: false,
    images: []
  },
  {
    id: 'podcast',
    name: '播客 Podcast',
    icon: <span className="text-2xl">🎧</span>,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    stats: '200 Hours',
    description: '通勤时的救生圈。听别人的生活，确认自己并不孤单。',
    isNew: false,
    images: []
  },
  {
    id: 'guitar',
    name: '吉他 Guitar',
    icon: <span className="text-2xl">🎸</span>,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    stats: '3 Songs',
    description: '手指长了茧，但能弹出《Blackbird》的那一刻，一切都值了。',
    isNew: false,
    images: []
  },
  {
    id: 'baking',
    name: '烘焙 Baking',
    icon: <span className="text-2xl">🥐</span>,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    stats: '10 Failures',
    description: '面团发酵的过程很治愈。虽然经常烤焦，但厨房的香气是真实的。',
    isNew: true,
    images: []
  },
];

const initialDiaryEntries: DiaryEntry[] = [
  { id: 'd1', month: 'JAN', day: 15, content: '今天的天空是灰蓝色的，像极了我没说出口的那句话。', moodColor: 'bg-gray-200' },
  { id: 'd2', month: 'FEB', day: 28, content: '以为自己长大了，结果因为掉了一个冰淇淋在街上大哭。', moodColor: 'bg-blue-100' },
  { id: 'd3', month: 'APR', day: 10, content: '春天来了，我的过敏也来了。生命力有时候是一种负担。', moodColor: 'bg-green-100' },
  { id: 'd4', month: 'JUL', day: 22, content: '在游泳池底憋气，看着水面破碎的光斑，想永远待在这里。', moodColor: 'bg-cyan-100' },
  { id: 'd5', month: 'SEP', day: 5,  content: '接受了自己的平庸，竟然感到一种前所未有的轻松。', moodColor: 'bg-yellow-100' },
  { id: 'd6', month: 'NOV', day: 11, content: '买了那件很贵的风衣。不仅是为了保暖，是为了像个大人。', moodColor: 'bg-orange-100' },
  { id: 'd7', month: 'DEC', day: 31, content: '你好，27岁。请对我温柔一点，如果不也行，我已经变脆了。', moodColor: 'bg-red-100' },
];

const initialTopSongs: MusicItem[] = [
  { rank: 1, title: 'Nights', artist: 'Frank Ocean' },
  { rank: 2, title: 'Perfect Day', artist: 'Lou Reed' },
  { rank: 3, title: 'Summer Wont Be Back', artist: 'Various' },
];

const initialLiveGigs = ['草莓音乐节 2024', '落日飞车 Tour', '林肯中心爵士乐'];

const initialFavoriteLines = [
  "我们最终都会变成我们假装的样子。",
  "生活不是等待暴风雨过去，而是学会在雨中跳舞。",
  "我想成为一个清脆的人，而不是一个甜蜜的人。"
];

// --- Sub-Components ---

// Radar Chart Component with Edit Controls
const RadarSection = () => {
  const [data, setData] = useState(initialRadarData);
  const [isEditing, setIsEditing] = useState(false);

  const handleSliderChange = (index: number, value: string) => {
    const newData = [...data];
    newData[index].A = Number(value);
    setData(newData);
  };

  return (
    <div className="bg-white p-6 border border-gray-200 shadow-sm relative overflow-visible h-full flex flex-col justify-center group">
      <div className="absolute top-0 right-0 p-2 flex flex-col items-end z-20">
        <span className="text-xs font-mono text-gray-400 opacity-50">FIG.01 ENERGY NET</span>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="text-[10px] uppercase font-bold text-apple-green hover:underline mt-1 bg-white/80 px-1"
        >
          {isEditing ? 'Done' : '调整数据 / Edit'}
        </button>
      </div>

      <h3 className="font-serif text-xl mb-4 text-apple-dark text-center">能量与投入分布</h3>
      
      <div className="h-64 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 10, fontFamily: 'sans-serif' }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="My 26"
              dataKey="A"
              stroke="#9BD64E"
              strokeWidth={2}
              fill="#9BD64E"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Sliders Overlay */}
        {isEditing && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col justify-center px-4 gap-2 z-10 animate-fade-in overflow-y-auto">
            {data.map((item, idx) => (
              <div key={item.subject} className="flex items-center gap-2 text-xs">
                <span className="w-20 text-gray-600 truncate text-right">{item.subject.split(' ')[0]}</span>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={item.A} 
                  onChange={(e) => handleSliderChange(idx, e.target.value)}
                  className="flex-grow accent-apple-green h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="w-8 text-right font-mono text-apple-dark">{item.A}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const HobbyCard = ({ 
  hobby, 
  onUpdate,
  onClick
}: { 
  hobby: HobbyItem; 
  onUpdate: (id: string, field: keyof HobbyItem, value: string) => void;
  onClick: () => void;
}) => (
  <div 
    onClick={onClick}
    className={`p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${hobby.bgColor} bg-opacity-30 relative cursor-pointer`}
  >
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform`}>
        {hobby.icon}
      </div>
      {hobby.isNew && (
        <span className="px-2 py-1 bg-apple-sour text-white text-[10px] font-bold uppercase tracking-widest animate-pulse">
          New!!
        </span>
      )}
    </div>
    
    {/* Use div for display in card to avoid input click interfering with card click */}
    <div className={`font-serif text-xl font-bold mb-1 w-full ${hobby.color} truncate`}>
      {hobby.name}
    </div>
    
    <div className="text-xs font-sans text-gray-500 mb-4 font-bold uppercase tracking-wider w-full">
      {hobby.stats}
    </div>
    
    <p className="font-serif text-sm text-gray-700 leading-relaxed opacity-80 group-hover:opacity-100 w-full line-clamp-3">
      {hobby.description}
    </p>

    <div className="mt-4 pt-2 border-t border-black/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
       <span className="text-[9px] font-bold uppercase text-apple-dark">View Specimens</span>
       <span className="text-lg leading-none">→</span>
    </div>
  </div>
);

interface HobbyDetailModalProps {
  hobby: HobbyItem | null;
  onClose: () => void;
  onUpdate: (id: string, field: keyof HobbyItem, value: any) => void;
  onUpload: (id: string, file: File) => void;
}

const HobbyDetailModal: React.FC<HobbyDetailModalProps> = ({ hobby, onClose, onUpdate, onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  if (!hobby) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-apple-dark/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      <div className="relative w-full max-w-2xl bg-white shadow-2xl max-h-[90vh] overflow-hidden flex flex-col animate-slide-up border-t-4 border-apple-green">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-apple-sour hover:text-white transition-colors"
        >
          &times;
        </button>

        {/* Header */}
        <div className={`p-8 ${hobby.bgColor} bg-opacity-40 border-b border-gray-100`}>
           <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl bg-white p-2 rounded-full shadow-sm">{hobby.icon}</span>
              <div>
                 <input 
                  className="font-serif text-3xl font-bold bg-transparent border-none p-0 focus:ring-0 text-apple-dark w-full"
                  value={hobby.name}
                  onChange={(e) => onUpdate(hobby.id, 'name', e.target.value)}
                 />
                 <input 
                  className="font-sans text-xs font-bold uppercase tracking-widest text-gray-500 bg-transparent border-none p-0 focus:ring-0 w-full"
                  value={hobby.stats}
                  onChange={(e) => onUpdate(hobby.id, 'stats', e.target.value)}
                 />
              </div>
           </div>
           
           <textarea 
             className="w-full bg-transparent border-none p-0 focus:ring-0 font-serif text-gray-700 leading-relaxed resize-none text-lg"
             rows={3}
             value={hobby.description}
             onChange={(e) => onUpdate(hobby.id, 'description', e.target.value)}
           />
        </div>

        {/* Image Gallery Grid */}
        <div className="flex-grow overflow-y-auto p-8 bg-[#fdfbf7]">
           <div className="flex justify-between items-end mb-6 border-b border-gray-200 pb-2">
              <h4 className="font-serif text-xl text-gray-800">兴趣切片 / <span className="italic text-gray-500">Snippets</span></h4>
              <span className="text-[10px] uppercase text-gray-400">{hobby.images?.length || 0} ITEMS RECORDED</span>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Upload Button Block */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-apple-green hover:bg-apple-green/5 transition-colors group"
              >
                <span className="text-3xl text-gray-300 group-hover:text-apple-green mb-2">+</span>
                <span className="text-[10px] font-bold uppercase text-gray-400 group-hover:text-apple-green">Upload Photo</span>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) onUpload(hobby.id, e.target.files[0]);
                  }}
                />
              </div>

              {/* Images */}
              {hobby.images?.map((img, idx) => (
                <div key={idx} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden shadow-sm">
                   <img src={img} alt="Snippet" className="w-full h-full object-cover" />
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors pointer-events-none"></div>
                </div>
              ))}
           </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-between items-center">
           <span className="text-[10px] text-gray-400 uppercase">Changes saved automatically</span>
           <button 
             onClick={onClose}
             className="px-6 py-2 bg-apple-dark text-white font-sans text-xs font-bold uppercase tracking-widest hover:bg-apple-green transition-colors"
           >
             Save & Exit
           </button>
        </div>

      </div>
    </div>
  );
};

const ListSection = () => {
  const [songs, setSongs] = useState<MusicItem[]>(initialTopSongs);
  const [gigs, setGigs] = useState<string[]>(initialLiveGigs);
  const [quotes, setQuotes] = useState<string[]>(initialFavoriteLines);

  // --- Music Handlers ---
  const updateSong = (index: number, field: keyof MusicItem, value: string) => {
    const newSongs = [...songs];
    // @ts-ignore
    newSongs[index][field] = value;
    setSongs(newSongs);
  };
  const addSong = () => {
    setSongs([...songs, { rank: songs.length + 1, title: 'Song Title', artist: 'Artist' }]);
  };
  const removeSong = (index: number) => {
    setSongs(songs.filter((_, i) => i !== index));
  };

  // --- Gigs Handlers ---
  const updateGig = (index: number, value: string) => {
    const newGigs = [...gigs];
    newGigs[index] = value;
    setGigs(newGigs);
  };
  const addGig = () => setGigs([...gigs, 'New Event 2025']);
  const removeGig = (index: number) => setGigs(gigs.filter((_, i) => i !== index));

  // --- Quotes Handlers ---
  const updateQuote = (index: number, value: string) => {
    const newQuotes = [...quotes];
    newQuotes[index] = value;
    setQuotes(newQuotes);
  };
  const addQuote = () => setQuotes([...quotes, '在此输入新的台词或金句...']);
  const removeQuote = (index: number) => setQuotes(quotes.filter((_, i) => i !== index));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#fffbf0] p-8 border border-gray-200 relative">
     {/* Tape */}
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-yellow-200/80 rotate-1 shadow-sm mix-blend-multiply"></div>

    {/* Music & Gigs Column */}
    <div>
      <h4 className="font-serif text-lg font-bold text-apple-dark mb-4 border-b border-gray-300 pb-2">年度循环 / Top Loop</h4>
      <ul className="space-y-3">
        {songs.map((song, index) => (
          <li key={index} className="flex items-center gap-3 font-sans text-sm group relative">
            <span className="text-apple-green font-bold text-lg italic w-6">0{index + 1}</span>
            <div className="flex-grow">
              <input 
                className="text-gray-800 font-medium w-full bg-transparent border-none p-0 focus:ring-0 placeholder-gray-300"
                value={song.title}
                onChange={(e) => updateSong(index, 'title', e.target.value)}
              />
              <input 
                className="text-gray-500 text-xs uppercase w-full bg-transparent border-none p-0 focus:ring-0 placeholder-gray-300"
                value={song.artist}
                onChange={(e) => updateSong(index, 'artist', e.target.value)}
              />
            </div>
            <button 
              onClick={() => removeSong(index)}
              className="absolute -right-2 top-1/2 -translate-y-1/2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity px-2"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <button 
        onClick={addSong}
        className="mt-3 w-full border border-dashed border-gray-300 text-gray-400 text-xs py-1 hover:border-apple-green hover:text-apple-green transition-colors"
      >
        + Add Song
      </button>

      <div className="mt-8">
        <h4 className="font-serif text-lg font-bold text-apple-dark mb-4 border-b border-gray-300 pb-2">现场 / Live</h4>
        <div className="flex flex-wrap gap-2">
           {gigs.map((gig, index) => (
             <div key={index} className="relative group">
               <div className="px-3 py-1 bg-white border border-gray-300 text-xs text-gray-600 shadow-[2px_2px_0px_rgba(0,0,0,0.1)] flex items-center">
                 <span className="mr-1">🎫</span>
                 <input 
                    className="bg-transparent border-none p-0 focus:ring-0 w-auto min-w-[80px] text-xs text-gray-600"
                    value={gig}
                    onChange={(e) => updateGig(index, e.target.value)}
                 />
               </div>
               <button 
                  onClick={() => removeGig(index)}
                  className="absolute -top-2 -right-2 bg-white rounded-full w-4 h-4 flex items-center justify-center text-gray-400 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-xs border border-gray-200"
                >
                  ×
                </button>
             </div>
           ))}
           <button 
             onClick={addGig}
             className="px-3 py-1 border border-dashed border-gray-300 text-xs text-gray-400 hover:border-apple-green hover:text-apple-green transition-colors"
           >
             +
           </button>
        </div>
      </div>
    </div>

    {/* Quotes Column */}
    <div>
       <h4 className="font-serif text-lg font-bold text-apple-dark mb-4 border-b border-gray-300 pb-2">台词 / Lines</h4>
       <div className="space-y-6">
         {quotes.map((line, i) => (
           <blockquote key={i} className="font-serif italic text-gray-600 text-sm relative pl-4 border-l-2 border-apple-green group">
             <textarea 
               className="w-full bg-transparent border-none p-0 focus:ring-0 resize-none overflow-hidden"
               rows={2}
               value={line}
               onChange={(e) => updateQuote(i, e.target.value)}
             />
             <button 
                onClick={() => removeQuote(i)}
                className="absolute -right-4 top-0 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity text-xl leading-none px-2"
              >
                ×
              </button>
           </blockquote>
         ))}
       </div>
       <button 
        onClick={addQuote}
        className="mt-6 w-full border border-dashed border-gray-300 text-gray-400 text-xs py-2 hover:border-apple-green hover:text-apple-green transition-colors"
      >
        + Add Quote
      </button>
    </div>
  </div>
);
};

const DiarySlider = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>(initialDiaryEntries);

  const handleTextChange = (id: string, newText: string) => {
    setEntries(prev => prev.map(e => e.id === id ? { ...e, content: newText } : e));
  };

  const handleImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setEntries(prev => prev.map(entry => 
        entry.id === id ? { ...entry, image: result } : entry
      ));
    };
    reader.readAsDataURL(file);
  };

  const addNewEntry = () => {
    const newEntry: DiaryEntry = {
      id: `new-${Date.now()}`,
      month: 'NEW',
      day: new Date().getDate(),
      content: '点击编辑你的新日记...',
      moodColor: 'bg-gray-100',
    };
    setEntries([...entries, newEntry]);
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-8 pt-4 flex gap-6 snap-x px-4">
      {entries.map((entry) => (
        <DiaryCard 
          key={entry.id} 
          entry={entry} 
          onTextChange={handleTextChange} 
          onImageUpload={handleImageUpload} 
        />
      ))}
      
      {/* Add New Button */}
      <div 
        onClick={addNewEntry}
        className="flex-shrink-0 w-72 h-[420px] border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-apple-green hover:bg-apple-green/5 transition-colors snap-center group"
      >
        <div className="w-16 h-16 rounded-full bg-gray-100 group-hover:bg-apple-green text-gray-400 group-hover:text-white flex items-center justify-center text-4xl mb-4 transition-colors">
          +
        </div>
        <p className="font-serif text-gray-400 font-bold">Add New Slice</p>
      </div>

       <div className="flex-shrink-0 w-12 flex items-center justify-center text-gray-300 font-serif italic text-sm">
          End of 2024
       </div>
    </div>
  );
};

// Extracted Card Component for cleaner state management logic
const DiaryCard = ({ 
  entry, 
  onTextChange, 
  onImageUpload 
}: { 
  entry: DiaryEntry; 
  onTextChange: (id: string, txt: string) => void; 
  onImageUpload: (id: string, file: File) => void;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`flex-shrink-0 w-72 ${entry.moodColor} p-6 relative snap-center shadow-md rotate-1 hover:rotate-0 transition-transform duration-300 flex flex-col min-h-[420px]`}>
      
      {/* Tape */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/50 rotate-2 shadow-sm mix-blend-overlay"></div>

      {/* Holes */}
      <div className="absolute top-2 left-0 w-full h-4 flex justify-between px-4">
         <div className="w-3 h-3 rounded-full bg-apple-base/80 shadow-inner"></div>
         <div className="w-3 h-3 rounded-full bg-apple-base/80 shadow-inner"></div>
      </div>
      
      {/* Date Header */}
      <div className="flex justify-between items-baseline mb-4 border-b border-black/10 pb-2 mt-4">
        <input 
          className="font-serif text-2xl font-bold text-gray-800 bg-transparent border-none w-16 p-0 focus:ring-0 uppercase"
          value={entry.month}
          onChange={(e) => {
             // Logic to update month could be moved up if needed, currently read-only display based on design
          }}
          readOnly // Simplifying month edit for now to keep ID stable
        />
        <span className="font-mono text-lg text-gray-500">{entry.day}</span>
      </div>

      {/* Image Area */}
      <div 
        onClick={triggerUpload}
        className="w-full aspect-square bg-white/50 mb-4 border border-dashed border-gray-400/50 flex items-center justify-center cursor-pointer overflow-hidden group hover:border-apple-dark transition-colors relative"
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={(e) => {
            if (e.target.files?.[0]) onImageUpload(entry.id, e.target.files[0]);
          }}
        />
        
        {entry.image ? (
          <>
            <img src={entry.image} alt="Diary" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold uppercase transition-opacity">
              Change Photo
            </div>
          </>
        ) : (
          <div className="text-center opacity-40 group-hover:opacity-80">
            <span className="text-2xl block mb-1">📷</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Add Photo</span>
          </div>
        )}
      </div>

      {/* Text Content */}
      <textarea
        className="font-serif text-sm text-gray-800 leading-relaxed bg-transparent border-none resize-none focus:ring-0 w-full flex-grow p-0 outline-none placeholder-gray-400/70 min-h-[100px]"
        value={entry.content}
        onChange={(e) => onTextChange(entry.id, e.target.value)}
        placeholder="写下这一刻的感受..."
      />
      
      {/* Footer deco */}
      <div className="mt-4 pt-2 border-t border-black/5 text-[9px] font-sans text-gray-400 text-right uppercase tracking-wider">
        Private Record
      </div>
    </div>
  );
};

// --- Main Component ---

export const SectionSlice: React.FC = () => {
  const [hobbies, setHobbies] = useState<HobbyItem[]>(initialHobbies);
  const [activeHobbyId, setActiveHobbyId] = useState<string | null>(null);

  const handleHobbyUpdate = (id: string, field: keyof HobbyItem, value: any) => {
    setHobbies(prev => prev.map(h => 
      h.id === id ? { ...h, [field]: value } : h
    ));
  };

  const handleHobbyImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setHobbies(prev => prev.map(h => {
        if (h.id === id) {
          return { ...h, images: [...(h.images || []), result] };
        }
        return h;
      }));
    };
    reader.readAsDataURL(file);
  }

  const activeHobby = hobbies.find(h => h.id === activeHobbyId) || null;

  return (
    <div className="max-w-6xl mx-auto py-24 px-4 bg-white border-t border-b border-gray-100 relative">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-5xl md:text-7xl font-serif text-apple-dark mb-4 tracking-tight">
          Part II: 切片
        </h2>
        <div className="inline-block bg-apple-green px-4 py-1 rotate-2">
          <p className="font-serif text-white text-lg italic tracking-widest">The Slice & Hobby Lab</p>
        </div>
        <p className="font-sans text-gray-500 mt-6 max-w-xl mx-auto text-sm leading-relaxed">
           这是我的实验室。我在这里投入时间，收获快乐、技能或仅仅是平静。
           这里有我喜欢的台词，循环的歌，和藏在日记里的秘密。
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        
        {/* Left: Radar Chart (1 col) */}
        <div className="lg:col-span-1 min-h-[300px]">
          <RadarSection />
        </div>

        {/* Right: Lists (2 cols) */}
        <div className="lg:col-span-2">
           <ListSection />
        </div>
      </div>

      {/* Hobby Grid (3 cols) */}
      <h3 className="font-serif text-2xl text-apple-dark mb-8 pl-4 border-l-4 border-apple-green">
        兴趣标本 / Hobby Specimens
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
        {hobbies.map(hobby => (
          <HobbyCard 
            key={hobby.id} 
            hobby={hobby} 
            onUpdate={handleHobbyUpdate}
            onClick={() => setActiveHobbyId(hobby.id)}
          />
        ))}
      </div>

      {/* Diary Section */}
      <div className="bg-apple-base/50 py-12 px-0 border-t border-dashed border-gray-300">
         <div className="flex justify-between items-end mb-8 max-w-4xl mx-auto px-6">
            <h3 className="font-serif text-2xl text-apple-dark">
              私人切片 / <span className="italic text-gray-400">Emotional Scraps</span>
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-apple-green font-bold animate-pulse">
              ← Scroll & Edit →
            </span>
         </div>
         <DiarySlider />
      </div>

      {/* Modals */}
      <HobbyDetailModal 
        hobby={activeHobby} 
        onClose={() => setActiveHobbyId(null)}
        onUpdate={handleHobbyUpdate}
        onUpload={handleHobbyImageUpload}
      />

    </div>
  );
};
