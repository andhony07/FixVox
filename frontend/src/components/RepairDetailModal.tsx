import React, { useState } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Zap,
  Wrench,
  CheckCircle2,
  Tag,
  Clock,
  User,
  ListOrdered,
} from 'lucide-react';
import { RepairRecord } from '../types';
import { speakText, stopSpeaking } from '../services/speech';
import { useLanguage } from '../context/LanguageContext';

interface RepairDetailModalProps {
  repair: RepairRecord | null;
  onClose: () => void;
}

export const RepairDetailModal: React.FC<RepairDetailModalProps> = ({ repair, onClose }) => {
  const { t } = useLanguage();
  const [isSpeakingAll, setIsSpeakingAll] = useState(false);
  const [activeSpeakingStep, setActiveSpeakingStep] = useState<number | null>(null);

  if (!repair) return null;

  const handleToggleSpeakAll = async () => {
    if (isSpeakingAll) {
      stopSpeaking();
      setIsSpeakingAll(false);
      setActiveSpeakingStep(null);
    } else {
      setIsSpeakingAll(true);
      const text = `Repair guidance for ${repair.appliance_name}. Probable diagnosis: ${
        repair.possible_diagnosis
      }. Safety warning: ${repair.safety_warnings}. Step 1: ${
        repair.repair_steps[0] || 'Inspect appliance'
      }. Step 2: ${repair.repair_steps[1] || 'Proceed with repair'}`;

      await speakText(text, (repair.language as any) || 'en-IN');
      setIsSpeakingAll(false);
    }
  };

  const handleSpeakStep = async (stepIndex: number, stepText: string) => {
    if (activeSpeakingStep === stepIndex) {
      stopSpeaking();
      setActiveSpeakingStep(null);
    } else {
      setActiveSpeakingStep(stepIndex);
      await speakText(`Step ${stepIndex + 1}: ${stepText}`, (repair.language as any) || 'en-IN');
      setActiveSpeakingStep(null);
    }
  };

  const isSample = repair.record_source === 'sample';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div
        className="bg-[#111B2B] border border-[#1E2D44] w-full max-w-3xl max-h-[92vh] rounded-2xl flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-6 border-b border-[#1E2D44] flex items-center justify-between bg-[#0B1322]/80">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-semibold bg-[#172438] text-[#00D4FF] border border-[#00D4FF]/30 px-2.5 py-0.5 rounded">
                {repair.appliance_category}
              </span>
              {repair.brand && (
                <span className="text-xs text-[#94A3B8] bg-[#172438] px-2 py-0.5 rounded border border-[#1E2D44]">
                  {repair.brand}
                </span>
              )}
              {isSample ? (
                <span className="text-[11px] font-medium text-[#94A3B8] bg-[#172438] px-2 py-0.5 rounded border border-[#1E2D44] flex items-center gap-1">
                  <Tag className="w-3 h-3 text-[#64748B]" />
                  {t.modal.demoBadge}
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/40 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {t.modal.techBadge}
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              {repair.appliance_name}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleToggleSpeakAll}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isSpeakingAll
                  ? 'bg-[#00D4FF] text-[#080D18]'
                  : 'bg-[#172438] text-[#00D4FF] hover:bg-[#00D4FF]/20 border border-[#00D4FF]/30'
              }`}
              title={t.modal.readoutAll}
            >
              {isSpeakingAll ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
              <span>{isSpeakingAll ? t.modal.stopReadout : t.modal.readoutAll}</span>
            </button>

            <button
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-lg bg-[#172438] text-[#94A3B8] hover:text-white hover:bg-[#1E2F4A] transition-colors"
              aria-label={t.modal.closeGuide}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          <div className="bg-[#2A1A08] border-l-4 border-[#F59E0B] border border-[#8A4B08] rounded-xl p-4 text-[#FDE68A]">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-white mb-1">
                  {t.modal.safetyPrecautions}
                </h4>
                <p className="text-xs sm:text-sm text-[#FDE68A] leading-relaxed">
                  {repair.safety_warnings}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#172438] border border-[#1E2D44] rounded-xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2">
              {t.modal.reportedProblem}
            </h4>
            <p className="text-base font-semibold text-white mb-3.5 leading-relaxed">
              {repair.reported_problem}
            </p>

            {repair.symptoms && repair.symptoms.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#00D4FF] mb-2">
                  Observed Symptoms
                </h5>
                <div className="flex flex-wrap gap-2">
                  {repair.symptoms.map((symptom, idx) => (
                    <span
                      key={idx}
                      className="text-xs sm:text-sm bg-[#0B1322] border border-[#1E2D44] text-[#CBD5E1] px-3 py-1.5 rounded-lg"
                    >
                      • {symptom}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#00D4FF]/10 border border-[#00D4FF]/30 rounded-xl p-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#00D4FF] mb-1.5">
              {t.modal.probableDiagnosis}
            </h4>
            <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
              {repair.possible_diagnosis}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <ListOrdered className="w-4 h-4 text-[#00D4FF]" />
                <span>{t.modal.instructions}</span>
              </h4>
              <span className="text-xs text-[#94A3B8]">
                {repair.repair_steps.length} {t.common.steps}
              </span>
            </div>

            <div className="space-y-3">
              {repair.repair_steps.map((step, idx) => {
                const isStepSpeaking = activeSpeakingStep === idx;
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-[#172438] border border-[#1E2D44] hover:border-[#00D4FF]/30 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center font-mono text-xs font-bold flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div className="flex-1 text-sm text-[#F1F5F9] leading-relaxed">
                      {step}
                    </div>
                    <button
                      onClick={() => handleSpeakStep(idx, step)}
                      className={`p-1.5 rounded-lg border flex-shrink-0 transition-colors ${
                        isStepSpeaking
                          ? 'bg-[#00D4FF] text-[#080D18] border-[#00D4FF]'
                          : 'bg-[#111B2B] text-[#94A3B8] hover:text-white border-[#1E2D44]'
                      }`}
                      title={t.modal.listenStep}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {repair.required_tools && repair.required_tools.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-2.5">
                <Wrench className="w-4 h-4 text-[#3688FF]" />
                <span>{t.modal.requiredTools}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {repair.required_tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-[#172438] border border-[#1E2D44] text-[#94A3B8] font-medium px-3 py-1 rounded-lg flex items-center gap-1.5"
                  >
                    <Wrench className="w-3 h-3 text-[#00D4FF]" />
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {repair.technician_notes && (
            <div className="bg-[#111B2B] border border-[#1E2D44] rounded-xl p-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#3688FF] mb-1.5">
                Technician Field Pro-Tip
              </h4>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed italic">
                "{repair.technician_notes}"
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#1E2D44] flex flex-wrap items-center justify-between text-xs text-[#64748B] gap-2">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5" />
              <span>Contributed by: {repair.contributor_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Record ID: #{repair.id} • {new Date(repair.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
