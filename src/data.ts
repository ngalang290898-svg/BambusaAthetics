import { SportsHouse, AthleticEvent, ScheduleItem, Award, CommitteeSection, BidangTugasItem, RiskManagementItem, ImpactSection } from './types';

export const OFFICIAL_INFO = {
  eventName: "BAMBUSA ATHLETICS 2026",
  subtitle: "Temasya Sukan Olahraga MSS SK Kebangsaan Bebuloh",
  tagline: "Cergas • Berdisiplin • Berprestasi",
  organizer: "Unit Kokurikulum, SK Bebuloh",
  poweredBy: "Powered by Bambusa Sports",
  backgroundStadiumUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbeH9jKkEj2M6cMsyx2yenv9pgibaW3IfZuvnUpbUUqkx5SQy5gY3TVPBDy4RCqGXVuQhlSxq8QEzm4xQIDeeMOWSjxkUcZge-AD97bt6cb_ssg7BIp5vSbvD696-Ox5eQDur4LLE4ffKLLTgPVi_aWzdafrOyMxPRKfI0HzexBt36i09odJlX2QHUq7KXCXO8EK-CqxtNPxCj1EWOxLG2hXMRraTLqWznBWfou6C4VqNorkG5G2ijC_omOHAISHtCs7LOe5Z582AQ",
  schoolLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOHqIBlHefIh1AHlGnaBNyvZUHoakXrBDFwIBxOigVD2CPXPADO5JRH9XDY0S8nPOvDzpWv3GbjVN36nqePLW52p8kbz2TT8VDX_Cr0_5vH9dfpi41SrdmZU7SS3k8Mnq6_Ca9AuJpwSQDHoZvBzjHKG6A_eh2iOUeTj9AP9cJFTbwORIR_3_MT7E38Qb2u1bXekHKiloAXp6g9WCLOphYwMey7G82bh4DQdBOeZdqrTSN8hIIo6QJdArHk_y34a2VHMM6wb2rl1Km",
  bambusaLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyCJatyhpRsDJSXyZCVL46E3nbAea0ArC5pXLHVcyCqnWznQiQxG4Ane_XlNNaHBtvz7qefBmhjxZ74ucxOsTvgdv2C-OS_4IjYM7ODyj65DHP_sHRSn5RYmElibVBXxnFKKp2yz1HjJP6yFzH2ra42Iby76zALwqjKzKlW8iHmd6e1eYCRsgHUsBBj-uXHhqzHDn4uUjk6MPxbuOJjEvqNARDuCCh8X-wOs7eIHdg2ReYWXtuBBTmCheC2PUArGUlM6E94QHBkpGm",
};

// 8.0 RUMAH SUKAN - Strict official colours, no mascots, slogans or histories
export const SPORTS_HOUSES_DATA: SportsHouse[] = [
  {
    id: "mat_kilau",
    name: "Mat Kilau",
    color: "Kuning",
    hex: "#e9c349",
    textColor: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    leader: "",
    motto: "",
    mascot: "",
    bgGradient: "from-[#1b2210] to-[#0d1624]",
    stats: { gold: 0, silver: 0, bronze: 0, points: 0 },
    athletes: []
  },
  {
    id: "mat_salleh",
    name: "Mat Salleh",
    color: "Hijau",
    hex: "#2e7d32",
    textColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    leader: "",
    motto: "",
    mascot: "",
    bgGradient: "from-[#081f18] to-[#081220]",
    stats: { gold: 0, silver: 0, bronze: 0, points: 0 },
    athletes: []
  },
  {
    id: "rentap",
    name: "Rentap",
    color: "Biru",
    hex: "#0288d1",
    textColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    leader: "",
    motto: "",
    mascot: "",
    bgGradient: "from-[#051c2d] to-[#081220]",
    stats: { gold: 0, silver: 0, bronze: 0, points: 0 },
    athletes: []
  },
  {
    id: "dato_bahaman",
    name: "Dato' Bahaman",
    color: "Merah",
    hex: "#D91F26",
    textColor: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    leader: "",
    motto: "",
    mascot: "",
    bgGradient: "from-[#290d14] to-[#081220]",
    stats: { gold: 0, silver: 0, bronze: 0, points: 0 },
    athletes: []
  }
];

