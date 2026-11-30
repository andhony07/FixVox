import React, { useEffect, useState } from 'react';
import {
  Mic,
  Wrench,
  PlusCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  Database,
  Flame,
  Award,
  Sparkles,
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
  { name: 'Washing Machine', desc: 'Drain, spin, motor, leveling', icon: '🧺' },
  { name: 'Refrigerator', desc: 'Cooling, defrost, compressor', icon: '❄️' },
  { name: 'Air Conditioner', desc: 'Airflow, filters, leaks', icon: '💨' },
  { name: 'Microwave Oven', desc: 'High voltage, heating, mica', icon: '⚡' },
  { name: 'Water Purifier', desc: 'RO membrane, valves, pumps', icon: '💧' },
  { name: 'Electric Fan', desc: 'Capacitors, wobble, bearings', icon: '🌀' },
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
    <div className="page-wrapper space-y-7 sm:space-y-8 animate-fade-in">
      {/* Hero Section with breathing room */}
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#111B2B] via-[#0F172A] to-[#080D18] border border-[#1E2D44] p-6 sm:p-8 lg:p-10 shadow-xl">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#00D4FF]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-60 h-60 rounded-full bg-[#3688FF]/8 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-mono font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
            Voice-Powered Local Repair Knowledge Network
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Every Fix Has a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#3688FF]">Voice.</span>
          </h1>

          <p className="text-xs sm:text-sm lg:text-base text-[#94A3B8] leading-relaxed max-w-xl">
            Speak natural Tamil or English appliance problems into your phone or PC. FixVox deterministically extracts symptoms, isolates root causes, and speaks step-by-step repair solutions aloud.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('voice')}
              className="btn-primary text-xs sm:text-sm py-3 px-5 shadow-lg shadow-[#00D4FF]/20"
            >
              <Mic className="w-4 h-4 animate-pulse text-[#060D19]" />
              <span>Start Speaking</span>
            </button>

            <button
              onClick={() => onNavigate('explore')}
              className="btn-secondary text-xs sm:text-sm py-3 px-5"
            >
              <Wrench className="w-4 h-4 text-[#00D4FF]" />
              <span>Explore Repairs</span>
            </button>

            <button
              onClick={() => onNavigate('contribute')}
              className="btn-ghost text-xs sm:text-sm text-[#94A3B8] hover:text-white py-3 px-4 border border-[#1E2D44] hover:border-[#00D4FF]/30 rounded-lg"
            >
              <PlusCircle className="w-4 h-4 text-[#3688FF]" />
              <span>Contribute Fix</span>
            </button>
          </div>
        </div>
      </div>

      {/* Safety Protocol Banner */}
      <SafetyBanner />

      {/* Statistics Cards - Consistent Height & Spacing */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="card-base p-4 sm:p-5 bg-[#111B2B] flex flex-col justify-between min-h-[115px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span className="truncate">Total Records</span>
            <div className="w-7 h-7 rounded-lg bg-[#172438] flex items-center justify-center flex-shrink-0">
              <Database className="w-3.5 h-3.5 text-[#00D4FF]" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_repairs ?? 0}
            </div>
            <div className="text-[11px] text-[#64748B] mt-1 font-mono truncate">
              {stats?.sample_count ?? 0} baseline + {stats?.technician_count ?? 0} verified
            </div>
          </div>
        </div>

        <div className="card-base p-4 sm:p-5 bg-[#111B2B] flex flex-col justify-between min-h-[115px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span className="truncate">Technician Fixes</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight">
              {loading ? '...' : stats?.technician_count ?? 0}
            </div>
            <div className="text-[11px] text-[#64748B] mt-1 font-mono truncate">
              Peer verified field solutions
            </div>
          </div>
        </div>

        <div className="card-base p-4 sm:p-5 bg-[#111B2B] flex flex-col justify-between min-h-[115px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span className="truncate">Logged Searches</span>
            <div className="w-7 h-7 rounded-lg bg-[#172438] flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-3.5 h-3.5 text-[#3688FF]" />
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {loading ? '...' : stats?.total_searches ?? 0}
            </div>
            <div className="text-[11px] text-[#64748B] mt-1 font-mono truncate">
              Stored in SQLite history table
            </div>
          </div>
        </div>

        <div className="card-base p-4 sm:p-5 bg-[#111B2B] flex flex-col justify-between min-h-[115px]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span className="truncate">Dual Voice Engine</span>
            <span className="text-[10px] font-mono font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-1.5 py-0.5 rounded border border-[#00D4FF]/30">
              en / ta
            </span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              2
            </div>
            <div className="text-[11px] text-[#64748B] mt-1 font-mono truncate">
              English (en-IN) & Tamil (ta-IN)
            </div>
          </div>
        </div>
      </div>

      {/* Appliance Category Shortcuts */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#00D4FF]" />
            <span>Appliance Category Shortcuts</span>
          </h2>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs font-semibold text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-3.5">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onNavigate('explore', cat.name)}
              className="card-base card-interactive p-3.5 sm:p-4 text-center cursor-pointer flex flex-col items-center justify-center group h-full min-h-[120px]"
            >
              <div className="w-11 h-11 rounded-xl bg-[#172438] border border-[#1E2D44] flex items-center justify-center text-xl sm:text-2xl mb-2 group-hover:border-[#00D4FF]/40 group-hover:scale-105 transition-all shadow-sm">
                {cat.icon}
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors leading-snug">
                {cat.name}
              </h3>
              <p className="text-[10px] text-[#64748B] mt-0.5 line-clamp-1">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Repair Solutions Section */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#00D4FF]" />
            <span>Featured Repair Solutions</span>
          </h3>
          <button
            onClick={() => onNavigate('explore')}
            className="text-xs text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>Browse Library</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="p-8 text-center text-xs text-[#94A3B8] col-span-2 card-base">Loading solutions...</div>
          ) : recentRepairs.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B] col-span-2 card-base">No records found.</div>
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

      {/* Recent Searches Section */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#3688FF]" />
            <span>Recent Voice & Text Searches</span>
          </h3>
          <button
            onClick={() => onNavigate('history')}
            className="text-xs text-[#00D4FF] hover:underline flex items-center gap-1"
          >
            <span>All History</span>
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
                className="p-3 rounded-xl bg-[#111B2B] hover:bg-[#172438] border border-[#1E2D44] hover:border-[#00D4FF]/40 cursor-pointer transition-all flex items-center justify-between group min-w-0"
              >
                <div className="space-y-1 min-w-0 flex-1 pr-2">
                  <p className="text-xs font-semibold text-white truncate group-hover:text-[#00D4FF]">
                    "{s.query}"
                  </p>
                  <div className="text-[10px] text-[#64748B] flex items-center gap-2">
                    <span className="font-mono text-[#00D4FF] font-semibold">{s.language}</span>
                    <span>•</span>
                    <span>{s.match_count} match(es)</span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#00D4FF] transition-colors flex-shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
