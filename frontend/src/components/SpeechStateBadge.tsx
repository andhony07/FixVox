import React from 'react';
import { Loader2, CheckCircle2, AlertCircle, Radio } from 'lucide-react';
import { SpeechState, VoiceLanguage } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SpeechStateBadgeProps {
  state: SpeechState;
  language: VoiceLanguage;
}

export const SpeechStateBadge: React.FC<SpeechStateBadgeProps> = ({ state, language }) => {
  const { t } = useLanguage();
  const langLabel = language === 'ta-IN' ? 'Tamil (ta-IN)' : 'English (en-IN)';

  switch (state) {
    case 'listening':
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/40 border border-red-500/50 text-red-300 text-xs font-semibold animate-pulse">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span>{t.voice.stateListening} ({langLabel})</span>
        </div>
      );
    case 'processing':
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/40 text-[#00D4FF] text-xs font-semibold">
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>{t.voice.stateProcessing}</span>
        </div>
      );
    case 'success':
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.voice.solutionFound}</span>
        </div>
      );
    case 'error':
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950/40 border border-amber-500/40 text-amber-300 text-xs font-semibold">
          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
          <span>{t.voice.stateError}</span>
        </div>
      );
    case 'idle':
    default:
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#172438] border border-[#1E2D44] text-[#94A3B8] text-xs font-medium">
          <Radio className="w-3.5 h-3.5 text-[#00D4FF]" />
          <span>{t.voice.stateIdle} ({langLabel})</span>
        </div>
      );
  }
};