// 12.0 ACARA YANG DIPERTANDINGKAN - Split by Phases as per specification
export const EVENTS_DATA: AthleticEvent[] = [
  // Phase 1 - Acara Padang (3 Julai 2026, Padang SK Bebuloh)
  {
    id: "padang_1",
    category: "Padang",
    name: "Lompat Jauh L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "TrendingUp",
    description: "Acara padang lompatan jarak jauh ke atas sektor pasir bagi murid Tahap 2. Meliputi saringan dan pusingan akhir."
  },
  {
    id: "padang_2",
    category: "Padang",
    name: "Lompat Tinggi L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "ChevronsUp",
    description: "Acara padang lompatan ketinggian melepasi palang horizontal bagi murid Tahap 2."
  },
  {
    id: "padang_3",
    category: "Padang",
    name: "Lontar Peluru L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Award",
    description: "Acara padang kekuatan melontar peluru besi bagi murid Tahap 2."
  },
  // Phase 2 - Temasya Sukan Olahraga Balapan (5 Julai 2026, Padang SK Sungai Lada)
  {
    id: "balapan_1",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 1)",
    gender: "Campuran",
    ageGroup: "Bawah 10",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 1 (Tahap 1)."
  },
  {
    id: "balapan_2",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 2)",
    gender: "Campuran",
    ageGroup: "Bawah 10",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 2 (Tahap 1)."
  },
  {
    id: "balapan_3",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 3)",
    gender: "Campuran",
    ageGroup: "Bawah 10",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 3 (Tahap 1)."
  },
  {
    id: "balapan_4",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 4)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 4 (Tahap 2)."
  },
  {
    id: "balapan_5",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 5)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 5 (Tahap 2)."
  },
  {
    id: "balapan_6",
    category: "Balapan",
    name: "100 Meter L/P (Tahun 6)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Activity",
    description: "Acara larian pecut 100 Meter kategori Lelaki dan Perempuan untuk murid Tahun 6 (Tahap 2)."
  },
  {
    id: "balapan_7",
    category: "Balapan",
    name: "200 Meter L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Sparkles",
    description: "Acara larian pecut 200 Meter kategori Lelaki dan Perempuan untuk murid Tahap 2."
  },
  {
    id: "balapan_8",
    category: "Balapan",
    name: "4 x 100 Meter L/P (Tahap 1)",
    gender: "Campuran",
    ageGroup: "Bawah 10",
    icon: "Zap",
    description: "Acara lari berganti-ganti keseluruhan Tahap 1. Setiap Rumah Sukan menghantar Pasukan perwakilan."
  },
  {
    id: "balapan_9",
    category: "Balapan",
    name: "4 x 100 Meter L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Zap",
    description: "Acara lari berganti-ganti 4x100 Meter untuk Tahap 2."
  },
  {
    id: "balapan_10",
    category: "Balapan",
    name: "4 x 200 Meter L/P (Tahap 2)",
    gender: "Campuran",
    ageGroup: "Bawah 12",
    icon: "Zap",
    description: "Acara lari berganti-ganti 4x200 Meter untuk Tahap 2."
  }
];

