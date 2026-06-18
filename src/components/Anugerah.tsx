import { AWARDS_DATA } from '../data';
import { Trophy, Medal, Crown, Star, Sparkles, ShieldAlert } from 'lucide-react';

export default function Anugerah() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-12 animate-fade-in text-left">
      
      {/* Header Panel */}
      <div className="text-center md:text-left flex flex-col gap-2">
        <span className="text-xs font-mono tracking-widest text-[#D4AF37] font-semibold uppercase">
          KAPSTOL REKOD & PENGHARGAAN TERTIARI
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
          Anugerah Hebat Kejohanan
        </h1>
        <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
          Kemuncak penghormatan bagi wira dan wirawati gagah perkasa MSS SKB 2026
        </p>
        <div className="h-[2px] w-24 bg-brand-gold mt-2 mx-auto md:mx-0" />
      </div>

      {/* Main Awards Show Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {AWARDS_DATA.map((award) => {
          const isJohan = award.id === 'award_johan';
          return (
            <div 
              key={award.id}
              className={`relative rounded-3xl p-6 sm:p-8 overflow-hidden flex flex-col gap-6 justify-between transition-all duration-300 hover:scale-[1.01] glass-panel ${
                isJohan 
                  ? 'border-[#D4AF37]/45 gold-glow shadow-lg' 
                  : 'border-white/10'
              }`}
            >
              {/* Gold light burst inside card */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-brand-gold/10 rounded-full blur-[90px]" />
              
              <div className="relative flex flex-col sm:flex-row gap-6 items-start">
                
                {/* Trophy Graphic Container */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-black/45 border border-brand-gold/25 overflow-hidden shrink-0 flex items-center justify-center p-2.5">
                  <img 
                    src={award.image} 
                    alt={award.title} 
                    className="w-full h-full object-contain brightness-110 drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]"
                    onError={(e) => {
                      // Fallback visual icon on error
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 py-1 bg-brand-gold/15 backdrop-blur-md text-center text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider">
                    TERULUNG
                  </div>
                </div>

                {/* Title & info list */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="p-1 px-2.5 rounded bg-brand-gold/10 border border-brand-gold/25 text-brand-gold font-mono text-[9px] font-bold uppercase tracking-wider">
                      ANUGERAH UTAMA
                    </span>
                    {isJohan && (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-white bg-brand-red/90 border border-brand-red px-2 py-0.5 rounded uppercase tracking-wider">
                        <Crown className="w-3 h-3 text-brand-gold fill-current" /> Prestij
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl text-white uppercase tracking-wide">
                    {award.title}
                  </h3>
                  
                  <p className="text-xs font-mono text-brand-gold font-bold uppercase tracking-widest leading-none">
                    {award.subtitle}
                  </p>
                </div>
              </div>

              {/* Award Details body */}
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {award.description}
                </p>

                {/* Recipient Details display */}
                <div className="grid grid-cols-2 gap-4 bg-black/35 border border-white/5 rounded-2xl p-4">
                  <div>
                    <span className="text-[9px] font-mono uppercase text-gray-400 block">Penerima Rasmi</span>
                    <span className="text-sm font-bold text-white mt-1 block truncate">
                      {award.winner}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono uppercase text-brand-gold block">Ganjaran Kemenangan</span>
                    <span className="text-xs font-semibold text-gray-200 mt-1 block line-clamp-1">
                      {award.prize}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
                <span className="text-[10px] font-mono text-gray-400">Peringkat Sekolah Rendah</span>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-brand-gold fill-current" />
                  <Star className="w-4 h-4 text-brand-gold fill-current" />
                  <Star className="w-4 h-4 text-brand-gold fill-current" />
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
