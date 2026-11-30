import React from 'react';
import {
  Mic,
  MicOff,
  Menu,
  X,
  Home,
  Wrench,
  PlusCircle,
  Award,
  Clock,
} from 'lucide-react';
import { NavSection, VoiceLanguage } from '../types';

interface HeaderProps {
  currentSection: NavSection;
  language: VoiceLanguage;
  onLanguageChange: (lang: VoiceLanguage) => void;
  isMicAvailable: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigateHome: () => void;
}

const SECTION_TITLES: Record<NavSection, { title: string; subtitle: string; icon: React.ElementType }> = {
  home: {
    title: 'Dashboard Overview',
    subtitle: 'System health & quick diagnostic actions',
    icon: Home,
  },
  voice: {
    title: 'Voice Repair Assistant',
    subtitle: 'Dual-Engine speech recognition (en-IN & ta-IN)',
    icon: Mic,
  },
  explore: {
    title: 'Explore Knowledge Library',
    subtitle: 'Structured SQLite technician repository',
    icon: Wrench,
  },
  contribute: {
    title: 'Contribute Repair Guide',
    subtitle: 'Guided peer-verified technician submission',
    icon: PlusCircle,
  },
  contributions: {
    title: 'My Contributions',
    subtitle: 'Technician-authored repair solutions',
    icon: Award,
  },
  history: {
    title: 'Search & Query History',
    subtitle: 'Persistent SQLite query audit log',
    icon: Clock,
  },
};

export const Header: React.FC<HeaderProps> = ({
  currentSection,
  language,
  onLanguageChange,
  isMicAvailable,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigateHome,
}) => {
  const currentMeta = SECTION_TITLES[currentSection] || SECTION_TITLES.home;
  const SectionIcon = currentMeta.icon;

  return (
    <header className="sticky top-0 z-30 bg-[#080D18]/95 backdrop-blur-md border-b border-[#1E2D44] px-3.5 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between min-h-[60px] sm:min-h-[64px]">
      {/* Mobile Branding (Visible only on <lg) */}
      <div className="flex lg:hidden items-center gap-2 cursor-pointer select-none min-w-0" onClick={onNavigateHome}>
        <div className="w-8 h-8 rounded-lg bg-[#111B2B] border border-[#1E2D44] flex items-center justify-center p-1.5 shadow-sm flex-shrink-0">
          <img src="/logo.svg" alt="FixVox Logo" className="w-full h-full object-contain" />
        </div>
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-extrabold text-base tracking-tight text-white flex items-center">
            Fix<span className="text-[#00D4FF]">Vox</span>
          </span>
          <span className="text-[10px] font-mono font-semibold bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/30 px-1 py-0.2 rounded">
            v2.0
          </span>
        </div>
      </div>

      {/* Desktop Breadcrumb / Section Header (Visible only on lg+) */}
      <div className="hidden lg:flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#111B2B] border border-[#1E2D44] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
          <SectionIcon className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold text-white tracking-wide truncate">
              {currentMeta.title}
            </h1>
            <span className="text-xs font-medium bg-[#172438] text-[#94A3B8] border border-[#1E2D44] px-2 py-0.5 rounded flex-shrink-0">
              FixVox Network
            </span>
          </div>
          <p className="text-[11px] text-[#64748B] truncate">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Controls: Language + Mic Status + Mobile Toggle */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        {/* Language switcher */}
        <div className="flex items-center bg-[#111B2B] border border-[#1E2D44] rounded-lg p-0.5 text-xs font-semibold">
          <button
            onClick={() => onLanguageChange('en-IN')}
            className={`px-2 sm:px-2.5 py-1 rounded-md transition-all ${
              language === 'en-IN'
                ? 'bg-[#00D4FF] text-[#080D18] font-bold shadow-sm'
                : 'text-[#94A3B8] hover:text-white'
            }`}
            title="English (India - en-IN)"
          >
            EN
          </button>
          <button
            onClick={() => onLanguageChange('ta-IN')}
            className={`px-2 sm:px-2.5 py-1 rounded-md transition-all ${
              language === 'ta-IN'
                ? 'bg-[#00D4FF] text-[#080D18] font-bold shadow-sm'
                : 'text-[#94A3B8] hover:text-white'
            }`}
            title="Tamil (India - ta-IN)"
          >
            தமிழ்
          </button>
        </div>

        {/* Microphone status pill */}
        <div
          className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg border text-xs font-medium ${
            isMicAvailable
              ? 'bg-[#00D4FF]/10 text-[#00D4FF] border-[#00D4FF]/30'
              : 'bg-amber-950/30 text-amber-400 border-amber-800/40'
          }`}
          title={isMicAvailable ? 'Web Speech API Ready' : 'Web Speech API unavailable in this browser; text fallback active'}
        >
          {isMicAvailable ? <Mic className="w-3.5 h-3.5 flex-shrink-0" /> : <MicOff className="w-3.5 h-3.5 flex-shrink-0" />}
          <span className="hidden sm:inline">{isMicAvailable ? 'Voice Ready' : 'Text Fallback'}</span>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-1.5 rounded-lg bg-[#111B2B] border border-[#1E2D44] text-[#94A3B8] hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