// 15.0 ATUR CARA PROGRAM - Strictly separated into Phase 1 (SK Bebuloh) and Phase 2 (SK Sungai Lada)
export const SCHEDULE_DATA: ScheduleItem[] = [
  // Phase 1 - Acara Padang (3 Julai 2026, Padang SK Bebuloh)
  {
    id: "padang_1",
    time: "07:00 Pagi",
    title: "Pendaftaran, Taklimat Ringkas Peserta dan Pengadil",
    category: "Upacara",
    date: "3 Julai",
    location: "Padang SK Bebuloh",
    status: "Akan Datang"
  },
  {
    id: "padang_2",
    time: "07:30 Pagi",
    title: "Saringan & Pertandingan: Lompat Jauh Tahap 2 (L/P)",
    category: "Padang",
    date: "3 Julai",
    location: "Sektor Lompat Jauh, Padang SK Bebuloh",
    status: "Akan Datang"
  },
  {
    id: "padang_3",
    time: "07:30 Pagi",
    title: "Saringan & Pertandingan: Lompat Tinggi Tahap 2 (L/P)",
    category: "Padang",
    date: "3 Julai",
    location: "Sektor Lompat Tinggi, Padang SK Bebuloh",
    status: "Akan Datang"
  },
  {
    id: "padang_4",
    time: "07:30 Pagi",
    title: "Saringan & Pertandingan: Lontar Peluru Tahap 2 (L/P)",
    category: "Padang",
    date: "3 Julai",
    location: "Sektor Lontar Peluru, Padang SK Bebuloh",
    status: "Akan Datang"
  },
  {
    id: "padang_5",
    time: "10:00 Pagi",
    title: "Acara Padang Selesai & Perekodan Statistik Markah",
    category: "Rehat",
    date: "3 Julai",
    location: "Unit Urus Setia, Padang SK Bebuloh",
    status: "Akan Datang"
  },

  // Phase 2 - Temasya Sukan Olahraga (5 Julai 2026, Padang SK Sungai Lada)
  {
    id: "balapan_1",
    time: "07:00 Pagi",
    title: "Ketibaan Murid, Guru, Ibu Bapa dan Penjaga",
    category: "Upacara",
    date: "5 Julai",
    location: "Padang SK Sungai Lada, W.P. Labuan",
    status: "Akan Datang"
  },
  {
    id: "balapan_2",
    time: "07:45 Pagi",
    title: "Ketibaan Perasmi Utama & Tetamu Jemputan Kehormat",
    category: "Upacara",
    date: "5 Julai",
    location: "Pentas Utama, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_3",
    time: "08:00 Pagi",
    title: "Raptai Perbarisan & Kedudukan Kontinjen Rumah Sukan",
    category: "Upacara",
    date: "5 Julai",
    location: "Padang SK Sungai Lada, W.P. Labuan",
    status: "Akan Datang"
  },
  {
    id: "balapan_4",
    time: "08:15 Pagi",
    title: "Upacara Perasmian Temasya Sukan Olahraga",
    category: "Upacara",
    date: "5 Julai",
    location: "Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_5",
    time: "08:45 Pagi",
    title: "Pertandingan Balapan: Acara 200 Meter L/P (Tahap 2)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_6",
    time: "09:00 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 1)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_7",
    time: "09:15 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 2)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_8",
    time: "09:30 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 3)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_9",
    time: "09:45 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 4)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_10",
    time: "10:00 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 5)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_11",
    time: "10:15 Pagi",
    title: "Pertandingan Balapan: Acara 100 Meter L/P (Tahun 6)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_12",
    time: "10:30 Pagi",
    title: "Pertandingan Lari Berganti-Ganti: Acara 4 x 200 Meter L/P (Tahap 2)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_13",
    time: "10:45 Pagi",
    title: "Pertandingan Lari Berganti-Ganti: Acara 4 x 100 Meter L/P (Tahap 1)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_14",
    time: "11:00 Pagi",
    title: "Pertandingan Lari Berganti-Ganti: Acara 4 x 100 Meter L/P (Tahap 2)",
    category: "Balapan",
    date: "5 Julai",
    location: "Sektor Larian, Padang SK Sungai Lada",
    status: "Akan Datang"
  },
  {
    id: "balapan_15",
    time: "11:30 Pagi",
    title: "Upacara Penutupan Rasmi dan Sesi Penyampaian Hadiah Kejohanan",
    category: "Upacara",
    date: "5 Julai",
    location: "Pentas Utama, Padang SK Sungai Lada",
    status: "Akan Datang"
  }
];

