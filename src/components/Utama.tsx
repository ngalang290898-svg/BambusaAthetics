import { useEffect, useState } from 'react';
import { Page, SportsHouse } from '../types';
import { OFFICIAL_INFO, SPORTS_HOUSES_DATA, EVENTS_DATA, SCHEDULE_DATA, AWARDS_DATA, EX_COMMITTEE_DATA } from '../data';
import { Flame, Shield, Calendar, Award, ArrowRight, Clock, Users, Trophy, ChevronRight, Activity, Sparkles, MapPin } from 'lucide-react';

interface UtamaProps {
  onPageChange: (page: Page) => void;
}

export default function Utama({ onPageChange }: UtamaProps) {
  // Countdown State targeting 5 Julai 2026 at 07:45 AM
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isOver: false,
  });

  useEffect(() => {
    const targetDate = new Date('2026-07-05T07:45:00').getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isOver: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isOver: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-16 pb-16">
      
      {/* 1. HERO SECTION - Immersive and High-Impact */}
      <section 
        className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(8, 18, 32, 0.6), rgba(8, 18, 32, 0.95)), url('${OFFICIAL_INFO.backgroundStadiumUrl}')` }}
      >
        {/* Abstract futuristic overlay lines */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-80" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center flex flex-col items-center gap-6 sm:px-6 lg:px-8 z-10 animate-fade-in">
          
          {/* Logo container aligning both logos */}
          <div className="flex items-center gap-4 bg-black/45 px-5 py-2.5 rounded-full border border-white/10 backdrop-blur-md mb-2">
            <img 
              src={OFFICIAL_INFO.schoolLogo} 
              alt="Logo SK Bebuloh" 
              className="h-10 w-auto object-contain brightness-110" 
            />
            <div className="h-5 w-[1px] bg-white/20" />
            <img 
              src={OFFICIAL_INFO.bambusaLogo} 
              alt="Logo Bambusa Sports" 
              className="h-7 w-auto object-contain" 
            />
          </div>

          <span className="font-mono text-xs sm:text-sm font-semibold text-brand-gold tracking-[0.25em] uppercase bg-brand-gold/10 px-4 py-1.5 rounded border border-brand-gold/20 custom-glow">
            {OFFICIAL_INFO.tagline}
          </span>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl text-white tracking-wide uppercase leading-none select-none text-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            {OFFICIAL_INFO.eventName}
          </h1>

          <p 
            id="hero-subtitle"
            style={{ width: '757px', maxWidth: '100%', fontSize: '21px', textAlign: 'center', paddingLeft: '0px' }}
            className="text-gray-300 font-medium leading-relaxed max-w-full mx-auto"
          >
            {OFFICIAL_INFO.subtitle}
            <span className="block text-sm font-mono tracking-widest text-[#D4AF37] mt-3 uppercase italic">
              cergas.Berdisiplin.Berprestasi.
            </span>
          </p>

          {/* Interactive buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
            <button
              onClick={() => onPageChange('jadual')}
              className="px-8 py-3.5 bg-brand-red hover:bg-red-700 text-white font-bold rounded-lg tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(217,31,38,0.4)] group cursor-pointer"
            >
              <span>Jadual Hari Sukan</span>
              <Calendar className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onPageChange('acara')}
              className="px-8 py-3.5 bg-brand-card/90 hover:bg-brand-card text-white border border-white/10 hover:border-brand-gold font-bold rounded-lg tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-all group cursor-pointer"
            >
              <span>Senarai Acara</span>
              <Flame className="w-5 h-5 text-brand-gold group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. COUNTDOWN TIMER SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-24 relative z-20">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <span className="flex items-center gap-2 text-xs font-mono tracking-widest text-brand-gold uppercase justify-center lg:justify-start">
                <Clock className="w-4 h-4 text-brand-gold" /> Mula Detik Kegemilangan
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                {timeLeft.isOver ? "Temasya Sedang Berlangsung!" : "Hari Perasmian Julat Kemuncak"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                5 Julai 2026, Padang SK Sungai Lada, Wilayah Persekutuan Labuan
              </p>
            </div>

            {/* Countdown Clock Design */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md w-full">
              {[
                { label: 'Hari', val: timeLeft.days },
                { label: 'Jam', val: timeLeft.hours },
                { label: 'Minit', val: timeLeft.minutes },
                { label: 'Saat', val: timeLeft.seconds }
              ].map((c, i) => (
                <div key={i} className="flex flex-col items-center bg-black/40 border border-white/5 rounded-xl p-3 sm:p-4">
                  <span className="font-display text-2xl sm:text-4xl text-white tracking-widest">
                    {String(c.val).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider mt-1">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="h-full border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-6 text-center lg:text-left">
              <span className="text-[10px] font-mono text-gray-400 block uppercase">Tempat Kejohanan (Dua Fasa)</span>
              <span className="text-sm font-semibold text-white block mt-1 flex flex-col gap-1.5 justify-center lg:justify-start">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" /> Fasa 1: Padang SK Bebuloh</span>
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" /> Fasa 2: Padang SK Sungai Lada</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-semibold">
              KERTAS KERJA PERASMIAN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-white tracking-wide uppercase">
              Rasional & Objektif
            </h2>
            <div className="h-1 w-20 bg-brand-red rounded" />
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-2">
              Sukan olahraga merupakan salah satu wahana utama pendedahan fizikal murid selaras dengan aspirasi Falsafah Pendidikan Kebangsaan. BAMBUSA ATHLETICS 2026 (Temasya Sukan Olahraga MSS SK Kebangsaan Bebuloh) bertujuan mencungkil bakat baharu murid dalam sukan padang dan balapan bagi mewakili sekolah ke peringkat Majlis Sukan Sekolah Wilayah Persekutuan Labuan.
            </p>
            <ul className="space-y-2 mt-2">
              {[
                "Memupuk semangat bersaing secara sihat dan berdisiplin.",
                "Mengukuhkan perpaduan antara murid pelbagai rumah sukan.",
                "Melonjakkan tahap kecergasan fizikal dan mental murid."
              ].map((obj, ind) => (
                <li key={ind} className="flex gap-2.5 items-start text-xs sm:text-sm text-gray-300">
                  <span className="w-2 h-2 rounded-full bg-brand-gold mt-1.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onPageChange('mengenai')}
              className="mt-4 text-brand-gold hover:text-white font-bold text-sm tracking-widest uppercase inline-flex items-center gap-1.5 transition-all w-fit cursor-pointer group"
            >
              <span>Baca Kejohanan Penuh</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Interactive Stat Grid Widget */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Kategori Penglibatan", val: "Seluruh Sekolah", icon: <Users className="w-6 h-6 text-brand-red" />, bg: "bg-brand-red/5" },
              { label: "Anugerah Kemuncak", val: "6 Kategori", icon: <Award className="w-6 h-6 text-brand-gold" />, bg: "bg-brand-gold/5" },
              { label: "Disiplin Kejohanan", val: "Padang & Balapan", icon: <Activity className="w-6 h-6 text-sky-400" />, bg: "bg-sky-500/5" },
              { label: "Rumah Sukan Utama", val: "4 Kontinjen", icon: <Shield className="w-6 h-6 text-emerald-400" />, bg: "bg-emerald-500/5" }
            ].map((stat, ind) => (
              <div key={ind} className={`glass-panel glass-panel-hover border border-white/5 rounded-xl p-5 sm:p-6 flex flex-col gap-2.5`}>
                <div className="p-2.5 bg-black/40 rounded-lg w-fit border border-white/10">
                  {stat.icon}
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-display text-white block tracking-widest">{stat.val}</span>
                  <span className="text-[10px] sm:text-xs font-mono uppercase text-gray-400 mt-1 block">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPORTS HOUSES PREVIEW */}
      <section className="bg-brand-card/25 backdrop-blur-md border-y border-white/5 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-8 whitespace-normal">
          <div className="flex flex-col sm:flex-row items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-semibold block">KONTINJEN UTAMA</span>
              <h2 className="font-display text-3xl sm:text-4xl text-white tracking-wide uppercase mt-1">
                Laluan Rumah Sukan
              </h2>
            </div>
            <button
              onClick={() => onPageChange('rumah_sukan')}
              className="px-4 py-2 border border-white/10 hover:border-brand-gold text-xs font-bold uppercase tracking-widest rounded text-white flex items-center gap-1.5 transition-all cursor-pointer group"
            >
              <span>Semua Rumah Sukan</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPORTS_HOUSES_DATA.map((house) => (
              <div 
                key={house.id}
                className="group relative glass-panel glass-panel-hover rounded-xl p-6 flex flex-col gap-4 overflow-hidden shadow-lg"
              >
                {/* Decorative border matching house color */}
                <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: house.hex }} />
                
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-widest uppercase border ${house.textColor}`}>
                    {house.color}
                  </span>
                  <Trophy className="w-5 h-5" style={{ color: house.hex }} />
                </div>

                <div>
                  <h3 className="font-display text-2xl text-white uppercase tracking-wider">{house.name}</h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Kontinjen rasmi berlogamkan warna {house.color.toLowerCase()} mewakili murid dan guru sekolah.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between mt-auto">
                  <div className="text-left select-none">
                    <span className="text-[9px] font-mono uppercase text-gray-400 block">Warna Rumah</span>
                    <span className="text-xs font-semibold text-white truncate max-w-[130px] block mt-0.5">
                      {house.color}
                    </span>
                  </div>
                  <div className="text-right select-none">
                    <span className="text-[9px] font-mono uppercase text-[#D4AF37] block">Sukan Olahraga</span>
                    <span className="text-sm font-display text-white tracking-widest block">MSS SKB</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EVENTS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Track preview */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-red/10 rounded-lg">
                  <Activity className="w-6 h-6 text-brand-red" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white uppercase tracking-wide">Acara Balapan</h3>
                  <p className="text-xs text-brand-red font-mono uppercase">Trek Standard MSSM</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {EVENTS_DATA.filter(e => e.category === 'Balapan').slice(0, 3).map((item) => (
                <div key={item.id} className="group bg-black/20 hover:bg-black/45 border border-white/5 rounded-xl p-4 transition-all flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-wide">{item.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{item.ageGroup} &bull; {item.gender}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </div>
              ))}
            </div>

            <button
              onClick={() => onPageChange('acara')}
              className="mt-auto text-brand-gold hover:text-white font-bold text-xs tracking-widest uppercase inline-flex items-center gap-1 cursor-pointer w-fit group"
            >
              <span>Lihat Semua Balapan</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Field preview */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-gold/10 rounded-lg">
                  <Sparkles className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white uppercase tracking-wide">Acara Padang</h3>
                  <p className="text-xs text-brand-gold font-mono uppercase">Sektor Padang SKB</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {EVENTS_DATA.filter(e => e.category === 'Padang').slice(0, 3).map((item) => (
                <div key={item.id} className="group bg-black/20 hover:bg-black/45 border border-white/5 rounded-xl p-4 transition-all flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-wide">{item.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5">{item.ageGroup} &bull; {item.gender}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                </div>
              ))}
            </div>

            <button
              onClick={() => onPageChange('acara')}
              className="mt-auto text-brand-gold hover:text-white font-bold text-xs tracking-widest uppercase inline-flex items-center gap-1 cursor-pointer w-fit group"
            >
              <span>Lihat Semua Padang</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Schedule preview / highlight */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sky-500/10 rounded-lg">
                  <Calendar className="w-6 h-6 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white uppercase tracking-wide">Jadual Kejohanan</h3>
                  <p className="text-xs text-sky-400 font-mono uppercase">3 Julai & 5 Julai</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {SCHEDULE_DATA.filter(s => s.date === '5 Julai').slice(1, 4).map((item) => (
                <div key={item.id} className="flex gap-3 bg-black/20 border border-white/5 rounded-xl p-3">
                  <span className="font-mono text-xs font-semibold px-2 py-1 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded h-fit">
                    {item.time}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                    <span className="text-[9px] text-gray-400 block mt-0.5">{item.location}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onPageChange('jadual')}
              className="mt-auto text-brand-gold hover:text-white font-bold text-xs tracking-widest uppercase inline-flex items-center gap-1 cursor-pointer w-fit group"
            >
              <span>Slaid Tentatif Penuh</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. AWARDS SUMMARY PREVIEW */}
      <section className="bg-brand-card/25 backdrop-blur-md border-y border-white/5 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-4 mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">
              PIALA PUSINGAN EMAS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-white tracking-wide uppercase">
              Anugerah Kemuncak Prestij
            </h2>
            <p className="text-gray-400 text-xs sm:text-base max-w-2xl">
              Anugerah berprestij diberikan bagi mengiktiraf jasa, pencapaian serta kegigihan luar biasa atlet dan pasukan sepanjang Temasya Sukan Olahraga MSS SK Bebuloh 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {AWARDS_DATA.slice(0, 3).map((award) => (
              <div 
                key={award.id}
                className="glass-panel glass-panel-hover border border-[#D4AF37]/25 rounded-2xl p-6 flex flex-col gap-4 text-center items-center relative overflow-hidden shadow-lg shadow-black/25 gold-glow"
              >
                {/* Decorative gold vector line */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full blur-2xl" />
                
                <div className="p-4 bg-brand-gold/10 rounded-full border border-brand-gold/20 mb-2">
                  <Trophy className="w-8 h-8 text-brand-gold" />
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl text-white uppercase tracking-wider">{award.title}</h3>
                  <p className="text-xs font-mono text-brand-gold uppercase tracking-widest mt-0.5">
                    {award.subtitle}
                  </p>
                </div>

                <div className="bg-black/40 border border-white/5 rounded-xl px-4 py-2 w-full mt-2">
                  <span className="text-[10px] font-mono uppercase text-gray-400 block">Pemberian Hebat</span>
                  <span className="text-sm font-bold text-white block mt-0.5">{award.winner}</span>
                </div>

                <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mt-1">
                  {award.description}
                </p>

                <button
                  onClick={() => onPageChange('anugerah')}
                  className="mt-2 text-xs font-bold text-white hover:text-brand-gold uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OFFICIALS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-4 mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-brand-red font-semibold">
            PENERAJU PINTAR
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white tracking-wide uppercase">
            Jawatankuasa Induk
          </h2>
          <p className="text-gray-400 text-xs sm:text-base max-w-2xl">
            Di bawah naungan kepemimpinan Jabatan Pendidikan WP Labuan dan barisan pentadbir SK Kebangsaan Bebuloh Wilayah Labuan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EX_COMMITTEE_DATA[0].roles.slice(2, 6).map((member, ind) => (
            <div key={ind} className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col items-center text-center gap-3">
              <div className="relative w-20 h-20 rounded-full border-2 border-brand-red/40 bg-brand-bg flex items-center justify-center font-display text-2xl text-brand-gold select-none">
                {member.name.split(' ')[1] ? member.name.split(' ')[1][0] : member.name[0]}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide">{member.name}</h4>
                <p className="text-xs text-brand-red font-semibold font-mono mt-0.5">{member.role}</p>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{member.department || 'SK Kebangsaan Bebuloh'}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            onClick={() => onPageChange('jawatankuasa')}
            className="px-6 py-2.5 bg-brand-red/10 border border-brand-red/20 hover:bg-brand-red/20 text-white font-bold text-xs uppercase tracking-widest rounded-lg flex items-center gap-2 cursor-pointer transition-all"
          >
            <span>Semua Ahli Jawatankuasa & Bidang Tugas</span>
            <Users className="w-4 h-4 text-brand-red" />
          </button>
        </div>
      </section>

    </div>
  );
}
