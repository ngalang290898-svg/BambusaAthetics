export type Page = 'utama' | 'mengenai' | 'rumah_sukan' | 'acara' | 'jadual' | 'anugerah' | 'jawatankuasa' | 'risiko';

export interface SportsHouse {
  id: string;
  name: string;
  color: string;
  hex: string;
  textColor: string;
  leader: string;
  motto: string;
  mascot: string;
  bgGradient: string;
  stats: {
    gold: number;
    silver: number;
    bronze: number;
    points: number;
  };
  athletes: string[];
}

export interface AthleticEvent {
  id: string;
  category: 'Padang' | 'Balapan';
  name: string;
  records?: {
    holder: string;
    house: string;
    record: string;
    year: string;
  };
  gender: 'Lelaki' | 'Perempuan' | 'Campuran';
  ageGroup: 'Bawah 10' | 'Bawah 12' | 'Terbuka';
  icon: string;
  description: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  category: 'Padang' | 'Balapan' | 'Upacara' | 'Rehat';
  date: string; // '3 Julai' or '5 Julai'
  location: string;
  status: 'Selesai' | 'Aktif' | 'Akan Datang';
}

export interface Award {
  id: string;
  title: string;
  subtitle: string;
  winner: string;
  house: string;
  description: string;
  prize: string;
  image: string;
}

export interface CommitteeRole {
  name: string;
  role: string;
  image?: string;
  department?: string;
  tasks?: string[];
}

export interface CommitteeSection {
  title: string;
  members: CommitteeRole[];
}

export interface BidangTugasItem {
  id: string;
  committee: string;
  tasks: string[];
}

export interface RiskManagementItem {
  id: string;
  hazard: string; // JENIS RISIKO
  impact: string; // IMPAK JANGKAAN
  mitigation: string[]; // LANGKAH MITIGASI (PENCEGAHAN & TINDAKAN)
}

export interface ImpactSection {
  title: string;
  description: string;
}

