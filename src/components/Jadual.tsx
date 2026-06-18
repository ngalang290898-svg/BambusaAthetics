import { useState } from 'react';
import { SCHEDULE_DATA } from '../data';
import { CalendarCheck, MapPin, Clock, CircleDot, ChevronRight, CheckCircle2, Play, Hourglass } from 'lucide-react';
import { ScheduleItem } from '../types';

export default function Jadual() {
  const [activeDate, setActiveDate] = useState<'3 Julai' | '5 Julai'>('3 Julai');

  const filteredSchedule = SCHEDULE_DATA.filter((s) => s.date === activeDate);

  const getStatusBadge = (status: ScheduleItem['status']) => {
    switch (status) {
      case 'Selesai':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 uppercase">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Selesai
          </span>
        );
      case 'Aktif':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider bg-brand-red/15 border border-brand-red/30 text-brand-red uppercase animate-pulse">
            <Play className="w-3 h-3 text-brand-red fill-current" /> Sedang Berlangsung
          </span>
        );
      case 'Akan Datang':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider bg-white/5 border border-white/10 text-gray-400 uppercase">
            <Hourglass className="w-3 h-3 text-gray-500" /> Akan Datang
          </span>
        );
    }
  };

  const getCategoryClass = (category: ScheduleItem['category']) => {
    switch (category) {
      case 'Balapan':
        return 'border-l-4 border-brand-red pl-4';
      case 'Padang':
        return 'border-l-4 border-brand-gold pl-4';
      case 'Upacara':
        return 'border-l-4 border-sky-400 pl-4';
      default:
        return 'border-l-4 border-gray-600 pl-4';
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-12 animate-fade-in text-left">
      
      {/* Header Panel */}
      <div className="text-center md:text-left flex flex-col gap-2">
        <span className="text-xs font-mono tracking-widest text-brand-red font-semibold uppercase">
          TENTATIF & SUSUNAN ATUR CARA RASMI
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
          Jadual Kejohanan Olahraga
        </h1>
        <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
          Jadual Sektor Padang & Temasya Sukan Perasmian Utama
        </p>
        <div className="h-[2px] w-24 bg-brand-red mt-2 mx-auto md:mx-0" />
      </div>

      {/* Interactive Slaid Selector for 3 Julai vs 5 Julai */}
      <div className="flex glass-panel rounded-xl p-1.5 w-full md:w-fit gap-2 self-center md:self-start">
        {[
          { key: '3 Julai', title: '3 Julai 2026 (Acara Padang)' },
          { key: '5 Julai', title: '5 Julai 2026 (Temasya Sukan)' }
        ].map((btn) => (
          <button
            key={btn.key}
            onClick={() => setActiveDate(btn.key as any)}
            className={`w-full md:w-auto px-6 py-3 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-widest transition-all cursor-pointer ${
              activeDate === btn.key 
                ? 'text-white bg-brand-red shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {btn.title}
          </button>
        ))}
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-white/10 ml-4 md:ml-32 pl-6 sm:pl-8 py-2 flex flex-col gap-8 md:gap-12">
        {filteredSchedule.map((item) => (
          <div key={item.id} className="relative flex flex-col gap-3 group">
            
            {/* Hour marker for desktop alignment */}
            <div className="hidden md:flex absolute right-full mr-12 top-0 text-right flex-col gap-1 w-24 items-end">
              <span className="font-display text-2xl text-white tracking-widest">{item.time}</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold font-bold">Waktu</span>
            </div>

            {/* Circle dot on the timeline axis */}
            <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 bg-brand-bg rounded-full border-2 border-brand-red flex items-center justify-center shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-ping" />
            </span>

            {/* Timeline content body */}
            <div className={`glass-panel glass-panel-hover p-5 sm:p-6 rounded-2xl transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${getCategoryClass(item.category)}`}>
              
              <div className="flex flex-col gap-2">
                
                {/* Mobile time display */}
                <div className="flex md:hidden items-center gap-1.5 text-brand-gold">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono text-sm font-bold">{item.time}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                  {item.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">
                  <span className="text-xs text-brand-gold font-mono uppercase tracking-widest bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/20">
                    Disiplin {item.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" /> {item.location}
                  </span>
                </div>
              </div>

              {/* Status block */}
              <div className="shrink-0 w-fit md:text-right flex flex-col gap-1.5">
                {getStatusBadge(item.status)}
              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
