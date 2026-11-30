import React from 'react';
import { Mic, MicOff, Menu, X } from 'lucide-react';
import { VoiceLanguage } from '../types';

interface HeaderProps {
  language: VoiceLanguage;
  onLanguageChange: (lang: VoiceLanguage) => void;
  isMicAvailable: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  isMicAvailable,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigateHome,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0B1322]/90 backdrop-blur-md border-b border-[#1E2D44] px-4 lg:px-8 py-3.5 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer select-none" onClick={onNavigateHome}>
        <div className="w-10 h-10 rounded-xl bg-[#111B2B] border border-[#1E2D44] flex items-center justify-center p-1.5 shadow-sm">
          <img src="/logo.svg" alt="FixVox Logo" className="w-full h-full object-contain" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-white flex items-center">
              Fix<span className="text-[#00D4FF]">Vox</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/30 px-1.5 py-0.5 rounded font-semibold">
              v2.0 MVP
            </span>
          </div>
          <p className="text-xs text-[#94A3B8] font-medium hidden sm:block">
            Every Fix Has a Voice
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center bg-[#111B2B] border border-[#1E2D44] rounded-lg p-0.5 text-xs font-semibold">
          <button
            onClick={() => onLanguageChange('en-IN')}
            className={`px-2.5 py-1.5 rounded-md transition-all ${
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
            className={`px-2.5 py-1.5 rounded-md transition-all ${
              language === 'ta-IN'
                ? 'bg-[#00D4FF] text-[#080D18] font-bold shadow-sm'
                : 'text-[#94A3B8] hover:text-white'
            }`}
            title="Tamil (India - ta-IN)"
          >
            தமிழ்
          </button>
        </div>

        <div
          className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${
            isMicAvailable
              ? 'bg-[#00D4FF]/10 text-[#00D4FF] border-[#00D4FF]/30'
              : 'bg-amber-950/30 text-amber-400 border-amber-800/40'
          }`}
          title={isMicAvailable ? 'Web Speech API Ready' : 'Web Speech API unavailable in this browser; text fallback active'}
        >
          {isMicAvailable ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
          <span>{isMicAvailable ? 'Voice Ready' : 'Text Fallback'}</span>
        </div>

        <button
          onClick={onToggleMobileMenu}
          className="lg:hidden p-2 rounded-lg bg-[#111B2B] border border-[#1E2D44] text-[#94A3B8] hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};