// 14.0 ANUGERAH KEJOHANAN - Strictly official awards
export const AWARDS_DATA: Award[] = [
  {
    id: "award_johan",
    title: "Johan Keseluruhan Rumah Sukan",
    subtitle: "Juara Utama Temasya Sukan Olahraga",
    winner: "Rumah Sukan Terbaik Keseluruhan",
    house: "Juara",
    description: "Anugerah utama yang diberikan kepada Rumah Sukan yang memperolehi kutipan mata terkumpul tertinggi di akhir temasya.",
    prize: "Piala Pusingan Kejohanan & Sijil Penghargaan Rasmi",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcdfV0ZZxug7FmSPNK_0uNYYMW-6Xz-bQhGGerS5MbbhLeDgH-W2JaqMw_1qiBy8V8xpkkCZqRH23Y_Xb_vaL4NOuPlo-tAE7JboDHmjccLihzNmHMZYpd39FJN5cmWlqtZmUBzxJbUJNruDjJph9FHJFnk_Akv5YdJRD5uP06rMGGFwga2TDfQIyx7aZgsSHoaOt0ikBAFKWFhR6K-10Q9WzJVcOd62VUy9YQAZTrmxXiRNripKFBBZgD8yIh2Lmxo7Z0aLASp9F7"
  },
  {
    id: "award_naib_johan",
    title: "Naib Johan Keseluruhan Rumah Sukan",
    subtitle: "Tempat Kedua Kejohanan",
    winner: "Rumah Sukan Berprestasi Tinggi",
    house: "Naib Johan",
    description: "Anugerah berprestij untuk mengiktiraf kesungguhan dan pengumpulan mata tertinggi kedua pasukan rumah sukan.",
    prize: "Trofi Penghargaan Naib Johan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcdfV0ZZxug7FmSPNK_0uNYYMW-6Xz-bQhGGerS5MbbhLeDgH-W2JaqMw_1qiBy8V8xpkkCZqRH23Y_Xb_vaL4NOuPlo-tAE7JboDHmjccLihzNmHMZYpd39FJN5cmWlqtZmUBzxJbUJNruDjJph9FHJFnk_Akv5YdJRD5uP06rMGGFwga2TDfQIyx7aZgsSHoaOt0ikBAFKWFhR6K-10Q9WzJVcOd62VUy9YQAZTrmxXiRNripKFBBZgD8yIh2Lmxo7Z0aLASp9F7"
  },
  {
    id: "award_ketiga",
    title: "Tempat Ketiga Keseluruhan Rumah Sukan",
    subtitle: "Podium Ketiga Kejohanan",
    winner: "Rumah Sukan Semangat Waja",
    house: "Tempat Ketiga",
    description: "Meraikan keazaman dan sumbangan mata kukuh kontinjen rumah sukan yang berada di tangga ketiga.",
    prize: "Trofi Gangsa Keseluruhan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcdfV0ZZxug7FmSPNK_0uNYYMW-6Xz-bQhGGerS5MbbhLeDgH-W2JaqMw_1qiBy8V8xpkkCZqRH23Y_Xb_vaL4NOuPlo-tAE7JboDHmjccLihzNmHMZYpd39FJN5cmWlqtZmUBzxJbUJNruDjJph9FHJFnk_Akv5YdJRD5uP06rMGGFwga2TDfQIyx7aZgsSHoaOt0ikBAFKWFhR6K-10Q9WzJVcOd62VUy9YQAZTrmxXiRNripKFBBZgD8yIh2Lmxo7Z0aLASp9F7"
  },
  {
    id: "award_keempat",
    title: "Tempat Keempat Keseluruhan Rumah Sukan",
    subtitle: "Penyertaan yang Cemerlang dan Kental",
    winner: "Rumah Sukan Berwibawa",
    house: "Tempat Keempat",
    description: "Mengiktiraf kemeriahan dan penglibatan saksama seluruh kontinjen yang menyahut Dasar 1 Murid 1 Sukan.",
    prize: "Trofi Khas Penghargaan Sukan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcdfV0ZZxug7FmSPNK_0uNYYMW-6Xz-bQhGGerS5MbbhLeDgH-W2JaqMw_1qiBy8V8xpkkCZqRH23Y_Xb_vaL4NOuPlo-tAE7JboDHmjccLihzNmHMZYpd39FJN5cmWlqtZmUBzxJbUJNruDjJph9FHJFnk_Akv5YdJRD5uP06rMGGFwga2TDfQIyx7aZgsSHoaOt0ikBAFKWFhR6K-10Q9WzJVcOd62VUy9YQAZTrmxXiRNripKFBBZgD8yIh2Lmxo7Z0aLASp9F7"
  },
  {
    id: "award_olahragawan",
    title: "Anugerah Olahragawan Keseluruhan",
    subtitle: "Tokoh Atlet Lelaki Terbaik Kejohanan",
    winner: "Khas Juri - Berdasarkan Pencapaian & Rekod Terbaik",
    house: "Olahragawan",
    description: "Anugerah kemuncak individu lelaki yang mendominasi podium kemenangan dan mempamerkan disiplin kesukanan tertinggi.",
    prize: "Piala Tokoh Olahragawan & Wang Sijil Penghargaan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN_Vo6TBG5TojXyueHIxFj-3jyablTvlbYcWr2ei8y7WAu98U44zA2EA0O-beAHyYj7gIM2X80sK2hLzj8B1HlPT3cYjhV0wZOTbRT8wUpz1LuKFBAOK_n7N3na88LMdy-4hicC_Or0rVoAfpRXWdE-qzFCQvIcsN2cHMS_5oA4MtrjhUu37YgsWgPdeJ-vT1H5V7nFX4C_bOuU5Rrw4QY6zsWOUV10E2xo3wjm9pnQK5s4E6eUB7aNSWejf2ugfkbpUXuCRT0XvTh"
  },
  {
    id: "award_olahragawati",
    title: "Anugerah Olahragawati Keseluruhan",
    subtitle: "Tokoh Atlet Perempuan Terbaik Kejohanan",
    winner: "Khas Juri - Berdasarkan Pencapaian & Rekod Terbaik",
    house: "Olahragawati",
    description: "Anugerah kemuncak individu perempuan yang menunjukkan kepantasan, rekod yang memukau dan penglibatan aktif.",
    prize: "Piala Tokoh Olahragawati & Wang Sijil Penghargaan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrrclEWdZnvryHoxMSHVs66tqfwHMYxoPD2ZjkqnOfEIbjJC6NLRPl8jscurVGVkTgeOlCBvP9vl0zZ55Vw45_AxU2N6_pSw0t6kbxMTeNRAnV8sXRLscbTMeLm9pVrC40OqMnXIkQoNVJjDyVopbyyGhqGKjV_vSGv5ATRin0mvvWsfXDKioO6TOQBAAIq9bS0nxtrwT550aYcBJ9EoWrPAogRivQ9oNCl2sAucAYApIJYUNoJIrSc1gL_8SNwjA_zMY3_e9rGZ42"
  }
];

