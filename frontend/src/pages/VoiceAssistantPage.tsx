import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  Search,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
  AlertTriangle,
  Sparkles,
  Info,
  CheckCircle,
  Wrench,
} from 'lucide-react';
import {
  VoiceLanguage,
  SpeechState,
  SearchResponse,
  RepairRecord,
} from '../types';
import {
  FixVoxSpeechRecognizer,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from '../services/speech';
import { searchRepairs } from '../services/api';
import { WaveformVisualizer } from '../components/WaveformVisualizer';
import { SpeechStateBadge } from '../components/SpeechStateBadge';
import { RepairCard } from '../components/RepairCard';
import { SafetyBanner } from '../components/SafetyBanner';

interface VoiceAssistantPageProps {
  initialQuery?: string;
  defaultLanguage?: VoiceLanguage;
  onViewRepair: (repair: RepairRecord) => void;
  onNavigateContribute: () => void;
}

const PRESET_QUERIES = [
  {
    label: 'Washing Machine Not Draining',
    query: 'My washing machine is running, but water is not draining.',
    lang: 'en-IN' as VoiceLanguage,
  },
  {
    label: 'Fridge Not Cooling / Warm',
    query: 'Fridge is running but not cooling and compressor runs continuously.',
    lang: 'en-IN' as VoiceLanguage,
  },
  {
    label: 'AC Indoor Water Dripping',
    query: 'Air conditioner indoor unit is leaking and dripping water on wall.',
    lang: 'en-IN' as VoiceLanguage,
  },
  {
    label: 'Microwave Food Cold',
    query: 'Microwave turntable spins and light is on, but food does not heat up.',
    lang: 'en-IN' as VoiceLanguage,
  },
  {
    label: 'Tamil: குளிர்சாதனப் பெட்டி குளிர்ச்சி இல்லை',
    query: 'குளிர்சாதனப் பெட்டி ஆன் ஆகி இருக்கு ஆனால் குளிர்ச்சி இல்லை.',
    lang: 'ta-IN' as VoiceLanguage,
  },
  {
    label: 'Tanglish: Washing Machine Thanni Pogala',
    query: 'Washing machine running aaguthu but thanni pogala drain aagala.',
    lang: 'ta-IN' as VoiceLanguage,
  },
];

export const VoiceAssistantPage: React.FC<VoiceAssistantPageProps> = ({
  initialQuery = '',
  defaultLanguage = 'en-IN',
  onViewRepair,
  onNavigateContribute,
}) => {
  const [language, setLanguage] = useState<VoiceLanguage>(defaultLanguage);
  const [speechState, setSpeechState] = useState<SpeechState>('idle');
  const [transcript, setTranscript] = useState<string>(initialQuery);
  const [interimText, setInterimText] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState<boolean>(false);
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [isSpeakingResult, setIsSpeakingResult] = useState<boolean>(false);

  const recognizerRef = useRef<FixVoxSpeechRecognizer | null>(null);
  const micSupported = isSpeechRecognitionSupported();

  useEffect(() => {
    recognizerRef.current = new FixVoxSpeechRecognizer(language);
    return () => {
      if (recognizerRef.current) {
        recognizerRef.current.abortListening();
      }
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (recognizerRef.current) {
      recognizerRef.current.setLanguage(language);
    }
  }, [language]);

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setTranscript(initialQuery);
      executeSearch(initialQuery, language);
    }
  }, [initialQuery]);

  const startVoiceInput = () => {
    setErrorMessage(null);
    setPermissionDenied(false);
    setInterimText('');
    stopSpeaking();
    setIsSpeakingResult(false);

    if (!recognizerRef.current) {
      recognizerRef.current = new FixVoxSpeechRecognizer(language);
    }

    const started = recognizerRef.current.startListening({
      onStart: () => {
        setSpeechState('listening');
      },
      onResult: (resultText, isFinal) => {
        if (isFinal) {
          setTranscript(resultText);
          setInterimText('');
          setSpeechState('processing');
          executeSearch(resultText, language);
        } else {
          setInterimText(resultText);
        }
      },
      onError: (errorType, msg) => {
        setSpeechState('error');
        setErrorMessage(msg);
        if (errorType === 'permission-denied') {
          setPermissionDenied(true);
        }
      },
      onEnd: () => {
        setSpeechState((prev) => (prev === 'listening' ? 'idle' : prev));
      },
    });

    if (!started) {
      setSpeechState('error');
    }
  };

  const stopVoiceInput = () => {
    if (recognizerRef.current) {
      recognizerRef.current.stopListening();
    }
    setSpeechState('idle');
  };

  const handleClear = () => {
    stopVoiceInput();
    stopSpeaking();
    setTranscript('');
    setInterimText('');
    setSearchResponse(null);
    setErrorMessage(null);
    setSpeechState('idle');
    setIsSpeakingResult(false);
  };

  const executeSearch = async (queryText: string, langToUse: VoiceLanguage) => {
    const q = queryText.trim();
    if (!q) return;

    try {
      setIsSearching(true);
      setSpeechState('processing');
      setErrorMessage(null);

      const response = await searchRepairs(q, langToUse);
      setSearchResponse(response);
      setSpeechState('success');

      if (response.spoken_response && isSpeechSynthesisSupported()) {
        setIsSpeakingResult(true);
        speakText(response.spoken_response, langToUse).then(() => {
          setIsSpeakingResult(false);
        });
      }
    } catch (err: any) {
      console.error('Search error:', err);
      setSpeechState('error');
      setErrorMessage(err.message || 'Failed to search repair knowledge database.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleToggleSpokenResponse = async () => {
    if (isSpeakingResult) {
      stopSpeaking();
      setIsSpeakingResult(false);
    } else if (searchResponse?.spoken_response) {
      setIsSpeakingResult(true);
      await speakText(searchResponse.spoken_response, language);
      setIsSpeakingResult(false);
    }
  };

  const handleSelectPreset = (preset: typeof PRESET_QUERIES[0]) => {
    setLanguage(preset.lang);
    setTranscript(preset.query);
    executeSearch(preset.query, preset.lang);
  };

  return (
    <div className="page-wrapper space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded border border-[#00D4FF]/25">
              Core Voice Interface
            </span>
            <span className="text-xs text-[#94A3B8]">en-IN & ta-IN Dual Engine</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Voice Repair Assistant
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 leading-relaxed">
            Describe what is broken. FixVox identifies the appliance, isolates symptoms, and reads diagnostic steps aloud.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SpeechStateBadge state={speechState} language={language} />

          <div className="flex items-center bg-[#111B2B] border border-[#1E2D44] rounded-lg p-0.5 text-xs font-semibold">
            <button
              onClick={() => setLanguage('en-IN')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                language === 'en-IN'
                  ? 'bg-[#00D4FF] text-[#080D18] font-bold'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              English (en-IN)
            </button>
            <button
              onClick={() => setLanguage('ta-IN')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                language === 'ta-IN'
                  ? 'bg-[#00D4FF] text-[#080D18] font-bold'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              தமிழ் (ta-IN)
            </button>
          </div>
        </div>
      </div>

      {!micSupported && (
        <div className="bg-[#172438] border-l-4 border-amber-500 border border-[#1E2D44] rounded-xl p-4 text-[#CBD5E1]">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-white">
                Web Speech API is not natively supported in this browser
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Google Chrome, Microsoft Edge, and modern Chromium browsers provide full Web Speech recognition. All text-based diagnosis and SQLite repair searching remain 100% functional below.
              </p>
            </div>
          </div>
        </div>
      )}

      {permissionDenied && (
        <div className="bg-[#2B1214] border-l-4 border-red-500 border border-[#7F1D1D] rounded-xl p-4 text-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-white">
                Microphone Access Denied by Browser
              </h4>
              <p className="text-xs leading-relaxed text-[#FECACA]">
                To enable voice input: click the lock/site settings icon in your browser URL bar, change "Microphone" to "Allow", and refresh. You can also type your problem in the text box below.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="card-base p-6 sm:p-10 bg-gradient-to-b from-[#111B2B] to-[#0D1522] border-[#1E2D44] shadow-xl space-y-6">
        <WaveformVisualizer isListening={speechState === 'listening'} />

        <div className="flex flex-col items-center justify-center gap-4 py-2">
          {speechState === 'listening' ? (
            <button
              onClick={stopVoiceInput}
              className="w-24 h-24 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-lg shadow-red-600/40 transition-all hover:scale-105 active:scale-95 mic-active"
              title="Stop listening"
            >
              <Square className="w-9 h-9 fill-current" />
            </button>
          ) : (
            <button
              onClick={startVoiceInput}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#00D4FF] to-[#3688FF] text-[#080D18] flex items-center justify-center shadow-lg shadow-[#00D4FF]/30 transition-all hover:scale-105 active:scale-95 group"
              title="Click to start speaking"
            >
              <Mic className="w-10 h-10 group-hover:scale-110 transition-transform" />
            </button>
          )}

          <div className="text-center">
            <p className="text-sm font-bold text-white">
              {speechState === 'listening' ? 'Listening to your voice...' : 'Click to Speak Appliance Symptoms'}
            </p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              {speechState === 'listening'
                ? 'Speak clearly in English or Tamil. Click the red button to finish.'
                : 'Or type/edit your problem in the input box below.'}
            </p>
          </div>
        </div>

        {interimText && (
          <div className="bg-[#0B1322] border border-[#00D4FF]/40 rounded-xl p-3 text-center text-xs sm:text-sm text-[#00D4FF] font-mono italic animate-pulse">
            "{interimText}"
          </div>
        )}

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] flex items-center justify-between">
            <span>Recognized Speech / Problem Description</span>
            <span className="text-xs font-normal text-[#94A3B8]">Editable before submission</span>
          </label>

          <div className="relative">
            <textarea
              rows={3}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="e.g. My washing machine is running, but water is not draining..."
              className="input-base text-sm sm:text-base resize-none pr-10 leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={() => executeSearch(transcript, language)}
                disabled={!transcript.trim() || isSearching}
                className="btn-primary text-xs sm:text-sm"
              >
                <Search className="w-4 h-4" />
                <span>{isSearching ? 'Diagnosing...' : 'Search Fix Knowledge'}</span>
              </button>

              <button
                onClick={handleClear}
                className="btn-secondary text-xs sm:text-sm"
                title="Clear input"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            {searchResponse?.spoken_response && (
              <button
                onClick={handleToggleSpokenResponse}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  isSpeakingResult
                    ? 'bg-[#00D4FF] text-[#080D18]'
                    : 'bg-[#172438] text-[#00D4FF] hover:bg-[#00D4FF]/20 border border-[#00D4FF]/30'
                }`}
                title="Read spoken diagnosis aloud"
              >
                {isSpeakingResult ? <VolumeX className="w-4 h-4 animate-pulse" /> : <Volume2 className="w-4 h-4" />}
                <span>{isSpeakingResult ? 'Stop Speech' : 'Replay Spoken Response'}</span>
              </button>
            )}
          </div>
        </div>

        {errorMessage && (
          <div className="bg-[#2B1214] border border-[#7F1D1D] rounded-xl p-3 text-xs text-[#FECACA] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="pt-2 border-t border-[#1E2D44]">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#00D4FF]" />
            <span>Quick Demonstration Presets (Click to Test)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESET_QUERIES.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectPreset(p)}
                className="text-xs bg-[#172438] hover:bg-[#1E2F4A] text-[#CBD5E1] hover:text-[#00D4FF] border border-[#1E2D44] hover:border-[#00D4FF]/40 px-3 py-1.5 rounded-lg transition-all"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {searchResponse && (
        <div className="space-y-6">
          <div className="card-base p-5 bg-[#111B2B] border-[#00D4FF]/30 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E2D44] pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded bg-[#00D4FF]/20 text-[#00D4FF]">
                  <CheckCircle className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold text-white tracking-wide">
                  Deterministic Query Extraction
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded border border-[#00D4FF]/30">
                {searchResponse.count} Match{searchResponse.count === 1 ? '' : 'es'} Found
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#172438] p-3.5 rounded-xl border border-[#1E2D44]">
                <div className="text-xs font-semibold text-[#94A3B8] mb-1">
                  Identified Appliance
                </div>
                <div className="text-sm font-bold text-[#00D4FF]">
                  {searchResponse.detected_category || 'General / Unclassified'}
                </div>
              </div>

              <div className="bg-[#172438] p-3.5 rounded-xl border border-[#1E2D44]">
                <div className="text-xs font-semibold text-[#94A3B8] mb-1">
                  Identified Symptoms
                </div>
                <div className="text-sm font-semibold text-white">
                  {searchResponse.detected_symptoms.length > 0
                    ? searchResponse.detected_symptoms.join(', ')
                    : 'Broad symptom query'}
                </div>
              </div>

              <div className="bg-[#172438] p-3.5 rounded-xl border border-[#1E2D44]">
                <div className="text-xs font-semibold text-[#94A3B8] mb-1">
                  Extracted Keywords
                </div>
                <div className="text-sm text-[#CBD5E1] truncate font-mono">
                  {searchResponse.extracted_keywords.length > 0
                    ? searchResponse.extracted_keywords.join(', ')
                    : '—'}
                </div>
              </div>
            </div>

            {searchResponse.spoken_response && (
              <div className="bg-[#0B1322] border border-[#1E2D44] rounded-xl p-4 flex items-start gap-3.5">
                <Volume2 className="w-5 h-5 text-[#00D4FF] flex-shrink-0 mt-0.5" />
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">
                    Spoken Diagnostic Summary
                  </div>
                  <p className="text-sm sm:text-base text-white italic leading-relaxed">
                    "{searchResponse.spoken_response}"
                  </p>
                </div>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-[#00D4FF]" />
              <span>Matching Repair Solutions ({searchResponse.results.length})</span>
            </h3>

            {searchResponse.results.length === 0 ? (
              <div className="card-base p-8 text-center space-y-3">
                <p className="text-sm text-[#94A3B8]">
                  No matching repair records found for this specific symptom in the SQLite database.
                </p>
                <button
                  onClick={onNavigateContribute}
                  className="btn-primary text-xs"
                >
                  Contribute This Fix to the Network
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {searchResponse.results.map((item) => (
                  <RepairCard
                    key={item.repair.id}
                    repair={item.repair}
                    score={item.score}
                    matchReasons={item.match_reasons}
                    onViewDetails={onViewRepair}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <SafetyBanner compact />
    </div>
  );
};
