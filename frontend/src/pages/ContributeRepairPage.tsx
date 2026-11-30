import React, { useState } from 'react';
import {
  Wrench,
  AlertTriangle,
  Mic,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  ShieldAlert,
  Send,
  Eye,
  CheckCircle2,
} from 'lucide-react';
import { RepairCreatePayload, VoiceLanguage, RepairRecord } from '../types';
import { createRepair } from '../services/api';
import { FixVoxSpeechRecognizer, isSpeechRecognitionSupported } from '../services/speech';

interface ContributeRepairPageProps {
  onSuccessNavigate: (createdRepair: RepairRecord) => void;
}

const CATEGORIES = [
  'Washing Machine',
  'Refrigerator',
  'Air Conditioner',
  'Microwave Oven',
  'Water Purifier',
  'Electric Fan',
  'Other Home Appliance',
];

export const ContributeRepairPage: React.FC<ContributeRepairPageProps> = ({
  onSuccessNavigate,
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createdRecord, setCreatedRecord] = useState<RepairRecord | null>(null);

  const [category, setCategory] = useState<string>('Washing Machine');
  const [applianceName, setApplianceName] = useState<string>('');
  const [brand, setBrand] = useState<string>('');
  const [reportedProblem, setReportedProblem] = useState<string>('');
  const [symptomInput, setSymptomInput] = useState<string>('');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [diagnosis, setDiagnosis] = useState<string>('');
  const [repairSteps, setRepairSteps] = useState<string[]>([
    'Disconnect 230V mains power supply before servicing.',
  ]);
  const [newStepText, setNewStepText] = useState<string>('');
  const [toolInput, setToolInput] = useState<string>('');
  const [tools, setTools] = useState<string[]>(['Screwdriver']);
  const [safetyWarnings, setSafetyWarnings] = useState<string>(
    'ELECTRICAL SAFETY: Disconnect 230V mains plug before removing any electrical covers.'
  );
  const [technicianNotes, setTechnicianNotes] = useState<string>('');
  const [contributorName, setContributorName] = useState<string>('');
  const [language, setLanguage] = useState<VoiceLanguage>('en-IN');
  const [explicitConfirmation, setExplicitConfirmation] = useState<boolean>(false);

  const [isVoiceRecording, setIsVoiceRecording] = useState<boolean>(false);

  const handleStartVoiceProblem = () => {
    if (!isSpeechRecognitionSupported()) {
      alert('Speech recognition is not supported in this browser. Please type.');
      return;
    }

    const recognizer = new FixVoxSpeechRecognizer(language);
    setIsVoiceRecording(true);

    recognizer.startListening({
      onStart: () => {},
      onResult: (text, isFinal) => {
        if (isFinal) {
          setReportedProblem((prev) => (prev ? `${prev} ${text}` : text));
          setIsVoiceRecording(false);
        }
      },
      onError: (type, msg) => {
        setIsVoiceRecording(false);
        console.warn('Voice error in contribute:', msg);
      },
      onEnd: () => {
        setIsVoiceRecording(false);
      },
    });
  };

  const handleAddSymptom = () => {
    if (symptomInput.trim() && !symptoms.includes(symptomInput.trim())) {
      setSymptoms([...symptoms, symptomInput.trim()]);
      setSymptomInput('');
    }
  };

  const handleRemoveSymptom = (index: number) => {
    setSymptoms(symptoms.filter((_, i) => i !== index));
  };

  const handleAddStep = () => {
    if (newStepText.trim()) {
      setRepairSteps([...repairSteps, newStepText.trim()]);
      setNewStepText('');
    }
  };

  const handleRemoveStep = (index: number) => {
    if (repairSteps.length <= 1) return;
    setRepairSteps(repairSteps.filter((_, i) => i !== index));
  };

  const handleAddTool = () => {
    if (toolInput.trim() && !tools.includes(toolInput.trim())) {
      setTools([...tools, toolInput.trim()]);
      setToolInput('');
    }
  };

  const handleRemoveTool = (index: number) => {
    setTools(tools.filter((_, i) => i !== index));
  };

  const canProceedToStep2 = applianceName.trim().length >= 3 && category;
  const canProceedToStep3 = reportedProblem.trim().length >= 8;
  const canProceedToStep4 = diagnosis.trim().length >= 8;
  const canProceedToStep5 = repairSteps.length >= 1;
  const canProceedToReview = safetyWarnings.trim().length >= 10;

  const handleSubmitContribution = async () => {
    if (!explicitConfirmation) {
      setErrorMessage('Please check the confirmation box to verify your technician submission.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMessage(null);

      const payload: RepairCreatePayload = {
        appliance_name: applianceName.trim(),
        appliance_category: category,
        brand: brand.trim() || undefined,
        reported_problem: reportedProblem.trim(),
        symptoms: symptoms.length > 0 ? symptoms : ['Observable malfunction'],
        possible_diagnosis: diagnosis.trim(),
        repair_steps: repairSteps,
        required_tools: tools,
        safety_warnings: safetyWarnings.trim(),
        technician_notes: technicianNotes.trim() || undefined,
        language,
        contributor_name: contributorName.trim() || 'Verified Field Technician',
        record_source: 'technician',
      };

      const result = await createRepair(payload);
      setCreatedRecord(result);
      setStep(7);
    } catch (err: any) {
      console.error('Failed to submit contribution:', err);
      setErrorMessage(err.message || 'Failed to submit repair contribution.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-wrapper max-w-4xl space-y-8 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00D4FF]">
            Technician Knowledge Contribution
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
          <span className="text-xs text-[#94A3B8]">Peer-Reviewed Network</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Contribute Repair Knowledge
        </h1>
        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
          Share verified diagnostics, safety steps, and component fixes. Every contribution is saved permanently to SQLite and tagged as a technician record.
        </p>
      </div>

      {step < 7 && (
        <div className="flex items-center justify-between border-b border-[#1E2D44] pb-4 overflow-x-auto text-xs">
          {[
            { num: 1, label: 'Appliance' },
            { num: 2, label: 'Problem' },
            { num: 3, label: 'Diagnosis' },
            { num: 4, label: 'Procedure' },
            { num: 5, label: 'Tools & Safety' },
            { num: 6, label: 'Confirm' },
          ].map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-2 cursor-pointer transition-colors ${
                step === s.num
                  ? 'text-[#00D4FF] font-bold'
                  : step > s.num
                  ? 'text-emerald-400 font-medium'
                  : 'text-[#64748B]'
              }`}
              onClick={() => {
                if (step > s.num) setStep(s.num);
              }}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold ${
                  step === s.num
                    ? 'bg-[#00D4FF] text-[#080D18]'
                    : step > s.num
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    : 'bg-[#172438] text-[#64748B]'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {errorMessage && (
        <div className="bg-[#2B1214] border border-[#7F1D1D] rounded-xl p-4 text-xs text-[#FECACA] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {step === 1 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Step 1: Appliance Category & Model Details</span>
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-2">
                Appliance Category *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                      category === cat
                        ? 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF] font-bold shadow-sm'
                        : 'bg-[#172438] text-[#CBD5E1] border-[#1E2D44] hover:bg-[#1E2F4A]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Appliance / Model Name *
              </label>
              <input
                type="text"
                value={applianceName}
                onChange={(e) => setApplianceName(e.target.value)}
                placeholder="e.g. Front Load Inverter Washing Machine (8kg)"
                className="input-base text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Brand (Optional)
              </label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. LG, Samsung, Whirlpool, Voltas, Generic"
                className="input-base text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              disabled={!canProceedToStep2}
              onClick={() => setStep(2)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Next: Describe Problem</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <h2 className="text-lg font-bold text-white flex items-center justify-between">
            <span>Step 2: Reported Appliance Problem & Symptoms</span>
            <button
              type="button"
              onClick={handleStartVoiceProblem}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                isVoiceRecording
                  ? 'bg-red-600 text-white border-red-500 animate-pulse'
                  : 'bg-[#172438] text-[#00D4FF] hover:bg-[#00D4FF]/20 border-[#00D4FF]/30'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{isVoiceRecording ? 'Listening...' : 'Dictate with Voice'}</span>
            </button>
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Detailed Problem Description *
              </label>
              <textarea
                rows={3}
                value={reportedProblem}
                onChange={(e) => setReportedProblem(e.target.value)}
                placeholder="e.g. Washing machine motor runs during wash, but drum fails to drain water before the spin cycle. OE error appears."
                className="input-base text-sm resize-none"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Be specific about sounds, display codes, and mechanical behavior.
              </p>
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Observable Symptoms
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={symptomInput}
                  onChange={(e) => setSymptomInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSymptom();
                    }
                  }}
                  placeholder="e.g. Water trapped in drum, buzzing noise from drain pump"
                  className="input-base text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddSymptom}
                  className="btn-secondary text-xs px-3"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {symptoms.map((s, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-[#172438] border border-[#1E2D44] text-[#CBD5E1] px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                  >
                    <span>{s}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSymptom(idx)}
                      className="text-[#64748B] hover:text-red-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-secondary text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canProceedToStep3}
              onClick={() => setStep(3)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Next: Diagnosis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <h2 className="text-lg font-bold text-white">
            Step 3: Root Cause & Possible Diagnosis
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Root Cause & Probable Diagnosis *
              </label>
              <textarea
                rows={3}
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Drain pump coin trap/lint filter choked by coins/pins, or pump impeller seized by foreign debris."
                className="input-base text-sm resize-none"
              />
              <p className="text-[11px] text-[#64748B] mt-1">
                Explain the technical cause so technicians can quickly verify before replacing components.
              </p>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="btn-secondary text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canProceedToStep4}
              onClick={() => setStep(4)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Next: Repair Procedure</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <h2 className="text-lg font-bold text-white flex items-center justify-between">
            <span>Step 4: Step-by-Step Repair Instructions</span>
            <span className="text-xs font-mono text-[#00D4FF]">
              {repairSteps.length} step(s) added
            </span>
          </h2>

          <div className="space-y-4">
            <div className="space-y-2.5">
              {repairSteps.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-[#172438] border border-[#1E2D44] rounded-xl text-xs sm:text-sm text-white"
                >
                  <span className="w-5 h-5 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] flex items-center justify-center font-mono font-bold flex-shrink-0 text-xs mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="flex-1 leading-relaxed">{s}</span>
                  {repairSteps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(idx)}
                      className="text-[#64748B] hover:text-red-400 p-1"
                      title="Remove step"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Add Next Step
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStepText}
                  onChange={(e) => setNewStepText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddStep();
                    }
                  }}
                  placeholder="e.g. Clean coins and lint from filter mesh, and test impeller spins freely..."
                  className="input-base text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddStep}
                  className="btn-secondary text-xs px-4"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Step</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="btn-secondary text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canProceedToStep5}
              onClick={() => setStep(5)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Next: Tools & Safety</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <h2 className="text-lg font-bold text-white">
            Step 5: Tools, Safety Warnings & Notes
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono font-bold uppercase text-amber-400 flex items-center gap-1.5 mb-1">
                <ShieldAlert className="w-4 h-4" />
                <span>Mandatory Safety Warnings * (Required)</span>
              </label>
              <textarea
                rows={2}
                value={safetyWarnings}
                onChange={(e) => setSafetyWarnings(e.target.value)}
                placeholder="e.g. ELECTRICAL HAZARD: Disconnect 230V mains plug before opening filter housing..."
                className="input-base text-sm resize-none border-amber-900/60 focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                Required Tools
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={toolInput}
                  onChange={(e) => setToolInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTool();
                    }
                  }}
                  placeholder="e.g. Multimeter, Pliers, Drain tray"
                  className="input-base text-xs sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleAddTool}
                  className="btn-secondary text-xs px-3"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Tool</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {tools.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-[#172438] border border-[#1E2D44] text-[#CBD5E1] px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                  >
                    <span>{t}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTool(idx)}
                      className="text-[#64748B] hover:text-red-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                  Technician Pro-Tip (Optional)
                </label>
                <textarea
                  rows={2}
                  value={technicianNotes}
                  onChange={(e) => setTechnicianNotes(e.target.value)}
                  placeholder="Field advice or nuances..."
                  className="input-base text-xs resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono font-bold uppercase text-[#94A3B8] block mb-1">
                  Your Name / Workshop Alias
                </label>
                <input
                  type="text"
                  value={contributorName}
                  onChange={(e) => setContributorName(e.target.value)}
                  placeholder="e.g. Murugan K. (Senior Appliance Tech)"
                  className="input-base text-xs sm:text-sm"
                />
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[11px] text-[#64748B]">Language:</span>
                  <button
                    type="button"
                    onClick={() => setLanguage('en-IN')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      language === 'en-IN' ? 'bg-[#00D4FF] text-[#080D18]' : 'bg-[#172438] text-[#94A3B8]'
                    }`}
                  >
                    en-IN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('ta-IN')}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      language === 'ta-IN' ? 'bg-[#00D4FF] text-[#080D18]' : 'bg-[#172438] text-[#94A3B8]'
                    }`}
                  >
                    ta-IN
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="btn-secondary text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canProceedToReview}
              onClick={() => setStep(6)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>Review Generated Record</span>
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="card-base p-6 sm:p-8 space-y-6 bg-[#111B2B]">
          <div className="flex items-center justify-between border-b border-[#1E2D44] pb-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Step 6: Review Generated Repair Record</span>
            </h2>
            <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-500/40 px-2.5 py-1 rounded font-semibold">
              Ready for Confirmation
            </span>
          </div>

          <div className="bg-[#0B1322] border border-[#1E2D44] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold bg-[#172438] text-[#00D4FF] px-2.5 py-0.5 rounded border border-[#00D4FF]/30">
                {category}
              </span>
              {brand && (
                <span className="text-xs text-[#94A3B8] bg-[#172438] px-2 py-0.5 rounded border border-[#1E2D44]">
                  {brand}
                </span>
              )}
              <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/40">
                Peer Contribution
              </span>
            </div>

            <h3 className="text-lg font-bold text-white">{applianceName}</h3>

            <div className="space-y-1">
              <div className="text-[11px] font-mono text-[#94A3B8] uppercase">Reported Problem</div>
              <p className="text-xs sm:text-sm text-[#CBD5E1]">{reportedProblem}</p>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-mono text-[#00D4FF] uppercase">Probable Diagnosis</div>
              <p className="text-xs sm:text-sm text-white font-medium">{diagnosis}</p>
            </div>

            <div className="bg-[#2A1A08] border border-[#8A4B08] rounded-xl p-3 text-xs text-[#FDE68A]">
              <div className="font-bold text-white mb-0.5 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>SAFETY PROTOCOL</span>
              </div>
              <div>{safetyWarnings}</div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-[#94A3B8] uppercase">
                Repair Steps ({repairSteps.length})
              </div>
              <ol className="list-decimal list-inside space-y-1 text-xs text-[#CBD5E1]">
                {repairSteps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            </div>

            {tools.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {tools.map((t, i) => (
                  <span key={i} className="text-[11px] bg-[#172438] text-[#94A3B8] px-2 py-0.5 rounded">
                    🛠️ {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#172438] border border-[#00D4FF]/30 rounded-xl p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={explicitConfirmation}
                onChange={(e) => setExplicitConfirmation(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-[#00D4FF] bg-[#111B2B] border-[#1E2D44] focus:ring-[#00D4FF]"
              />
              <div className="text-xs text-[#F1F5F9] leading-relaxed">
                <span className="font-bold text-white">Explicit Confirmation: </span>
                I confirm that I have verified these diagnostic steps and safety warnings for electrical compliance. I authorize FixVox to publish this record to the community repair database.
              </div>
            </label>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#1E2D44]">
            <button
              type="button"
              onClick={() => setStep(5)}
              className="btn-secondary text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!explicitConfirmation || isSubmitting}
              onClick={handleSubmitContribution}
              className="btn-primary text-xs sm:text-sm py-3 px-6"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving to Database...' : 'Confirm & Publish Record'}</span>
            </button>
          </div>
        </div>
      )}

      {step === 7 && createdRecord && (
        <div className="card-base p-8 sm:p-12 text-center bg-[#111B2B] border-emerald-500/40 space-y-4 animate-scale-up">
          <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Repair Record Confirmed & Published!
          </h2>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-md mx-auto leading-relaxed">
            Record <span className="text-[#00D4FF] font-mono font-bold">#{createdRecord.id}</span> for{' '}
            <strong className="text-white">{createdRecord.appliance_name}</strong> is now live in the FixVox knowledge library and searchable via voice and text queries.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onSuccessNavigate(createdRecord)}
              className="btn-primary text-xs sm:text-sm"
            >
              <span>View in Explore Repairs</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setStep(1);
                setApplianceName('');
                setReportedProblem('');
                setDiagnosis('');
                setExplicitConfirmation(false);
              }}
              className="btn-secondary text-xs sm:text-sm"
            >
              <span>Contribute Another Fix</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
