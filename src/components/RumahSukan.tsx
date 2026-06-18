import { useState } from 'react';
import { SPORTS_HOUSES_DATA } from '../data';
import { Shield, Medal, Trophy, Award, Sparkles, AlertCircle } from 'lucide-react';

export default function RumahSukan() {
  const [selectedHouse, setSelectedHouse] = useState<string>('mat_kilau');

  const currentHouse = SPORTS_HOUSES_DATA.find((h) => h.id === selectedHouse) || SPORTS_HOUSES_DATA[0];

  const scoringSystem = [
    { title: "Johan (Tempat Pertama)", points: "5 Mata", color: "text-[#D4AF37]" },
    { title: "Naib Johan (Tempat Kedua)", points: "3 Mata", color: "text-[#C0C0C0]" },
    { title: "Tempat Ketiga", points: "2 Mata", color: "text-[#CD7F32]" },
    { title: "Tempat Keempat", points: "1 Mata", color: "text-gray-400" }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-10 animate-fade-in text-left">
      
      {/* Page Header */}
      <div className="text-center md:text-left flex flex-col gap-2">
        <span className="text-xs font-mono tracking-widest text-brand-red font-semibold uppercase">
          PERINGKAT KEM RUMAH SUKAN & SISTEM PEMARKAHAN
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
          Rumah Sukan Temasya
        </h1>
        <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
          Empat buah rumah sukan utama yang diamanahkan bersaing secara sihat
        </p>
        <div className="h-[2px] w-24 bg-brand-red mt-2 mx-auto md:mx-0" />
      </div>

      {/* Modern Sports House Selectors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {SPORTS_HOUSES_DATA.map((house) => {
          const isSelected = selectedHouse === house.id;
          return (
            <button
              key={house.id}
              onClick={() => setSelectedHouse(house.id)}
              className={`relative border p-4 sm:p-5 rounded-xl transition-all text-center flex flex-col items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'glass-panel border-white/25 scale-[1.03] shadow-lg shadow-black/35' 
                  : 'glass-panel border-white/5 opacity-60 hover:opacity-100 hover:scale-[1.01]'
              }`}
            >
              {/* Highlight bar with house hex color */}
              <div className="absolute top-0 left-0 w-full h-[4px] rounded-t-xl" style={{ backgroundColor: house.hex }} />
              
              <Shield className="w-10 h-10 transition-transform duration-300" style={{ color: house.hex }} />
              
              <div>
                <span className="text-lg font-display text-white block uppercase tracking-wide">
                  {house.name}
                </span>
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border mt-1 inline-block ${house.textColor}`}>
                  {house.color}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Selected House Presentation Area */}
      <div 
        className="relative glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden bg-gradient-to-br from-[#0F1C33]/60 to-[#081220]/80 border border-white/15 shadow-2xl"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[120px] opacity-15" style={{ backgroundColor: currentHouse.hex }} />
        <div className="absolute top-0 left-0 w-[4px] h-full" style={{ backgroundColor: currentHouse.hex }} />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          
          {/* Left Block: Info */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-[11px] font-mono tracking-widest text-brand-gold uppercase block">MAKLUMAT RUMAH SUKAN</span>
            
            <div className="flex items-center gap-4">
              <Shield className="w-14 h-14 shrink-0" style={{ color: currentHouse.hex }} />
              <div>
                <h2 className="font-display text-3xl sm:text-4xl text-white tracking-wider uppercase leading-none">{currentHouse.name}</h2>
                <span className={`text-xs font-mono tracking-wider mt-1.5 inline-block uppercase border rounded px-2.5 py-0.5 ${currentHouse.textColor}`}>
                  Bahagian {currentHouse.color}
                </span>
              </div>
            </div>

            <div className="space-y-4 mt-4 border-l border-white/10 pl-4 py-1">
              <div>
                <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">Status Rasmi</span>
                <span className="text-xs text-gray-300 mt-1 block">
                  Semua murid dan guru SK Kebangsaan Bebuloh dibahagikan secara saksama ke dalam empat buah rumah sukan utama ini bagi memastikan penglibatan 100% (Dasar 1 Murid 1 Sukan).
                </span>
              </div>
              
              <div>
                <span className="text-[9px] font-mono text-gray-400 block uppercase font-bold">Atribusi Kem</span>
                <span className="text-xs text-gray-300 mt-1 block flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 shrink-0" style={{ color: currentHouse.hex }} /> Warna Rasmi: <span className="font-bold underline" style={{ color: currentHouse.hex }}>{currentHouse.color}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic reminder & Scoring guidelines of 13.0 */}
          <div className="lg:col-span-6 bg-black/45 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
            <h4 className="font-display text-base text-white uppercase tracking-wider border-b border-white/5 pb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-brand-gold" /> 13.0 Sistem Pemarkahan Kejohanan
            </h4>
            <p className="text-gray-300 text-xs leading-relaxed">
              Pemenang bagi setiap acara akan menyumbangkan mata kepada rumah sukan masing-masing berdasarkan format standard MSSM seperti ketetapan berikut:
            </p>

            <div className="grid grid-cols-2 gap-3 mt-1">
              {scoringSystem.map((item, idx) => (
                <div key={idx} className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex flex-col">
                  <span className="text-[9px] text-gray-400 uppercase font-mono tracking-wider">{item.title}</span>
                  <span className={`text-lg font-display tracking-widest mt-1 ${item.color}`}>{item.points}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 flex gap-3 items-start bg-[#0F1C33]/40 border border-white/5 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-300 leading-relaxed font-mono">
                Kedudukan rumah sukan pada akhir temasya akan ditentukan melalui jumlah kutipan mata terkumpul tertinggi, disusuli dengan pungutan pingat emas sekiranya terdapat keputusan seri.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Panel clarifying House Setup */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
        <h3 className="font-display text-2xl text-white uppercase tracking-wider">Carta Kedudukan Pasukan</h3>
        <p className="text-gray-300 text-xs sm:text-sm">
          Kedudukan kedudukan semasa akan dilaporkan kelak setelah pusingan akhir pada 3 Julai dan 5 Julai 2026. Keputusan penuh akan mengikut penganjuran siri acara padang dan balapan rasmi.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {SPORTS_HOUSES_DATA.map((house, idx) => (
            <div key={house.id} className="glass-panel bg-gradient-to-tr from-black/20 to-black/5 hover:scale-[1.01] transition-transform rounded-xl p-4 flex flex-col gap-3 justify-between">
              <div className="flex justify-between items-center">
                <span className="w-5 h-5 rounded bg-white/5 text-xs font-mono font-bold text-gray-400 flex items-center justify-center">
                  #{idx + 1}
                </span>
                <Trophy className="w-4 h-4" style={{ color: house.hex }} />
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase text-gray-400 block">Kategori Kem</span>
                <h4 className="text-base font-display text-white uppercase leading-none mt-0.5">{house.name}</h4>
              </div>

              <div className="flex justify-between items-end border-t border-white/5 pt-2 mt-1">
                <span className="text-[10px] text-gray-400 uppercase font-mono">Mata Semasa</span>
                <span className="text-xs font-mono text-gray-400">
                  Akan Dikemas Kini
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
