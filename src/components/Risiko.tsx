import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RISK_MANAGEMENT_DATA } from '../data';
import { AlertOctagon, AlertTriangle, ShieldCheck, HelpCircle, ChevronRight, Activity, Eye, RefreshCw, Layers } from 'lucide-react';

export default function Risiko() {
  const [expandedRisk, setExpandedRisk] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    if (expandedRisk === id) {
      setExpandedRisk(null);
    } else {
      setExpandedRisk(id);
    }
  };

  // Get corresponding warning-themed color structures & icons
  const getRiskMeta = (hazard: string) => {
    const textLower = hazard.toLowerCase();
    if (textLower.includes('cuaca')) {
      return {
        label: 'Kategori: Faktor Alam',
        badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
        borderColor: 'border-amber-500/20 active:border-amber-500/50',
        glowBg: 'from-amber-500/5 via-transparent to-transparent',
        icon: <AlertTriangle className="w-5 h-5 text-amber-500" />
      };
    }
    if (textLower.includes('kecederaan')) {
      return {
        label: 'Kategori: Kebajikan & Kesihatan',
        badgeColor: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
        borderColor: 'border-rose-500/20 active:border-rose-500/50',
        glowBg: 'from-rose-500/5 via-transparent to-transparent',
        icon: <Activity className="w-5 h-5 text-rose-500" />
      };
    }
    if (textLower.includes('kehilangan')) {
      return {
        label: 'Kategori: Kawalan Sempadan',
        badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
        borderColor: 'border-sky-500/20 active:border-sky-500/50',
        glowBg: 'from-sky-500/5 via-transparent to-transparent',
        icon: <Eye className="w-5 h-5 text-sky-400" />
      };
    }
    if (textLower.includes('peralatan') || textLower.includes('pa system')) {
      return {
        label: 'Kategori: Logistik Teknikal',
        badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        borderColor: 'border-purple-500/20 active:border-purple-500/50',
        glowBg: 'from-purple-500/5 via-transparent to-transparent',
        icon: <RefreshCw className="w-5 h-5 text-purple-400" />
      };
    }
    return {
      label: 'Kategori: Kebajikan & Hidrasi',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      borderColor: 'border-emerald-500/20 active:border-emerald-500/50',
      glowBg: 'from-emerald-500/5 via-transparent to-transparent',
      icon: <Layers className="w-5 h-5 text-emerald-400" />
    };
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-10 animate-fade-in text-left">
      
      {/* 1. SECTION TITLE & OPERATIONS INSIGHT */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-6 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] font-semibold uppercase flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse" />
            Dokumen Keselamatan Kokurikulum (Rajah 16.0)
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
            Pengurusan Risiko
          </h1>
          <p className="text-xs sm:text-sm font-mono text-gray-400 uppercase tracking-widest mt-0.5">
            Pelan Pencegahan & Mitigasi Rasmi Temasya Sukan Olahraga SKB
          </p>
        </div>
        
        <div className="bg-brand-card/30 border border-white/10 rounded-xl px-4 py-3 max-w-md flex items-start gap-2.5">
          <AlertOctagon className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-300 leading-relaxed">
            <strong>Komitmen Sukan Selamat:</strong> Setiap ancaman telah dianalisis secara menyeluruh dalam Kertas Kerja bagi merumuskan langkah perlindungan terbaik demi kebajikan murid.
          </p>
        </div>
      </div>

      {/* 2. MAIN ACCORDION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Brief intro card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0b1424] border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
            <span className="text-[10px] font-mono tracking-widest bg-brand-red/10 border border-brand-red/25 text-brand-red px-2.5 py-1 rounded w-fit uppercase font-bold">
              Standard Piawaian
            </span>
            <h2 className="font-display text-2xl text-white uppercase tracking-wider">
              Pelan Kesiapsiagaan
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Disiplin olahraga memerlukan komitmen keselamatan yang tinggi. Kami menggariskan rantaian tindakan pantas di antara Pengurus Kejohanan, stesen perubatan dan ketua rumah sukan bagi menyahut cabaran di padang.
            </p>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-3.5">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand-red" />
                <span className="text-xs text-gray-300">Pematuhan Dasar 1Murid 1Sukan</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand-gold" />
                <span className="text-xs text-gray-300">Evakuasi Pantas Klinik & Hospital</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-gray-300">Stesen Hidrasi Serta Kawalan Suhu</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Expandable Cards (Accordion Style) */}
        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h3 className="font-mono text-xs text-gray-400 uppercase tracking-widest font-bold">
              Senarai Pemantauan Gunaan Logistik (Operational Risks)
            </h3>
            <span className="text-[10px] font-mono text-brand-gold bg-brand-gold/5 border border-brand-gold/15 px-2 py-0.5 rounded">
              {RISK_MANAGEMENT_DATA.length} Risiko Dikesan
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {RISK_MANAGEMENT_DATA.map((item, idx) => {
              const meta = getRiskMeta(item.hazard);
              const isExpanded = expandedRisk === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => handleToggle(item.id)}
                  className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isExpanded
                      ? 'bg-[#12233f] border-brand-gold/50 shadow-2xl'
                      : 'bg-[#0f192b]/80 hover:bg-[#121c2e] border-white/5 hover:border-white/10 hover:-translate-y-0.5'
                  }`}
                >
                  {/* Glowing border simulation on top when expanded */}
                  {isExpanded && (
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-red via-[#D4AF37] to-brand-red animate-pulse" />
                  )}

                  <div className="p-5 sm:p-6 flex flex-col gap-4">
                    
                    {/* Header Row (Always visible) */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1.5 text-left">
                        {/* Meta badge */}
                        <div className="flex flex-wrap gap-2 items-center">
                          <span className={`text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 border rounded-full font-bold ${meta.badgeColor}`}>
                            {meta.label}
                          </span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase">
                            RISK-0{idx + 1}
                          </span>
                        </div>
                        {/* Title (Hazard) */}
                        <h4 className="text-base sm:text-lg font-bold text-white tracking-wide uppercase mt-1 group-hover:text-brand-gold transition-colors">
                          {item.hazard.split('(')[0].trim()}
                        </h4>
                        {item.hazard.includes('(') && (
                          <span className="text-xs text-gray-400 normal-case leading-relaxed">
                            ({item.hazard.split('(')[1]}
                          </span>
                        )}
                      </div>
                      
                      {/* Interactive Chevron */}
                      <button className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                        isExpanded
                          ? 'border-brand-gold bg-brand-gold/10 text-brand-gold rotate-90 shadow-lg'
                          : 'border-white/10 text-gray-400 group-hover:border-white/20'
                      }`}>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Expandable Details Area */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="border-t border-white/10 pt-5 flex flex-col gap-5 text-left cursor-default"
                          onClick={(e) => e.stopPropagation()} // Stop bubble up
                        >
                          {/* 1. Potential Impact */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-black/40 p-4 rounded-xl border border-white/5">
                            <div className="md:col-span-3">
                              <span className="text-[10px] font-mono text-brand-red uppercase tracking-widest font-bold flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                                Impak Jangkaan
                              </span>
                            </div>
                            <div className="md:col-span-9">
                              <p className="text-xs sm:text-sm font-semibold text-white tracking-wide leading-relaxed">
                                {item.impact}
                              </p>
                            </div>
                          </div>

                          {/* 2. Mitigation Strategies */}
                          <div className="flex flex-col gap-3">
                            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 shrink-0" />
                              Langkah Pencegahan & Pelan Tindakan
                            </span>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                              {item.mitigation.map((strat, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="bg-white/5 border border-white/5 p-3 rounded-lg flex gap-2.5 items-start bg-gradient-to-tr from-brand-bg/50 to-transparent hover:border-white/10 transition-all"
                                >
                                  <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5">
                                    0{sIdx + 1}
                                  </span>
                                  <span className="text-gray-300 leading-relaxed">
                                    {strat}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
