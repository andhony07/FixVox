import React from 'react';
import {
  Home,
  Mic,
  Wrench,
  PlusCircle,
  Award,
  Clock,
  ShieldCheck,
  ChevronRight,
  X,
} from 'lucide-react';
import { NavSection } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SidebarProps {
  currentSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
  onNavigateHome: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSection,
  onSelectSection,
  mobileMenuOpen,
  onCloseMobileMenu,
  onNavigateHome,
}) => {
  const { t } = useLanguage();

  const navItems = [
    {
      id: 'home' as NavSection,
      label: t.nav.home,
      icon: Home,
      description: t.nav.homeDesc,
    },
    {
      id: 'voice' as NavSection,
      label: t.nav.voice,
      icon: Mic,
      description: t.nav.voiceDesc,
      highlight: true,
    },
    {
      id: 'explore' as NavSection,
      label: t.nav.explore,
      icon: Wrench,
      description: t.nav.exploreDesc,
    },
    {
      id: 'contribute' as NavSection,
      label: t.nav.contribute,
      icon: PlusCircle,
      description: t.nav.contributeDesc,
    },
    {
      id: 'contributions' as NavSection,
      label: t.nav.contributions,
      icon: Award,
      description: t.nav.contributionsDesc,
    },
    {
      id: 'history' as NavSection,
      label: t.nav.history,
      icon: Clock,
      description: t.nav.historyDesc,
    },
  ];

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobileMenu();
  };

  const handleBrandClick = () => {
    onNavigateHome();
    onCloseMobileMenu();
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/75 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onCloseMobileMenu}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 h-screen w-68 lg:w-[270px] bg-[#080D18] border-r border-[#1E2D44] z-50 transition-transform duration-200 ease-in-out flex flex-col justify-between p-4 sm:p-5 flex-shrink-0 select-none overflow-y-auto ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Sidebar Branding */}
          <div className="flex items-center justify-between pb-4 border-b border-[#1E2D44]">
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={handleBrandClick}
            >
              <div className="w-10 h-10 rounded-xl bg-[#111B2B] border border-[#1E2D44] group-hover:border-[#00D4FF]/50 flex items-center justify-center p-2 shadow-sm transition-colors flex-shrink-0">
                <img src="/logo.svg" alt="FixVox Logo" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xl tracking-tight text-white flex items-center">
                    Fix<span className="text-[#00D4FF]">Vox</span>
                  </span>
                  <span className="text-[11px] font-mono font-semibold bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/30 px-1.5 py-0.5 rounded">
                    v2.0
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8] font-medium leading-none mt-1 truncate">
                  {t.nav.tagline}
                </p>
              </div>
            </div>

            <button
              onClick={onCloseMobileMenu}
              className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#172438]"
              aria-label="Close navigation drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#64748B] px-3 mb-2 flex items-center justify-between">
              <span>{t.nav.mainMenu}</span>
              <span className="text-[10px] font-mono text-[#475569]">{t.nav.local}</span>
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  data-nav={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all group ${
                    isActive
                      ? 'bg-[#172438] text-white border border-[#00D4FF]/40 shadow-md shadow-[#00D4FF]/5 font-semibold'
                      : 'text-[#CBD5E1] hover:text-white hover:bg-[#111B2B] border border-transparent hover:border-[#1E2D44] font-medium'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
                        isActive
                          ? 'bg-[#00D4FF]/20 text-[#00D4FF] border border-[#00D4FF]/30'
                          : item.highlight
                          ? 'bg-[#3688FF]/15 text-[#3688FF] group-hover:text-[#00D4FF] group-hover:bg-[#00D4FF]/10'
                          : 'bg-[#111B2B] text-[#94A3B8] group-hover:text-white group-hover:bg-[#172438]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap">
                      {item.label}
                      {item.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse flex-shrink-0" />
                      )}
                    </span>
                  </div>
                  {isActive ? (
                    <ChevronRight className="w-4 h-4 text-[#00D4FF] flex-shrink-0 ml-1" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-[#475569] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info box */}
        <div className="pt-4 border-t border-[#1E2D44]">
          <div className="bg-[#111B2B] border border-[#1E2D44] rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F1F5F9] mb-1">
              <ShieldCheck className="w-4 h-4 text-[#00D4FF] flex-shrink-0" />
              <span>{t.nav.engineTitle}</span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {t.nav.engineDesc}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
