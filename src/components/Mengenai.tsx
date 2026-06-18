import { useState } from 'react';
import { OFFICIAL_INFO, RISK_MANAGEMENT_DATA, IMPAK_PROGRAM_DATA } from '../data';
import { 
  ShieldCheck, 
  Target, 
  HeartHandshake, 
  Compass, 
  Users2, 
  CalendarCheck, 
  MapPin, 
  Sparkles,
  AlertTriangle,
  FileText,
  BookmarkCheck,
  Award
} from 'lucide-react';

export default function Mengenai() {
  const [activeSubTab, setActiveSubTab] = useState<'profil_objektif' | 'rasional_impak' | 'risiko'>('profil_objektif');

  const rasionalList = [
    {
      num: 1,
      title: "Kepentingan Sukan kepada Murid",
      desc: "Menyediakan medan yang kondusif bagi mencungkil bakat baharu dalam bidang olahraga yang berpotensi besar untuk digilap mewakili sekolah ke kejohanan MSS Wilayah Persekutuan Labuan."
    },
    {
      num: 2,
      title: "Pembangunan Sahsiah",
      desc: "Melatih murid tentang nilai-nilai murni seperti disiplin diri, ketepatan masa, semangat berpasukan, toleransi, dan keupayaan menerima kemenangan serta kekalahan dengan hati yang terbuka."
    },
    {
      num: 3,
      title: "Pembudayaan Gaya Hidup Sihat",
      desc: "Menyahut seruan kerajaan untuk melahirkan generasi yang mengamalkan budaya hidup sihat dan aktif, sekaligus membendung masalah obesiti dan kelesuan minda dalam kalangan kanak-kanak."
    },
    {
      num: 4,
      title: "Kemenjadian Murid",
      desc: "Melengkapkan profil kemenjadian murid selari dengan aspirasi Pelan Pembangunan Pendidikan Malaysia (PPPM) 2013-2025 yang menekankan pembinaan kemahiran memimpin, identiti nasional, dan kesejahteraan diri secara seimbang."
    }
  ];

  const objektifList = [
    {
      num: 1,
      desc: "Mengenal pasti dan memilih sekurang-kurangnya 20 orang atlet murid yang berpotensi tinggi untuk mewakili SK Bebuloh ke Kejohanan Olahraga MSS W.P. Labuan 2026."
    },
    {
      num: 2,
      desc: "Menerapkan nilai semangat kesukanan (sportsmanship), persaingan yang sihat, serta keyakinan diri yang tinggi dalam jiwa setiap murid yang bertanding."
    },
    {
      num: 3,
      desc: "Memastikan penglibatan 100% murid yang sihat tubuh badan dalam sekurang-kurangnya satu acara sukan selaras dengan hasrat Dasar 1 Murid 1 Sukan."
    },
    {
      num: 4,
      desc: "Mengeratkan hubungan silaturahim serta memupuk semangat perpaduan dalam kalangan warga pendidik, anggota kumpulan pelaksana, ibu bapa, dan penjaga."
    },
    {
      num: 5,
      desc: "Menjadikan warga SK Bebuloh sebagai sebuah komuniti yang mementingkan kesihatan fizikal dan mental melalui aktiviti riadah dan sukan."
    }
  ];

  const sasaranList = [
    "Kesemua murid Tahap 1 dan Tahap 2 SK Bebuloh.",
    "Barisan Guru dan barisan pengurusan sekolah.",
    "Anggota Kumpulan Pelaksana (AKP) SK Bebuloh.",
    "Ahli Jawatankuasa Persatuan Ibu Bapa dan Guru (PIBG).",
    "Ibu bapa, penjaga murid, dan komuniti setempat."
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-10 animate-fade-in text-left">
      
      {/* Page Title Board */}
      <div className="text-center md:text-left flex flex-col gap-2">
        <span className="text-xs font-mono tracking-widest text-brand-red font-semibold uppercase">
          KERTAS KERJA CADANGAN & STRATEGI
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
          Mengenai Kejohanan
        </h1>
        <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
          {OFFICIAL_INFO.eventName}
        </p>
        <div className="h-[2px] w-24 bg-brand-red mt-2 mx-auto md:mx-0" />
      </div>

      {/* Sub tabs navigation inside Mengenai page */}
      <div className="flex flex-wrap border-b border-white/10 w-full pb-1 gap-2 sm:gap-4 md:gap-6">
        {[
          { id: 'profil_objektif', label: 'Profil, Matlamat & Objektif', icon: <Target className="w-4 h-4" /> },
          { id: 'rasional_impak', label: 'Rasional & Impak Program', icon: <Sparkles className="w-4 h-4" /> },
          { id: 'risiko', label: 'Pelan Pengurusan Risiko', icon: <AlertTriangle className="w-4 h-4" /> }
        ].map((subTab) => {
          const isActive = activeSubTab === subTab.id;
          return (
            <button
              key={subTab.id}
              onClick={() => setActiveSubTab(subTab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-3 text-xs sm:text-sm font-bold uppercase tracking-widest transition-all cursor-pointer ${
                isActive 
                  ? 'text-white border-b-2 border-brand-red font-extrabold' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {subTab.icon}
              <span>{subTab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: PROFIL & OBJEKTIF */}
      {activeSubTab === 'profil_objektif' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          
          {/* Left Column: Sinopsis and Matlamat (Col 1-7) */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Pengenalan Card */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-brand-red/10 border border-brand-red/20 rounded-lg text-brand-red">
                  <Compass className="w-5 h-5" />
                </span>
                <h3 className="font-display text-xl text-white uppercase tracking-wider">2.0 PENGENALAN</h3>
              </div>
              <div className="text-gray-300 text-xs sm:text-sm leading-relaxed flex flex-col gap-4">
                <p>
                  Pendidikan sukan dan jasmani merupakan elemen penyeimbang yang amat penting dalam sistem pendidikan negara. Temasya Sukan Olahraga Majlis Sukan Sekolah (MSS) Sekolah Kebangsaan Bebuloh merupakan acara tahunan berprestij yang menjadi kemuncak kepada aktiviti kokurikulum sukan di peringkat sekolah. Penganjuran temasya ini secara konsisten sejak penubuhan sekolah membuktikan komitmen jitu pihak pengurusan dalam meneruskan legasi kecemerlangan sukan, selaras dengan Dasar 1 Murid 1 Sukan (1M1S) yang diwajibkan oleh Kementerian Pendidikan Malaysia.
                </p>
                <p>
                  Pelaksanaan program ini bukan sahaja berfungsi sebagai platform untuk mengukur tahap keupayaan serta potensi fizikal murid, malah ia direka secara khusus untuk menyokong pembangunan murid secara holistik yang merangkumi aspek Jasmani, Emosi, Rohani, dan Intelek (JERI). Melalui persaingan yang sihat dan penglibatan menyeluruh, program ini diyakini mampu menjadi medium pemangkin kepada pembentukan karakter murid yang berdaya saing, tahan uji, serta memiliki semangat kesukanan yang tinggi untuk diketengahkan ke peringkat daerah, negeri, mahupun kebangsaan.
                </p>
              </div>
            </div>

            {/* Matlamat Card */}
            <div className="glass-panel border-l-4 border-brand-gold rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-brand-gold/10 border border-brand-gold/20 rounded-lg text-brand-gold">
                  <Award className="w-5 h-5" />
                </span>
                <h3 className="font-display text-xl text-brand-gold uppercase tracking-wider">4.0 MATLAMAT</h3>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Matlamat utama penganjuran Temasya Sukan Olahraga ini adalah untuk melahirkan generasi murid SK Bebuloh yang cergas, cerdas, dan berdisiplin di samping merealisasikan pembudayaan sukan secara menyeluruh di peringkat akar umbi. Ia juga bermatlamat untuk memperkukuh ukhuwah dan jaringan kerjasama strategik antara pihak sekolah, ibu bapa, komuniti, dan agensi luar melalui medium sukan.
              </p>
            </div>

            {/* Sasaran Program (7.0) */}
            <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
              <h3 className="font-display text-lg text-white uppercase tracking-wider">7.0 SASARAN PROGRAM</h3>
              <p className="text-gray-400 text-xs uppercase tracking-wider border-b border-white/5 pb-1.5 font-mono">Penyertaan dan penglibatan temasya ini disasarkan kepada:</p>
              <ul className="space-y-3">
                {sasaranList.map((sasaran, idx) => (
                  <li key={idx} className="flex gap-3 items-center text-xs sm:text-sm text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red flex items-center justify-center font-mono text-[10px] font-bold">
                      {idx + 1}
                    </span>
                    <span>{sasaran}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Objektif and Maklumat Program (Col 8-12) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Maklumat Program Board */}
            <div className="glass-panel rounded-2xl p-6 flex flex-col gap-5 border border-white/10 relative overflow-hidden bg-gradient-to-br from-[#0F1C33]/80 to-[#081220]/90">
              <span className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl" />
              <h3 className="font-display text-lg text-white uppercase tracking-wider border-b border-white/10 pb-2">
                6.0 MAKULMAT PROGRAM
              </h3>
              
              <div className="space-y-4 font-mono text-xs text-gray-300">
                <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">PROGRAM</span>
                  <span className="text-white font-sans text-sm font-bold">Temasya Sukan Olahraga MSS SK Bebuloh 2026</span>
                </div>
                <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">ACARA PADANG</span>
                  <span className="text-white font-sans text-sm font-semibold flex items-center gap-1.5">
                    <CalendarCheck className="w-4 h-4 text-brand-red inline-block" /> 3 Julai 2026 (Rabu) | 7:00 Pagi
                  </span>
                  <span className="text-gray-400 pl-5 text-[10px]">Kawasan Lapang SK Bebuloh</span>
                </div>
                <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">TEMASYA SUKAN (ACARA BALAPAN & KEMUNCAK)</span>
                  <span className="text-white font-sans text-sm font-semibold flex items-center gap-1.5">
                    <CalendarCheck className="w-4 h-4 text-brand-gold inline-block" /> 5 Julai 2026 (Ahad) | 7:00 Pagi
                  </span>
                </div>
                <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">TEMPAT</span>
                  <span className="text-white font-sans text-sm font-semibold flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-sky-400 inline-block" /> Padang SK Sungai Lada, W.P. Labuan
                  </span>
                </div>
                <div className="flex flex-col gap-1 border-b border-white/5 pb-2">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">SASARAN</span>
                  <span className="text-white font-sans text-sm font-semibold">Semua Warga SK Bebuloh</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-brand-gold uppercase tracking-widest text-[9px] font-bold">PENGANJUR</span>
                  <span className="text-white font-sans text-sm font-semibold">Unit Kokurikulum, SK Bebuloh</span>
                </div>
              </div>
            </div>

            {/* Objektif Card */}
            <div className="glass-panel border border-[#D4AF37]/20 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 gold-glow">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-brand-gold/10 border border-brand-gold/20 rounded-lg text-brand-gold">
                  <BookmarkCheck className="w-5 h-5 animate-pulse" />
                </span>
                <h3 className="font-display text-xl text-brand-gold uppercase tracking-wider">5.0 OBJEKTIF</h3>
              </div>
              <ul className="space-y-4">
                {objektifList.map((item) => (
                  <li key={item.num} className="flex gap-3.5 items-start text-xs sm:text-sm text-gray-300">
                    <span className="mt-1 flex items-center justify-center w-5 h-5 rounded bg-brand-gold/10 text-brand-gold border border-brand-gold/20 shrink-0 text-[10px] font-mono font-bold">
                      {item.num}
                    </span>
                    <span className="leading-relaxed">{item.desc}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      )}

      {/* Tab 2: RASIONAL & IMPAK PROGRAM */}
      {activeSubTab === 'rasional_impak' && (
        <div className="flex flex-col gap-10 animate-fade-in">
          
          {/* Rasional Section */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <span className="p-2 bg-brand-red/10 border border-brand-red/20 rounded-lg text-brand-red">
                <Sparkles className="w-5 h-5 text-brand-red" />
              </span>
              <h3 className="font-display text-2xl text-white uppercase tracking-wider">3.0 Rasional Program</h3>
            </div>
            
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              Penganjuran Temasya Sukan Olahraga ini didorong oleh beberapa faktor rasional yang mendasari falsafah pendidikan semasa:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
              {rasionalList.map((rasional) => (
                <div key={rasional.num} className="border border-white/5 bg-black/10 rounded-xl p-5 flex flex-col gap-2">
                  <div className="flex gap-2.5 items-center">
                    <span className="w-5 h-5 rounded bg-brand-red text-white flex items-center justify-center font-mono text-[10px] font-bold">
                      0{rasional.num}
                    </span>
                    <h4 className="text-sm font-bold text-white tracking-wide">{rasional.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-7.5">{rasional.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Impak Program Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-2">
              <span className="p-2 bg-brand-fold/10 border border-brand-gold/20 rounded-lg text-brand-gold">
                <FileText className="w-5 h-5 text-brand-gold" />
              </span>
              <h3 className="font-display text-2xl text-white uppercase tracking-wider">17.0 Impak Program</h3>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm">
              Pelaksanaan program sukan secara bersistematik dan berskala penuh ini dijangka akan memberikan impak yang signifikan merangkumi tiga entiti utama:
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {IMPAK_PROGRAM_DATA.map((impak, i) => (
                <div key={i} className="glass-panel rounded-2xl p-6 flex flex-col gap-3 border border-white/5 bg-brand-card/30">
                  <span className="text-brand-gold uppercase font-mono tracking-widest text-[10px] font-bold">
                    Entiti {String.fromCharCode(65 + i)}
                  </span>
                  <h4 className="font-display text-lg text-white uppercase tracking-wider">{impak.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{impak.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 3: PENGURUSAN RISIKO */}
      {activeSubTab === 'risiko' && (
        <div className="flex flex-col gap-8 animate-fade-in">
          
          <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col gap-4 bg-[#0f1c33]/50 border border-white/5">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-brand-red/10 border border-brand-red/20 rounded-lg text-brand-red">
                <AlertTriangle className="w-5 h-5" />
              </span>
              <h3 className="font-display text-2xl text-white uppercase tracking-wider">16.0 PENGURUSAN RISIKO</h3>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
              Keselamatan dan kesejahteraan murid adalah keutamaan pihak pengurusan sepanjang kejohanan. Berikut adalah pelan pengurusan risiko rasmi yang telah dirangka secara komprehensif berpandukan Kertas Kerja Kejohanan:
            </p>
          </div>

          {/* Grid of Risks and Mitigations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RISK_MANAGEMENT_DATA.map((item, idx) => (
              <div 
                key={item.id} 
                className="glass-panel border border-white/10 rounded-2xl p-5 flex flex-col gap-4 bg-brand-card/25"
              >
                {/* Risk Title & ID */}
                <div className="flex items-start gap-3 border-b border-white/5 pb-2.5">
                  <span className="px-2 py-0.5 rounded bg-brand-red/10 text-brand-red font-mono text-[10px] font-bold border border-brand-red/25 mt-0.5">
                    RISK 0{idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-white leading-tight font-sans tracking-wide">
                    {item.hazard}
                  </h4>
                </div>

                {/* Expected Impact */}
                <div className="flex flex-col gap-1 bg-black/20 p-2.5 rounded-lg border border-white/5">
                  <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider font-bold">
                    Impak Jangkaan:
                  </span>
                  <p className="text-xs text-rose-300 leading-relaxed">{item.impact}</p>
                </div>

                {/* Mitigation Steps */}
                <div className="flex flex-col gap-2">
                  <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider font-bold">
                    Langkah Mitigasi:
                  </span>
                  <ul className="space-y-2 pl-1">
                    {item.mitigation.map((step, listIdx) => (
                      <li key={listIdx} className="flex gap-2 items-start text-xs text-gray-300">
                        <span className="mt-1 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-brand-gold/10 text-brand-gold shrink-0 text-[9px] font-mono">
                          ★
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