// Committee Grouping: 5 official groups
export const EX_COMMITTEE_DATA = [
  {
    group: "1. Jawatankuasa Induk",
    roles: [
      {
        role: "Penaung",
        name: "Pengarah Pendidikan, Jabatan Pendidikan W.P. Labuan",
        department: "Jabatan Pendidikan W.P. Labuan",
        tasks: [
          "Membimbing keseluruhan visi perjalanan kokurikulum sukan di peringkat WP Labuan.",
          "Menyediakan sokongan institusi dan pengawasan peringkat tinggi."
        ]
      },
      {
        role: "Penasihat 1",
        name: "Ketua Penolong Pengarah, Sektor Pembangunan Murid, JPWPL",
        department: "Sektor Pembangunan Murid, JPWPL",
        tasks: [
          "Memberikan nasihat kepakaran profesional berhubung penyelarasan aktiviti murid negeri.",
          "Memastikan garis panduan keselamatan aktiviti sukan luar dipatuhi sepenuhnya."
        ]
      },
      {
        role: "Penasihat 2 (Guru Besar)",
        name: "Encik Maidan bin Dali @ Sumardi",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Memantau dan meluluskan kertas kerja rasmi serta belanjawan kejohanan.",
          "Menjadi pautan koordinasi utama antara jawatankuasa sekolah dengan jabatan dan agensi luar."
        ]
      },
      {
        role: "Pengerusi (Penolong Kanan Kokurikulum)",
        name: "Encik Zulkipli bin Pabin",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Mempunyai tanggungjawab eksekutif terhadap perancangan dan aliran kerja jawatankuasa.",
          "Memimpin mesyuarat penyelarasan sukan, memastikan semua fasa berjalan mengikut jadual."
        ]
      },
      {
        role: "Naib Pengerusi 1 (Penolong Kanan Pentadbiran)",
        name: "Encik Soimin bin Doimin @ Shahrulnizam",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Membantu pengerusi mengawal kualiti pentadbiran dan logistik kejohanan.",
          "Menyelaras tugasan ganti kelas semasa sesi persediaan kejohanan dijalankan."
        ]
      },
      {
        role: "Naib Pengerusi 2 (Penolong Kanan HEM)",
        name: "Puan DG Ruzanna @ Dgku Adik binti Hj Ag Tangah",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Mengawal hal ehwal keselamatan murid, kebajikan am, dan penglibatan persaudaraan murid.",
          "Menyelaras khidmat bantuan pertolongan cemas dan pelan bencana."
        ]
      },
      {
        role: "Setiausaha (Setiausaha Sukan)",
        name: "Encik Fernandez Ngalang Douglas",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Menyusun dokumentasi lengkap, surat menyurat rasmi, dan pengurusan mesyuarat.",
          "Menyediakan kertas kerja dan berurusan dengan pihak stadium atau padang kejohanan."
        ]
      },
      {
        role: "Bendahari",
        name: "Puan Julainah binti Wali",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Mengurus kutipan, tadbir urus kewangan rasmi, resit jualan dan pengeluaran tunai tuntutan runcit.",
          "Menyediakan penyata akaun kewangan berlandaskan tatacara kewangan sekolah."
        ]
      },
      {
        role: "Ahli Jawatankuasa",
        name: "Semua Guru dan Anggota Kumpulan Pelaksana (AKP) SK Bebuloh",
        department: "SK Kebangsaan Bebuloh",
        tasks: [
          "Membantu pelaksanaan operasi di mana-mana jabatan sesejujurnya mengikut tugasan dari semasa ke semasa."
        ]
      }
    ]
  },
  {
    group: "2. Pengurusan Kejohanan",
    roles: [
      {
        role: "PENGURUS KEJOHANAN",
        name: "Encik Fernandez Ngalang Douglas",
        department: "Unit Sukan SK Bebuloh",
        tasks: [
          "Bertanggungjawab menguruskan keseluruhan kelancaran teknikal dan pentadbiran temasya sukan.",
          "Menyelaras tugas semua jawatankuasa pelaksana dan memastikan setiap pegawai bersedia di lokasi masing-masing.",
          "Memastikan tempat pertandingan selamat dan mengikut spesifikasi yang ditetapkan."
        ]
      },
      {
        role: "JURU ACARA MAJLIS",
        name: "Puan Jamilah binti Ag Kanak",
        department: "Protokol & Publisiti",
        tasks: [
          "Mengendalikan pengumuman peristiwa, jadual perbarisan sukan, penyampaian pingat dengan pematuhan laras bahasa majlis rasmi.",
          "Memastikan hebahan penting, pengumuman nama pemenang dan program mengikut masa dengan tersusun."
        ]
      },
      {
        role: "STATISTIK & PENCATAT REKOD",
        name: "Cik Nur Izzati binti Mohamad Sabri (Ketua), Cik Nur Akmal binti Mohd Sambri, Puan Noranis Lyana binti Zambery, Cik Nurul Farahin Gazer",
        department: "Unit Statistik",
        tasks: [
          "Mengumpul data pemenang dari stesen penamat serta stesen padang.",
          "Memasukkan dan menyusun kutipan markah rasmi ke papan kedudukan kejohanan.",
          "Mengesahkan pengiraan mata untuk penentuan kedudukan johan, naib johan sehingga keempat."
        ]
      }
    ]
  },
  {
    group: "3. Pegawai Balapan",
    roles: [
      {
        role: "PEGAWAI PELEPAS",
        name: "Encik Mohd Aqil bin Mahrop, Encik Mohd Amirul Arsyad",
        department: "Unit Kepegawaian Balapan",
        tasks: [
          "Memeriksa kesediaan hakim penamat dan kebolehfungsian wisel/pemicit pelepasan.",
          "Mengawal garisan pelepasan untuk acara pecut 100 Meter, 200 Meter, 4x100 Meter dan 4x200 Meter.",
          "Mengesan pelanggaran lorong semasa pelepasan dan mengarahkan sepakan semula (false start)."
        ]
      },
      {
        role: "HAKIM BALAPAN & PENANGKAP PEMENANG",
        name: "Encik Ahmad Nasuha bin Mohamad Izani, Encik Muhamad Arif Zakwan bin Jusoh, Encik Mohamad Aidil Ahmad Nazri, Encik Ahmad Adham bin Yusof, Cik Nur Sakilah Sakil, Puan Murnie Liana binti Rahim",
        department: "Unit Pengadilan Balapan",
        tasks: [
          "Mengawasi peserta berlari dalam lorong yang betul sepanjang stesen balapan.",
          "Menangkap kedudukan pemenang dari Tempat Pertama, Kedua, Ketiga dan Keempat secara fizikal di garisan penamat dengan jitu.",
          "Menyusun kedudukan pelari berganti-ganti di zon pertukaran baton."
        ]
      },
      {
        role: "PENJAGA MASA / TIMEKEEPER",
        name: "Encik Mohd Dzul Fadhly bin Musnin @ Masnin, Puan Aishah binti Ali, Cik Anis Sarah, Puan Carissa Lee Pit Ying, Puan Fazlina, Puan Nurul Intan Hasmira binti Hazami",
        department: "Unit Penjagaan Masa",
        tasks: [
          "Merekodkan masa larian bagi setiap baris pemenang dengan bantuan jam randek (stopwatch).",
          "Mencatatkan rekod masa rasmi bagi setiap saringan dan pusingan akhir."
        ]
      }
    ]
  },
  {
    group: "4. Pegawai Acara Padang",
    roles: [
      {
        role: "HAKIM ACARA PADANG",
        name: "Ustaz Muhamad Arif Zakwan bin Jusoh (Lompat Jauh), Ustaz Ahmad Adham bin Yusof (Lompat Tinggi), Ustaz Azhan bin Salleh (Lontar Peluru)",
        department: "Unit Sukan Padang",
        tasks: [
          "Menguruskan, memeriksa stesen padang (kawasan lompat jauh, lompat tinggi, lontar peluru) di Padang SK Bebuloh.",
          "Membuat pengukuran tepat bagi setiap cubaan lompatan atau lontaran.",
          "Mengesahkan cubaan batal (foul) dan mematuhi undang-undang kejohanan olahraga."
        ]
      }
    ]
  },
  {
    group: "5. Sokongan Operasi",
    roles: [
      {
        role: "PENGURUS HADIAH & CENDERAMATA",
        name: "Puan Norhafizah binti Lamudin, Puan Noor Hafidah binti Mohd Wali, Puan Salbianah binti Sibal",
        department: "Urusetia Hadiah",
        tasks: [
          "Menyediakan sistem pingat, trofi pusingan, dan cenderamata kepada perasmi di meja upacara.",
          "Mengatur susunan penerima hadiah dan membimbing tetamu VIP semasa upacara penyampaian pingat."
        ]
      },
      {
        role: "PEGAWAI PERTOLONGAN CEMAS",
        name: "Puan Noor Aimi binti Sambilan, Puan Juliana binti Mohd Arifin",
        department: "Unit Kesihatan",
        tasks: [
          "Menubuhkan stesen perubatan dan kit pertolongan cemas sedia ada di padang.",
          "Memberikan bantuan asas sukan segera seperti ais, spray kekejangan, balutan sekiranya berlaku kekejangan otot murid, terseliuh atau kelesuan."
        ]
      },
      {
        role: "KAWALAN KESELAMATAN & KEBERSIHAN",
        name: "Puan Sunarni binti Suyut, Encik Rizwan bin Sumon",
        department: "Keselamatan Sekolah & PIBG",
        tasks: [
          "Mengawal sempadan penonton agar tidak memasuki trek balapan semasa larian bermula.",
          "Memastikan murid-murid kekal berada di khemah sukan masing-masing demi keutamaan keselamatan.",
          "Melaksanakan pemeriksaan dan kempen kebersihan padang siri kejohanan."
        ]
      },
      {
        role: "TEKNIKAL SIAR RAYA (PA System)",
        name: "Encik Azhan bin Salleh, Encik Ahmad Nasuha bin Izani",
        department: "Unit Audio Visual",
        tasks: [
          "Memasang set pembesar suara berkuasa tinggi (outdoor) serta bekalan kuasa yang stabil di padang.",
          "Menyelaraskan mikrofon dengan penyampai juruacara tanpa gangguan teknikal bunyi."
        ]
      },
      {
        role: "JAMUAN VIP & PETUGAS",
        name: "Puan Siti Hajar binti Imran @ Ginulis, Puan Noni binti Ibrahim, Puan Razia @ Raziah binti Abdullah",
        department: "Katering & Jamuan",
        tasks: [
          "Menyandarkan susun atur hidangan yang sihat dan berkhasiat untuk tetamu jemputan rasmi serta guru petugas."
        ]
      },
      {
        role: "PENYEDIA BUKU PROGRAM & ATUR CARA",
        name: "Puan Murnie Liana binti Rahim",
        department: "Urusetia Dokumentasi",
        tasks: [
          "Reka bentuk grafik visual dan kandungan lengkap buku program elektronik mahupun fizikal."
        ]
      },
      {
        role: "JURU FOTO & PERAKAM PERISTIWA",
        name: "Encik Mohamad Saifullah M Jendeh, Cik Nicole Wrynn Walton",
        department: "Kreatif & Media",
        tasks: [
          "Menangkap gambar-gambar berimpak tinggi aksi penamat atlet, perasmian, perbarisan dan ekspresi kemenangan."
        ]
      },
      {
        role: "PERALATAN PERTANDINGAN & INFRASTRUKTUR",
        name: "Encik Muhamad Arif Zakwan bin Jusoh (Bukan Pertandingan), Encik Ahmad Adham bin Yusof (Pertandingan)",
        department: "Logistik & Alatan",
        tasks: [
          "Menyusun dan menyerahkan peralatan sukan standard (baton larian, peluru besi, tilam lompat tinggi, pita pengukur) di stesen masing-masing."
        ]
      }
    ]
  }
];

