import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EX_COMMITTEE_DATA } from '../data';
import { Shield, Users, Activity, Sparkles, Heart, ChevronRight, CheckCircle, Info } from 'lucide-react';

export default function Jawatankuasa() {
  const [selectedGroup, setSelectedGroup] = useState<string>("1. Jawatankuasa Induk");
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  // Group icons matching the operations center mood
  const getGroupIcon = (groupName: string) => {
    if (groupName.includes("Induk")) return <Shield className="w-5 h-5 text-brand-red" />;
    if (groupName.includes("Pengurusan")) return <Users className="w-5 h-5 text-brand-gold" />;
    if (groupName.includes("Balapan")) return <Activity className="w-5 h-5 text-sky-400" />;
    if (groupName.includes("Padang")) return <Sparkles className="w-5 h-5 text-emerald-400" />;
    return <Heart className="w-5 h-5 text-purple-400" />;
  };

  const handleCardClick = (roleKey: string) => {
    if (expandedRole === roleKey) {
      setExpandedRole(null);
    } else {
      setExpandedRole(roleKey);
    }
  };

  const currentGroupData = EX_COMMITTEE_DATA.find(g => g.group === selectedGroup);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex flex-col gap-10 animate-fade-in text-left">
      
      {/* 1. OPERATIONS HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/10 pb-6 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-brand-red font-semibold uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
            Pusat Operasi Logistik & Pengurusan
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-wide">
            Jawatankuasa Kerja
          </h1>
          <p className="text-xs sm:text-sm font-mono text-brand-gold uppercase tracking-widest mt-0.5">
            BAMBUSA ATHLETICS 2026 Operations & Committee Control Panel
          </p>
        </div>
        <div className="bg-brand-card/30 border border-white/10 rounded-xl px-4 py-3 max-w-sm flex items-start gap-2.5">
          <Info className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-300 leading-relaxed">
            Klik pada mana-mana kad peranan pegawai untuk melihat perincian <strong>Nama Pegawai</strong> dan <strong>Bidang Tugas</strong> rasmi daripada Kertas Kerja.
          </p>
        </div>
      </div>

      {/* 2. CHIP NAVIGATION SWITCHER */}
      <div className="flex flex-wrap gap-2.5 sm:gap-3 bg-black/35 rounded-2xl p-2 border border-white/5 shadow-2xl">
        {EX_COMMITTEE_DATA.map((g) => {
          const isSelected = selectedGroup === g.group;
          return (
            <button
              key={g.group}
              onClick={() => {
                setSelectedGroup(g.group);
                setExpandedRole(null);
              }}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                isSelected 
                  ? 'bg-brand-red text-white shadow-xl shadow-brand-red/10 border-t border-white/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {getGroupIcon(g.group)}
              <span>{g.group.substring(3)}</span>
            </button>
          );
        })}
      </div>

      {/* 3. CORE INTERACTIVE CARD CENTRE */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <h2 className="font-display text-xl sm:text-2xl text-white uppercase tracking-wider">
            {selectedGroup}
          </h2>
          <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-0.5 rounded border border-white/10">
            {currentGroupData?.roles.length || 0} Kuasa Peranan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {currentGroupData?.roles.map((member, ind) => {
              const roleKey = `${selectedGroup}-${member.role}-${ind}`;
              const isExpanded = expandedRole === roleKey;

              return (
                <motion.div
                  key={roleKey}
                  layout="position"
                  onClick={() => handleCardClick(roleKey)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-350 border ${
                    isExpanded 
                      ? 'bg-[#12233f] border-brand-gold/50 shadow-2xl shadow-black/40 scale-[1.01]' 
                      : 'bg-[#0b1424] hover:bg-[#121c2e] border-white/5 hover:border-white/15 hover:-translate-y-1'
                  }`}
                >
                  {/* Glowing line border beam simulation when active */}
                  {isExpanded && (
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-red via-brand-gold to-brand-red animate-pulse" />
                  )}

                  <div className="p-6 flex flex-col gap-5">
                    
                    {/* Role title area (always visible) */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1.5 text-left">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-brand-gold/90 font-bold block">
                          Tadbir Urus / Peranan
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-wide uppercase group-hover:text-brand-gold transition-colors">
                          {member.role}
                        </h3>
                      </div>
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isExpanded 
                          ? 'border-brand-gold bg-brand-gold/10 text-brand-gold rotate-90' 
                          : 'border-white/10 text-gray-400 group-hover:border-white/20'
                      }`}>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Expandable details area */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="border-t border-white/10 pt-4 flex flex-col gap-4 text-left cursor-default"
                        onClick={(e) => e.stopPropagation()} // stop toggle collapse on content click
                      >
                        {/* Member Names */}
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                            Nama Pegawai Terlibat
                          </span>
                          <div className="flex flex-col gap-1.5">
                            {member.name.split(',').map(n => n.trim()).filter(Boolean).map((individualName, nameIdx) => (
                              <div
                                key={nameIdx}
                                className="text-sm font-semibold text-white tracking-wide bg-black/40 px-3.5 py-2.5 rounded-lg border border-white/5 flex items-center gap-2.5 hover:bg-white/5 transition-all"
                              >
                                <span className="w-2 h-2 rounded-full bg-brand-red shrink-0" />
                                <span>{individualName}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Member Tasks */}
                        {member.tasks && member.tasks.length > 0 && (
                          <div className="flex flex-col gap-2.5">
                            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                              Tanggungjawab / Bidang Tugas
                            </span>
                            <ul className="space-y-2">
                              {member.tasks.map((task, idx) => (
                                <li key={idx} className="flex gap-2.5 items-start text-xs text-gray-300 leading-relaxed">
                                  <CheckCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                                  <span>{task}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* Bottom department tag (always visible in small print) */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[10px] font-mono text-gray-400 uppercase">
                      <span>Sektor</span>
                      <span className="font-bold text-gray-300">{member.department || "SKB BEBULOH"}</span>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
