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
} from 'lucide-react';
import { NavSection, RepairRecord, StatsResponse, SearchHistoryItem } from '../types';
import { fetchStats, fetchRepairs, fetchSearchHistory } from '../services/api';
import { RepairCard } from '../components/RepairCard';
import { SafetyBanner } from '../components/SafetyBanner';

interface HomePageProps {
  onNavigate: (section: NavSection, query?: string) => void;
  onViewRepair: (repair: RepairRecord) => void;
}

const CATEGORIES = [
  { name: 'Washing Machine', desc: 'Drain, spin & motor fixes', icon: '🧺' },
  { name: 'Refrigerator', desc: 'Cooling, defrost & compressor', icon: '❄️' },
  { name: 'Air Conditioner', desc: 'Airflow, filters & leaks', icon: '💨' },
  { name: 'Microwave Oven', desc: 'Heating & turntable repair', icon: '⚡' },
  { name: 'Water Purifier', desc: 'RO membrane & pump filters', icon: '💧' },
  { name: 'Electric Fan', desc: 'Capacitors & bearing wobble', icon: '🌀' },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onViewRepair }) => {
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [recentRepairs, setRecentRepairs] = useState<RepairRecord[]>([]);
  const [recentSearches, setRecentSearches] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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

  return (
    <div className="page-wrapper space-y-8 sm:space-y-10 animate-fade-in">
      {/* 1. Hero Section with Intelligent Voice Console on the Right */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#111B2B] via-[#0E1726] to-[#080D18] border border-[#1E2D44] p-6 sm:p-8 lg:p-10 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clear Positioning & Call to Action */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/25 text-[#00D4FF] text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
              Voice-First Appliance Knowledge Network
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Every Fix Has a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#3688FF]">Voice.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-xl">
              Speak natural Tamil or English appliance problems into your phone or PC. FixVox instantly extracts symptoms, isolates root causes, and speaks step-by-step repair solutions aloud.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('voice')}
                className="btn-primary text-sm sm:text-base py-3 px-6 shadow-lg shadow-[#00D4FF]/20 flex items-center gap-2.5 font-bold"
              >
                <Mic className="w-5 h-5 text-[#060D19]" />
                <span>Start Speaking</span>
              </button>

              <button
                onClick={() => onNavigate('explore')}
                className="btn-secondary text-sm sm:text-base py-3 px-6 flex items-center gap-2"
              >
                <Wrench className="w-4 h-4 text-[#00D4FF]" />
                <span>Explore Repairs</span>
              </button>

              <button
                onClick={() => onNavigate('contribute')}
                className="btn-ghost text-sm text-[#94A3B8] hover:text-white py-3 px-4 flex items-center gap-1.5 border border-[#1E2D44] hover:border-[#00D4FF]/30 rounded-lg"
              >
                <PlusCircle className="w-4 h-4 text-[#3688FF]" />
                <span>Contribute Fix</span>
              </button>
            </div>
          </div>

          {/* Right Column: Intelligent Voice Console Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-[#0B1322] border border-[#1E2D44] p-5 sm:p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#1E2D44]/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF] animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">Voice Console</span>
                </div>
                <span className="text-xs font-mono font-medium text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded border border-[#00D4FF]/30">
                  en-IN / ta-IN
                </span>
              </div>

              <div className="py-5 flex flex-col items-center justify-center space-y-3.5 text-center">
                <div
                  onClick={() => onNavigate('voice')}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#00D4FF] to-[#3688FF] flex items-center justify-center text-[#080D18] shadow-lg shadow-[#00D4FF]/25 cursor-pointer hover:scale-105 active:scale-95 transition-all group"
                  title="Click to start speaking"
                >
                  <Mic className="w-8 h-8 sm:w-9 sm:h-9 group-hover:scale-110 transition-transform text-[#080D18]" />
                </div>

                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-white">Voice Diagnostic Workspace</p>
                  <p className="text-xs text-[#94A3B8]">Click the mic to speak symptoms into your browser</p>
                </div>

                {/* Ambient Waveform Preview */}
                <div className="flex items-center justify-center gap-1.5 h-8 px-4 py-1 bg-[#080D18] rounded-xl border border-[#1E2D44] w-full">
                  {[12, 22, 16, 28, 20, 24, 14, 26, 30, 18, 14, 24, 16, 20, 12].map((h, i) => (
                    <div
                      key={i}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#3688FF] to-[#00D4FF] opacity-80"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              </div>

              {/* Sample Voice Prompt Chip */}
              <div
                onClick={() => onNavigate('voice', 'My washing machine is running, but water is not draining.')}
                className="p-3 rounded-xl bg-[#111B2B] hover:bg-[#172438] border border-[#1E2D44] hover:border-[#00D4FF]/40 cursor-pointer transition-all flex items-center justify-between group"
              >
                <div className="min-w-0 pr-2">
                  <span className="text-[11px] text-[#64748B] uppercase font-semibold block">Try sample voice prompt</span>
                  <p className="text-xs font-medium text-[#F1F5F9] truncate group-hover:text-[#00D4FF] transition-colors">
                    "My washing machine is running, but water is not draining..."
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#00D4FF] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mandatory Safety Notice */}
      <SafetyBanner />

      {/* 3. Four Balanced Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-base p-5 bg-[#111B2B] flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Repair Solutions</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_repairs ?? 0}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Verified troubleshooting guides
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Appliance Types</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#00D4FF] tracking-tight">
              6
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Washing, fridge, AC & more
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Queries Handled</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] flex items-center justify-center text-[#3688FF] flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_searches ?? 0}
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              Indexed in local SQLite store
            </p>
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B] flex flex-col justify-between min-h-[120px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Voice Languages</span>
            <div className="w-8 h-8 rounded-lg bg-[#172438] flex items-center justify-center text-[#00D4FF] flex-shrink-0">
              <Mic className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              2
            </div>
            <p className="text-xs text-[#94A3B8] mt-1">
              English (en-IN) & Tamil (ta-IN)
            </p>
          </div>
        </div>
      </div>

      {/* 4. Appliance Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#00D4FF]" />
            <span>Appliance Categories</span>
          </h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>View All Library</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3.5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onNavigate('explore', cat.name)}
              className="card-base card-interactive p-5 text-center cursor-pointer flex flex-col items-center justify-center group h-full min-h-[135px]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-2xl mb-3 group-hover:border-[#00D4FF]/40 group-hover:scale-105 transition-all shadow-sm">
                {cat.icon}
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                {cat.name}
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1 line-clamp-1">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Featured Repair Solutions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#00D4FF]" />
            <span>Featured Repair Solutions</span>
          </h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>Browse Library</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#94A3B8] col-span-2 card-base">
              Loading solutions...
            </div>
          ) : recentRepairs.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#64748B] col-span-2 card-base">
              No records found.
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
            <span>Recent Voice & Text Searches</span>
          </h2>
          <button
            onClick={() => onNavigate('history')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>Full History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {loading ? (
            <div className="p-4 text-xs text-[#94A3B8] col-span-full card-base">Loading queries...</div>
          ) : recentSearches.length === 0 ? (
            <div className="p-4 text-xs text-[#64748B] italic col-span-full card-base">
              No recent searches logged yet. Click "Start Speaking" above to begin!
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
                    <span>{s.match_count} result{s.match_count === 1 ? '' : 's'}</span>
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
