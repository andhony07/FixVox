import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  CheckCircle,
  ArrowRight,
  Wrench,
} from 'lucide-react';
import { RepairRecord } from '../types';
import { speakText, stopSpeaking } from '../services/speech';
import { useLanguage } from '../context/LanguageContext';

interface RepairCardProps {
  repair: RepairRecord;
  score?: number;
  matchReasons?: string[];
  onViewDetails: (repair: RepairRecord) => void;
}

export const RepairCard: React.FC<RepairCardProps> = ({
  repair,
  score,
  matchReasons,
  onViewDetails,
}) => {
  const { t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleToggleSpeak = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const firstStep = repair.repair_steps[0] || 'Inspect appliance carefully.';
      const spokenSummary = `Appliance: ${repair.appliance_name}. Probable diagnosis: ${repair.possible_diagnosis}. Immediate first step: ${firstStep}`;
      await speakText(spokenSummary, (repair.language as any) || 'en-IN');
      setIsSpeaking(false);
    }
  };

  const isSample = repair.record_source === 'sample';

  return (
    <div
      onClick={() => onViewDetails(repair)}
      className="card-base card-interactive p-5 sm:p-6 flex flex-col justify-between cursor-pointer group min-w-0 w-full overflow-hidden"
    >
      <div className="min-w-0">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold bg-[#172438] text-[#00D4FF] border border-[#00D4FF]/30 px-2.5 py-0.5 rounded-md">
              {repair.appliance_category}
            </span>
            {repair.brand && (
              <span className="text-xs text-[#94A3B8] font-medium bg-[#111B2B] px-2 py-0.5 rounded border border-[#1E2D44]">
                {repair.brand}
              </span>
            )}
          </div>

          {!isSample ? (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-500/40 flex items-center gap-1.5 flex-shrink-0">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              {t.card.verifiedFix}
            </span>
          ) : (
            <span className="text-xs font-medium text-[#94A3B8] bg-[#172438] px-2 py-0.5 rounded border border-[#1E2D44] flex-shrink-0">
              {t.card.standardGuide}
            </span>
          )}
        </div>

        {/* Appliance Name / Title */}
        <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-[#00D4FF] transition-colors mb-2 break-words leading-snug">
          {repair.appliance_name}
        </h3>

        {/* Problem statement */}
        <p className="text-sm text-[#CBD5E1] line-clamp-2 mb-3.5 leading-relaxed break-words">
          <span className="text-[#94A3B8] font-medium">{t.card.problemLabel} </span>
          {repair.reported_problem}
        </p>

        {/* Probable Diagnosis Box */}
        <div className="bg-[#172438] border border-[#1E2D44] border-l-4 border-l-[#00D4FF] rounded-xl p-3.5 mb-3.5 min-w-0 shadow-sm">
          <div className="text-[11px] font-bold text-[#00D4FF] uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5 text-[#00D4FF]" />
            <span>{t.card.diagnosisLabel}</span>
          </div>
          <p className="text-sm text-white font-medium leading-relaxed break-words">
            {repair.possible_diagnosis}
          </p>
        </div>

        {/* Match reasons if search result */}
        {matchReasons && matchReasons.length > 0 && (
          <div className="bg-[#080D18] border border-[#00D4FF]/20 rounded-lg p-3 mb-3.5 text-xs min-w-0">
            <div className="text-xs font-semibold text-[#00D4FF] mb-1.5 flex items-center justify-between">
              <span>{t.card.whyMatched}</span>
              {score && <span className="text-[#94A3B8] font-mono">{t.card.score}: {score}</span>}
            </div>
            <ul className="space-y-1 text-xs text-[#94A3B8]">
              {matchReasons.map((reason, idx) => (
                <li key={idx} className="flex items-center gap-2 break-words">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] flex-shrink-0" />
                  <span className="truncate">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Footer bar */}
      <div className="pt-3.5 border-t border-[#1E2D44] flex flex-wrap items-center justify-between gap-3 mt-auto">
        <div className="flex items-center gap-2.5 text-xs text-[#94A3B8] font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
            {repair.repair_steps.length} {t.common.steps}
          </span>
          <span>•</span>
          <span>{repair.required_tools.length} {t.common.tools}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSpeak}
            className={`p-2 rounded-lg border transition-all ${
              isSpeaking
                ? 'bg-[#00D4FF] text-[#080D18] border-[#00D4FF] shadow-md shadow-[#00D4FF]/25 font-bold'
                : 'bg-[#172438] text-[#94A3B8] hover:text-white hover:bg-[#1E2D44] border-[#1E2D44]'
            }`}
            title={isSpeaking ? t.common.stop : t.common.listen}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(repair)}
            className="btn-ghost text-xs text-[#00D4FF] hover:bg-[#00D4FF]/10 flex items-center gap-1.5 font-bold py-1.5 px-3 rounded-lg border border-[#00D4FF]/20 hover:border-[#00D4FF]/50 transition-all"
          >
            <span>{t.card.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
