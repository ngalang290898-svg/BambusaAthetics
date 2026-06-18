import { useState } from 'react';
import { EVENTS_DATA } from '../data';
import * as Icons from 'lucide-react';
import { AthleticEvent } from '../types';

export default function Acara() {
  const [filter, setFilter] = useState<'Semua' | 'Balapan' | 'Padang'>('Semua');

  const filteredEvents = EVENTS_DATA.filter((e) => {
    if (filter === 'Semua') return true;
    return e.category === filter;
  });

  // Dynamic Lucide Icon picker helper
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Flame;
    return <IconComponent className="w-5 h-5" />;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-12 animate-fade-in text-left">
      
      {/* Header Panel */}
      <div className="text-center md:text-left flex flex-col gap-2">
        <span className="text-xs font-mono tracking-widest text-brand-red font-semibold uppercase">
          KLASIFIKASI DISIPLIN OLAHRAGA
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
          Senarai Acara Kejohanan
        </h1>
        <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
          Acara Padang & Balapan Rasmi Temasya Sukan Olahraga MSS SK Bebuloh 2026
        </p>
        <div className="h-[2px] w-24 bg-brand-red mt-2 mx-auto md:mx-0" />
      </div>

      {/* Interactive Tabs Menu */}
      <div className="flex border-b border-white/10 w-fit pb-1 gap-2 mx-auto md:mx-0">
        {(['Semua', 'Balapan', 'Padang'] as const).map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                isActive 
                  ? 'text-white bg-brand-red' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat === 'Semua' ? 'Semua Acara' : `Acara ${cat}`}
            </button>
          );
        })}
      </div>

      {/* Grid of Athletics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((item) => (
          <div 
            key={item.id}
            className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col gap-4 relative"
          >
            {/* Visual top bar distinguishing Track (Red) vs Field (Gold) */}
            <div className={`absolute top-0 left-0 w-full h-[3px] rounded-t-2xl ${
              item.category === 'Balapan' ? 'bg-brand-red' : 'bg-brand-gold'
            }`} />

            <div className="flex items-start justify-between">
              {/* Icon Container */}
              <div className={`p-3 rounded-xl border ${
                item.category === 'Balapan' 
                  ? 'bg-brand-red/10 border-brand-red/20 text-brand-red' 
                  : 'bg-brand-gold/10 border-brand-gold/20 text-brand-gold'
              }`}>
                {renderIcon(item.icon)}
              </div>

              {/* Badges */}
              <div className="flex flex-col items-end gap-1.5 text-right">
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono uppercase ${
                  item.category === 'Balapan' 
                    ? 'text-brand-red bg-brand-red/10 border border-brand-red/20' 
                    : 'text-brand-gold bg-brand-gold/10 border border-brand-gold/20'
                }`}>
                  ACARA {item.category.toUpperCase()}
                </span>
                
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                  {item.ageGroup} &bull; {item.gender}
                </span>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl text-white uppercase tracking-wider block">
                {item.name}
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed mt-2">
                {item.description}
              </p>
            </div>

            {/* Rekod Baharu Highlight Pane if available */}
            {item.records && (
              <div className="mt-auto pt-4 border-t border-white/5 bg-[#081220]/40 border border-white/5 rounded-xl p-3 flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-brand-gold uppercase tracking-widest font-bold">REKOD KEJOHANAN</span>
                  <span className="text-gray-500">{item.records.year}</span>
                </div>
                
                <div className="flex justify-between items-baseline">
                  <span className="text-sm font-bold text-white truncate max-w-[150px]">
                    {item.records.holder}
                  </span>
                  <span className="text-xs font-mono font-bold text-brand-gold tracking-widest">
                    {item.records.record}
                  </span>
                </div>
                
                <div className="text-[10px] text-gray-400">
                  Wakil Rumah Sukan: <span className="font-semibold text-white">{item.records.house}</span>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}
