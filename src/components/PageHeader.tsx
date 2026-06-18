import React, { useState } from 'react';
import { Page } from '../types';
import { OFFICIAL_INFO } from '../data';
import { Menu, X, Flame, Calendar, Award, Shield, Info, Users, Home, ShieldCheck } from 'lucide-react';

interface PageHeaderProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export default function PageHeader({ currentPage, onPageChange }: PageHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'utama', label: 'Utama', icon: <Home className="w-4 h-4" /> },
    { id: 'mengenai', label: 'Mengenai', icon: <Info className="w-4 h-4" /> },
    { id: 'rumah_sukan', label: 'Rumah Sukan', icon: <Shield className="w-4 h-4" /> },
    { id: 'acara', label: 'Acara', icon: <Flame className="w-4 h-4" /> },
    { id: 'jadual', label: 'Jadual', icon: <Calendar className="w-4 h-4" /> },
    { id: 'anugerah', label: 'Anugerah', icon: <Award className="w-4 h-4" /> },
    { id: 'jawatankuasa', label: 'Jawatankuasa', icon: <Users className="w-4 h-4" /> },
    { id: 'risiko', label: 'Risiko', icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  const handleNavClick = (page: Page) => {
    onPageChange(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full overflow-visible border-b border-white/10 bg-[#0F1C33]/50 backdrop-blur-md shadow-lg shadow-black/15">
      {/* Top bar for Logos and branding with strict hierarchy */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Left Side: Primary SK Kebangsaan Bebuloh Logo with higher visual hierarchy */}
        <div className="flex items-center gap-3">
          <img 
            src={OFFICIAL_INFO.schoolLogo} 
            alt="Logo Rasmi SK Kebangsaan Bebuloh" 
            className="h-12 w-auto object-contain brightness-110 drop-shadow-[0_2px_8px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // fallback if URL fails
              e.currentTarget.style.display = 'none';
            }}
          />
          <div>
            <span className="font-display text-xl tracking-wider text-white sm:text-2xl block leading-none">
              {OFFICIAL_INFO.eventName}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-gold/90 sm:text-xs">
              SK Kebangsaan Bebuloh, Labuan
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide rounded-md transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isActive 
                    ? 'text-white bg-brand-red/90 shadow-[0_2px_10px_rgba(217,31,38,0.3)]' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-brand-gold rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Secondary Bambusa Sports Logo (smaller, supporting position) */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end text-right leading-none">
            <span className="text-[9px] font-mono uppercase text-gray-400 tracking-wider">
              Powered by
            </span>
            <span className="text-[11px] font-bold text-white tracking-widest">
              BAMBUSA SPORTS
            </span>
          </div>
          <img 
            src={OFFICIAL_INFO.bambusaLogo} 
            alt="Bambusa Sports Logo" 
            className="h-9 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity duration-200"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-brand-red cursor-pointer"
            aria-label="Togle Navigation Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation List */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-brand-card/95 border-b border-white/10 shadow-2xl backdrop-blur-lg animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-md text-base font-semibold flex items-center gap-3 transition-colors ${
                    isActive 
                      ? 'text-white bg-brand-red/90' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
