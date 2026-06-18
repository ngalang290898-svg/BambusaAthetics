import { OFFICIAL_INFO } from '../data';
import { Mail, Phone, MapPin, ShieldAlert, Award, ArrowUp } from 'lucide-react';
import { Page } from '../types';

interface PageFooterProps {
  onPageChange: (page: Page) => void;
}

export default function PageFooter({ onPageChange }: PageFooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-auto border-t border-white/10 bg-[#0F1C33]/30 backdrop-blur-md overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-brand-red/50 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* Main School & Event Identity Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={OFFICIAL_INFO.schoolLogo} 
                alt="SKB Logo" 
                className="h-10 w-auto object-contain brightness-110"
              />
              <div>
                <h4 className="font-display tracking-wider text-white text-lg">
                  {OFFICIAL_INFO.eventName}
                </h4>
                <p className="text-xs font-mono text-brand-gold">
                  MSS SK KEBANGSAAN BEBULOH 2026
                </p>
              </div>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              Temasya Sukan Olahraga MSS SK Kebangsaan Bebuloh merupakan kemuncak kecemerlangan sukan peringkat sekolah bagi melahirkan modal insan berdaya saing, sihat, dan gigih berjuang.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-3">
            <h5 className="text-sm font-semibold tracking-wider text-white uppercase font-mono border-b border-white/10 pb-2">
              Pautan Pantas
            </h5>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => { onPageChange('utama'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Laman Utama
              </button>
              <button 
                onClick={() => { onPageChange('mengenai'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Mengenai Temasya
              </button>
              <button 
                onClick={() => { onPageChange('rumah_sukan'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Rumah Sukan
              </button>
              <button 
                onClick={() => { onPageChange('acara'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Senarai Acara
              </button>
              <button 
                onClick={() => { onPageChange('jadual'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Jadual Hari Sukan
              </button>
              <button 
                onClick={() => { onPageChange('anugerah'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Anugerah Utama
              </button>
              <button 
                onClick={() => { onPageChange('jawatankuasa'); handleScrollToTop(); }} 
                className="text-xs text-gray-400 hover:text-brand-red transition-all cursor-pointer text-left"
              >
                Jawatankuasa
              </button>
              <button 
                onClick={() => { onPageChange('risiko'); handleScrollToTop(); }} 
                className="text-xs text-[#D4AF37] hover:text-brand-red transition-all cursor-pointer text-left font-semibold"
              >
                Pengurusan Risiko
              </button>
            </div>
          </div>

          {/* Contact Details Column */}
          <div className="flex flex-col gap-3">
            <h5 className="text-sm font-semibold tracking-wider text-white uppercase font-mono border-b border-white/10 pb-2">
              Hubungi Kami
            </h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs text-gray-400">
                <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                <span>SK Kebangsaan Bebuloh, Peti Surat 81226, 87022 Wilayah Persekutuan Labuan</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-gray-400">
                <Phone className="w-4 h-4 text-brand-red shrink-0" />
                <span>+60 87-462113</span>
              </li>
              <li className="flex items-center gap-2.5 text-xs text-gray-400">
                <Mail className="w-4 h-4 text-brand-red shrink-0" />
                <span>skbebuloh@moe.edu.my</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower row: copyright, brand hierarchy, scroll to top */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} SK Kebangsaan Bebuloh. Hak Cipta Terpelihara.
            </p>
            <p className="text-[10px] text-gray-600 mt-1 uppercase tracking-wider font-mono">
              Portal Rasmi Sukan Olahraga MSS SKB 2026
            </p>
          </div>

          {/* Strict Brand Hierarchy display */}
          <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 rounded-lg px-4 py-2">
            <div className="flex items-center gap-2">
              <img src={OFFICIAL_INFO.schoolLogo} alt="SK Bebuloh" className="h-6 w-auto" />
              <span className="text-[10px] font-bold text-white tracking-wide">PENGELOLA UTAMA</span>
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-[9px] text-gray-400 font-mono">DIKUASAI OLEH</span>
              <img src={OFFICIAL_INFO.bambusaLogo} alt="Bambusa Sports" className="h-[18px] w-auto" />
            </div>
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-brand-card/80 border border-white/10 text-xs text-white hover:bg-brand-red/90 hover:border-brand-red transition-all cursor-pointer group"
            title="Kembali ke atas"
          >
            <span>Atas</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
