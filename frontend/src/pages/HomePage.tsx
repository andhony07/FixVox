import React, { useEffect, useState } from 'react';
import {
  Mic,
  Wrench,
  PlusCircle,
  Clock,
  ArrowRight,
  Database,
  Flame,
  Award,
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle,
  WashingMachine,
  Snowflake,
  Wind,
  Droplets,
  Fan,
  Radio,
} from 'lucide-react';
import { NavSection, RepairRecord, StatsResponse, SearchHistoryItem } from '../types';
import { fetchStats, fetchRepairs, fetchSearchHistory } from '../services/api';
import { RepairCard } from '../components/RepairCard';
import { SafetyBanner } from '../components/SafetyBanner';
import { useLanguage } from '../context/LanguageContext';

interface HomePageProps {
  onNavigate: (section: NavSection, query?: string) => void;
  onViewRepair: (repair: RepairRecord) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onViewRepair }) => {
  const { t, language } = useLanguage();
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [recentRepairs, setRecentRepairs] = useState<RepairRecord[]>([]);
  const [recentSearches, setRecentSearches] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const categories = [
    { key: 'Washing Machine', name: t.home.catWashingMachine, desc: t.home.catWashingMachineDesc, icon: WashingMachine, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { key: 'Refrigerator', name: t.home.catRefrigerator, desc: t.home.catRefrigeratorDesc, icon: Snowflake, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { key: 'Air Conditioner', name: t.home.catAirConditioner, desc: t.home.catAirConditionerDesc, icon: Wind, color: 'text-sky-400', bg: 'bg-sky-500/10' },
    { key: 'Microwave Oven', name: t.home.catMicrowave, desc: t.home.catMicrowaveDesc, icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { key: 'Water Purifier', name: t.home.catWaterPurifier, desc: t.home.catWaterPurifierDesc, icon: Droplets, color: 'text-teal-400', bg: 'bg-teal-500/10' },
    { key: 'Electric Fan', name: t.home.catElectricFan, desc: t.home.catElectricFanDesc, icon: Fan, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  ];

  useEffect(() => {
    async function loadDashboardData() {
      try {
        setLoading(true);
        const [statsData, repairsData, historyData] = await Promise.all([
          fetchStats(),
          fetchRepairs(undefined, undefined, undefined),
          fetchSearchHistory(),
        ]);
        setStats(statsData);
        setRecentRepairs(repairsData.slice(0, 4));
        setRecentSearches(historyData.slice(0, 6));
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const sampleVoiceQuery = language === 'ta-IN'
    ? 'வாஷிங் மெஷின் ஓடுகிறது, ஆனால் தண்ணீர் வெளியேறவில்லை.'
    : 'My washing machine is running, but water is not draining.';

  return (
    <div className="page-wrapper space-y-8 sm:space-y-10 animate-fade-in">
      {/* 1. Hero Section with Intelligent Voice Console on the Right */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#111B2B] via-[#0E1726] to-[#080D18] border border-[#1E2D44] p-6 sm:p-8 lg:p-10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clear Positioning & Call to Action */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
              {t.home.heroBadge}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              {t.home.heroTitlePrefix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#3688FF]">
                {t.home.heroTitleVoice}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
              {t.home.heroDescription}
            </p>

            {/* Technical Trust Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#94A3B8] font-medium pt-1">
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-[#00D4FF]" />
                {t.home.trustOffline}
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-[#00D4FF]" />
                {t.home.trustDualEngine}
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle className="w-3.5 h-3.5 text-[#00D4FF]" />
                {t.home.trustZeroKeys}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('voice')}
                className="btn-primary text-sm sm:text-base py-3 px-6 shadow-lg shadow-[#00D4FF]/25 flex items-center gap-2.5 font-bold"
              >
                <Mic className="w-5 h-5 text-[#060D19]" />
                <span>{t.home.startSpeaking}</span>
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="btn-secondary text-sm sm:text-base py-3 px-6 flex items-center gap-2 border border-[#1E2D44] hover:border-[#00D4FF]/40 font-semibold"
              >
                <Wrench className="w-4 h-4 text-[#00D4FF]" />
                <span>{t.home.exploreRepairs}</span>
              </button>

              <button
                onClick={() => onNavigate('contribute')}
                className="btn-ghost text-sm text-[#94A3B8] hover:text-white py-3 px-4 flex items-center gap-1.5 border border-[#1E2D44] hover:border-[#00D4FF]/30 rounded-lg font-medium"
              >
                <PlusCircle className="w-4 h-4 text-[#3688FF]" />
                <span>{t.home.contributeFix}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Intelligent Voice Console Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-[#0B1322] border border-[#1E2D44] p-5 sm:p-6 shadow-2xl relative overflow-hidden">
              {/* Console Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1E2D44]">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]" />
                    <span className="absolute w-4 h-4 rounded-full bg-[#00D4FF]/40 animate-ping" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white">{t.home.consoleTitle}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#172438] px-2.5 py-1 rounded-md border border-[#1E2D44]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-[11px] font-mono font-medium text-[#00D4FF]">en-IN • ta-IN</span>
                </div>
              </div>

              {/* Center Mic Orb & Waveform */}
              <div className="py-5 flex flex-col items-center justify-center space-y-3.5 text-center">
                <div
                  onClick={() => onNavigate('voice')}
                  className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#00D4FF] via-[#0284C7] to-[#3688FF] flex items-center justify-center text-[#080D18] shadow-xl shadow-[#00D4FF]/25 mic-hero-pulse cursor-pointer hover:scale-105 active:scale-95 transition-all group"
                  title={t.home.consoleSpeakPrompt}
                >
                  <Mic className="w-9 h-9 group-hover:scale-110 transition-transform text-[#080D18] stroke-[2.5]" />
                </div>

                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-white tracking-wide">{t.home.consoleSpeakPrompt}</p>
                  <p className="text-xs text-[#94A3B8]">{t.home.consoleMicHint}</p>
                </div>

                {/* Ambient Waveform Preview with dynamic CSS oscillation */}
                <div className="flex items-center justify-center gap-1.5 h-9 px-4 py-1.5 bg-[#080D18] rounded-xl border border-[#1E2D44] w-full shadow-inner">
                  {[14, 24, 18, 30, 22, 28, 16, 32, 26, 20, 16, 28, 22, 26, 18, 14].map((h, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#3688FF] to-[#00D4FF] opacity-85 wave-bar-ambient"
                      style={{
                        height: `${h}px`,
                        animationDelay: `${(i % 5) * 0.18}s`,
                        animationDuration: `${1.2 + (i % 3) * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Sample Voice Prompt Chip */}
              <div
                onClick={() => onNavigate('voice', sampleVoiceQuery)}
                className="w-full p-3.5 rounded-xl bg-[#111B2B] hover:bg-[#172438] border border-[#1E2D44] hover:border-[#00D4FF]/50 cursor-pointer transition-all flex items-center justify-between group shadow-sm"
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#00D4FF] mb-1">
                    <Radio className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>{t.home.trySamplePrompt}</span>
                  </div>
                  <p className="text-xs font-medium text-[#E2E8F0] truncate group-hover:text-white transition-colors">
                    {t.home.samplePromptText}
                  </p>
                </div>
                <div className="w-7 h-7 rounded-lg bg-[#172438] group-hover:bg-[#00D4FF] group-hover:text-[#080D18] text-[#00D4FF] flex items-center justify-center transition-all flex-shrink-0">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mandatory Safety Notice */}
      <SafetyBanner />

      {/* 3. Four Balanced Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-base p-5 bg-[#111B2B] border-[#1E2D44] hover:border-[#00D4FF]/30 transition-all flex flex-col justify-between min-h-[125px] shadow-sm">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>{t.home.statRepairs}</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_repairs ?? 0}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 font-medium">
              {t.home.statRepairsDesc}
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] border-[#1E2D44] hover:border-[#00D4FF]/30 transition-all flex flex-col justify-between min-h-[125px] shadow-sm">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>{t.home.statAppliances}</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00D4FF] tracking-tight">
              6
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 font-medium">
              {t.home.statAppliancesDesc}
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] border-[#1E2D44] hover:border-[#00D4FF]/30 transition-all flex flex-col justify-between min-h-[125px] shadow-sm">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>{t.home.statQueries}</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-[#3688FF] flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_searches ?? 0}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 font-medium">
              {t.home.statQueriesDesc}
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] border-[#1E2D44] hover:border-[#00D4FF]/30 transition-all flex flex-col justify-between min-h-[125px] shadow-sm">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>{t.home.statLanguages}</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Mic className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              2
            </div>
            <p className="text-xs text-[#94A3B8] mt-1 font-medium">
              {t.home.statLanguagesDesc}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Appliance Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#00D4FF]" />
            <span>{t.home.categoriesTitle}</span>
          </h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>{t.common.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.key}
                onClick={() => onNavigate('explore', cat.key)}
                className="card-base card-interactive p-4 sm:p-5 text-center cursor-pointer flex flex-col items-center justify-center group h-full min-h-[140px] border-[#1E2D44] hover:border-[#00D4FF]/40 transition-all shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl ${cat.bg} border border-[#1E2D44] flex items-center justify-center ${cat.color} mb-3 group-hover:border-[#00D4FF]/50 group-hover:scale-105 transition-all shadow-inner`}>
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1 line-clamp-1 leading-normal">
                  {cat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Featured Repair Solutions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#00D4FF]" />
            <span>{t.home.featuredTitle}</span>
          </h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>{t.common.browseLibrary}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#94A3B8] col-span-2 card-base">
              {t.common.loading}
            </div>
          ) : recentRepairs.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] col-span-2 card-base">
              {t.explore.emptyTitle}
            </div>
          ) : (
            recentRepairs.map((repair) => (
              <RepairCard
                key={repair.id}
                repair={repair}
                onViewDetails={onViewRepair}
              />
            ))
          )}
        </div>
      </div>

      {/* 6. Recent Searches */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#3688FF]" />
            <span>{t.home.recentSearchesTitle}</span>
          </h2>
          <button
            onClick={() => onNavigate('history')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>{t.nav.history}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {loading ? (
            <div className="p-4 text-xs text-[#94A3B8] col-span-full card-base">{t.common.loading}</div>
          ) : recentSearches.length === 0 ? (
            <div className="p-4 text-xs text-[#64748B] italic col-span-full card-base">
              {t.home.noRecentSearches}
            </div>
          ) : (
            recentSearches.map((s) => (
              <div
                key={s.id}
                onClick={() => onNavigate('voice', s.query)}
                className="p-3.5 rounded-xl bg-[#111B2B] hover:bg-[#172438] border border-[#1E2D44] hover:border-[#00D4FF]/40 cursor-pointer transition-all flex items-center justify-between group min-w-0"
              >
                <div className="space-y-1 min-w-0 flex-1 pr-2">
                  <p className="text-sm font-semibold text-white truncate group-hover:text-[#00D4FF] transition-colors">
                    "{s.query}"
                  </p>
                  <div className="text-xs text-[#94A3B8] flex items-center gap-2">
                    <span className="font-mono text-[#00D4FF] font-semibold text-[11px] bg-[#00D4FF]/10 px-1.5 py-0.5 rounded border border-[#00D4FF]/20">
                      {s.language}
                    </span>
                    <span>•</span>
                    <span>{s.match_count} {s.match_count === 1 ? t.common.result : t.common.results}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#00D4FF] transition-colors flex-shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
