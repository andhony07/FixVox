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
} from 'lucide-react';
import { NavSection } from '../types';

interface SidebarProps {
  currentSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSection,
  onSelectSection,
  mobileMenuOpen,
  onCloseMobileMenu,
}) => {
  const navItems = [
    {
      id: 'home' as NavSection,
      label: 'Home',
      icon: Home,
      description: 'System overview & quick actions',
    },
    {
      id: 'voice' as NavSection,
      label: 'Voice Assistant',
      icon: Mic,
      description: 'Speak appliance symptoms',
      highlight: true,
    },
    {
      id: 'explore' as NavSection,
      label: 'Explore Repairs',
      icon: Wrench,
      description: 'Search & browse knowledge',
    },
    {
      id: 'contribute' as NavSection,
      label: 'Contribute Repair',
      icon: PlusCircle,
      description: 'Share technician experience',
    },
    {
      id: 'contributions' as NavSection,
      label: 'My Contributions',
      icon: Award,
      description: 'Technician authored fixes',
    },
    {
      id: 'history' as NavSection,
      label: 'Search History',
      icon: Clock,
      description: 'Previous voice & text queries',
    },
  ];

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobileMenu();
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm"
          onClick={onCloseMobileMenu}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 lg:top-[65px] h-screen lg:h-[calc(100vh-65px)] w-64 bg-[#0B1322] border-r border-[#1E2D44] z-40 transition-transform duration-200 ease-in-out flex flex-col justify-between p-4 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-1.5 pt-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] px-3 mb-2 font-semibold">
            Navigation
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-all group ${
                  isActive
                    ? 'bg-[#172438] text-white border border-[#00D4FF]/40 shadow-sm'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[#111B2B] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-1.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-[#00D4FF]/20 text-[#00D4FF]'
                        : item.highlight
                        ? 'bg-[#3688FF]/15 text-[#3688FF] group-hover:text-[#00D4FF]'
                        : 'bg-[#172438] text-[#94A3B8] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold flex items-center gap-1.5">
                      {item.label}
                      {item.highlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
                      )}
                    </div>
                  </div>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-[#00D4FF]" />}
              </button>
            );
          })}
        </div>

        <div className="bg-[#111B2B] border border-[#1E2D44] rounded-xl p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F1F5F9] mb-1">
            <ShieldCheck className="w-4 h-4 text-[#00D4FF]" />
            <span>Deterministic Engine</span>
          </div>
          <p className="text-[11px] text-[#64748B] leading-relaxed">
            Zero mandatory external AI keys. Runs locally on SQLite with deterministic symptom matching.
          </p>
        </div>
      </aside>
    </>
  );
};
