import React, { useState } from 'react';
import {
  Wrench,
  AlertCircle,
  Volume2,
  VolumeX,
  CheckCircle,
  Tag,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { RepairRecord } from '../types';
import { speakText, stopSpeaking } from '../services/speech';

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
      className="card-base card-interactive p-5 flex flex-col justify-between cursor-pointer group"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold bg-[#172438] text-[#00D4FF] border border-[#00D4FF]/30 px-2.5 py-0.8 rounded-md">
              {repair.appliance_category}
            </span>
            {repair.brand && (
              <span className="text-xs text-[#94A3B8] font-medium bg-[#111B2B] px-2 py-0.5 rounded border border-[#1E2D44]">
                {repair.brand}
              </span>
            )}
          </div>

          {isSample ? (
            <span className="text-[11px] font-medium text-[#94A3B8] bg-[#172438] px-2 py-0.5 rounded border border-[#1E2D44] flex items-center gap-1" title="Demonstration dataset - not a real technician submission">
              <Tag className="w-3 h-3 text-[#64748B]" />
              Sample Demo Data
            </span>
          ) : (
            <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/40 flex items-center gap-1" title="Submitted and confirmed by technician">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              Technician Contributed
            </span>
          )}
        </div>

        <h3 className="font-bold text-base text-white group-hover:text-[#00D4FF] transition-colors mb-2">
          {repair.appliance_name}
        </h3>

        <p className="text-xs text-[#CBD5E1] line-clamp-2 mb-3 leading-relaxed">
          <span className="text-[#94A3B8] font-medium">Problem: </span>
          {repair.reported_problem}
        </p>

        <div className="bg-[#172438] border border-[#1E2D44] rounded-xl p-3 mb-3">
          <div className="text-[11px] font-mono text-[#00D4FF] font-semibold uppercase mb-1">
            Probable Diagnosis
          </div>
          <p className="text-xs text-[#F1F5F9] font-medium leading-snug">
            {repair.possible_diagnosis}
          </p>
        </div>

        {matchReasons && matchReasons.length > 0 && (
          <div className="bg-[#0B1322] border border-[#00D4FF]/20 rounded-lg p-2.5 mb-3 text-xs">
            <div className="text-[10px] font-mono text-[#00D4FF] font-bold uppercase mb-1 flex items-center justify-between">
              <span>Why this matched</span>
              {score && <span className="text-[#94A3B8]">Score: {score}</span>}
            </div>
            <ul className="space-y-1 text-[11px] text-[#94A3B8]">
              {matchReasons.map((reason, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#00D4FF]" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-[#1E2D44] flex items-center justify-between mt-2">
        <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
          <span>{repair.repair_steps.length} Steps</span>
          <span>•</span>
          <span>{repair.required_tools.length} Tools</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSpeak}
            className={`p-2 rounded-lg border transition-all ${
              isSpeaking
                ? 'bg-[#00D4FF] text-[#080D18] border-[#00D4FF] shadow-sm'
                : 'bg-[#172438] text-[#94A3B8] hover:text-white border-[#1E2D44]'
            }`}
            title={isSpeaking ? 'Stop voice readout' : 'Listen to diagnosis and first step'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(repair)}
            className="btn-ghost text-xs text-[#00D4FF] hover:bg-[#00D4FF]/10 flex items-center gap-1 font-semibold"
          >
            <span>View Fix</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