// 11.0 BIDANG TUGAS JAWATANKUASA - simplified lookup if needed, but EX_COMMITTEE_DATA contains absolute truth!
export const BIDANG_TUGAS_DATA: BidangTugasItem[] = []; // will use EX_COMMITTEE_DATA to keep it 100% unified!

// 16.0 PENGURUSAN RISIKO - Strictly based on Kertas Kerja
export const RISK_MANAGEMENT_DATA: RiskManagementItem[] = [
  {
    id: "risk_1",
    hazard: "Cuaca Buruk (Hujan lebat, kilat atau cuaca terlampau panas / strok haba).",
    impact: "Gangguan jadual, ancaman nyawa, dan masalah kesihatan kritikal.",
    mitigation: [
      "Memantau amaran cuaca MetMalaysia.",
      "Menangguhkan acara sekiranya hujan berserta kilat.",
      "Menyediakan tempat berteduh.",
      "Menggalakkan hidrasi kerap jika cuaca terlalu panas."
    ]
  },
  {
    id: "risk_2",
    hazard: "Kecederaan Murid (Kekejangan otot, terseliuh, jatuh melecet atau sesak nafas).",
    impact: "Trauma fizikal, ketidakupayaan meneruskan larian, dan panik dalam kalangan pemerhati.",
    mitigation: [
      "Mewajibkan sesi pemanasan badan sebelum bermula.",
      "Unit Pertolongan Cemas standby di tepi balapan.",
      "Kereta guru bersedia untuk evakuasi kecemasan ke klinik."
    ]
  },
  {
    id: "risk_3",
    hazard: "Kehilangan Murid (Murid merayau di kawasan terbuka padang luar sekolah).",
    impact: "Isu keselamatan, culik, atau murid tersesat semasa program berlangsung.",
    mitigation: [
      "Guru rumah sukan mengawal ketat pergerakan murid di dalam khemah rumah sukan.",
      "Sistem pas / kebenaran keluar khemah.",
      "Makluman pantas melalui Juru Acara."
    ]
  },
  {
    id: "risk_4",
    hazard: "Gangguan Peralatan (Kerosakan PA System, alatan pertandingan tidak cukup).",
    impact: "Perjalanan acara tergendala, masa terbuang, dan arahan tidak jelas.",
    mitigation: [
      "Ujian pra-teknikal dilakukan sehari sebelum.",
      "Menyediakan megaphone sandaran (backup).",
      "Pengurus Peralatan memeriksa stok secara rapi."
    ]
  },
  {
    id: "risk_5",
    hazard: "Kekurangan Bekalan Air Minuman",
    impact: "Dehidrasi melampau yang boleh membawa kepada pengsan atau kelesuan teruk.",
    mitigation: [
      "Menyediakan dispenser dan tong air mineral yang mencukupi.",
      "AJK Jamuan membuat tinjauan stok dari semasa ke semasa."
    ]
  }
];

// 17.0 IMPAK PROGRAM - Based on official Kertas Kerja
export const IMPAK_PROGRAM_DATA: ImpactSection[] = [
  {
    title: "Impak kepada Murid",
    description: "Membina ketahanan emosi yang jitu dengan keupayaan untuk menguruskan tekanan dan kegementaran (anxiety) semasa berada di medan pertandingan. Murid juga berpeluang merasai pengalaman praktikal sebenar bagaimana pengurusan olahraga diatur, di samping membina soft skills komunikasi berkesan dalam satu pasukan (contohnya komunikasi ketika pertukaran baton dalam lari berganti-ganti)."
  },
  {
    title: "Impak kepada Sekolah",
    description: "Menjadi platform bagi pengurusan mencungkil bakat terpendam di akar umbi yang boleh menjadi aset berharga dalam meningkatkan prestasi Kokurikulum sekolah di peringkat zon dan negeri. Kejayaan menguruskan program ini secara tidak langsung menaikkan imej institusi sebagai sebuah sekolah berwibawa yang berjaya mengimbangi kurikulum akademik dengan pembangunan ko-akademik."
  },
  {
    title: "Impak kepada Komuniti Sekolah",
    description: "Temasya Sukan Olahraga ini menjadi agen penyatuan (unifying factor) yang menghapuskan jurang antara guru, Anggota Kumpulan Pelaksana, serta ibu bapa. Kehadiran ibu bapa untuk memberi sokongan padu membuktikan sinergi kepimpinan sekolah yang telus dan berjaya mengeratkan silaturahim masyarakat sekitar melalui persekitaran yang sihat dan meriah."
  }
];
