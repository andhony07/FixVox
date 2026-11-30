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
    <div className="page-wrapper space-y-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111B2B] via-[#0F172A] to-[#0A101D] border border-[#1E2D44] p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-[#00D4FF]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 -mb-16 w-60 h-60 rounded-full bg-[#3688FF]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
            Voice-Powered Local Repair Knowledge Network
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Every Fix Has a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] to-[#3688FF]">Voice.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Speak natural Tamil or English appliance problems into your phone or PC. FixVox deterministically extracts symptoms, isolates root causes, and speaks step-by-step repair solutions aloud.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('voice')}
              className="btn-primary text-sm sm:text-base py-3.5 px-6 shadow-lg shadow-[#00D4FF]/20"
            >
              <Mic className="w-5 h-5 animate-pulse text-[#060D19]" />
              <span>Start Speaking</span>
            </button>

            <button
              onClick={() => onNavigate('explore')}
              className="btn-secondary text-sm sm:text-base py-3.5 px-6"
            >
              <Wrench className="w-4 h-4 text-[#00D4FF]" />
              <span>Explore Repairs</span>
            </button>

            <button
              onClick={() => onNavigate('contribute')}
              className="btn-ghost text-xs sm:text-sm text-[#94A3B8] hover:text-white"
            >
              <PlusCircle className="w-4 h-4 text-[#3688FF]" />
              <span>Contribute Fix</span>
            </button>
          </div>
        </div>
      </div>

      <SafetyBanner />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-base p-5 bg-[#111B2B]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Total Knowledge Records</span>
            <Database className="w-4 h-4 text-[#00D4FF]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {loading ? '...' : stats?.total_repairs ?? 0}
          </div>
          <div className="text-[11px] text-[#64748B] mt-1 font-mono">
            {stats?.sample_count ?? 0} sample + {stats?.technician_count ?? 0} user
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Technician Submissions</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
            {loading ? '...' : stats?.technician_count ?? 0}
          </div>
          <div className="text-[11px] text-[#64748B] mt-1 font-mono">
            Peer verified field fixes
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Voice & Text Searches</span>
            <TrendingUp className="w-4 h-4 text-[#3688FF]" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            {loading ? '...' : stats?.total_searches ?? 0}
          </div>
          <div className="text-[11px] text-[#64748B] mt-1 font-mono">
            Stored in local SQLite history
          </div>
        </div>

        <div className="card-base p-5 bg-[#111B2B]">
          <div className="flex items-center justify-between text-[#94A3B8] text-xs font-semibold mb-2">
            <span>Supported Languages</span>
            <span className="text-xs font-mono font-bold text-[#00D4FF]">en / ta</span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">
            2
          </div>
          <div className="text-[11px] text-[#64748B] mt-1 font-mono">
            English & Tamil Speech API
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => onNavigate('explore', cat.name)}
              className="card-base card-interactive p-4 text-center cursor-pointer flex flex-col items-center justify-center group"
            >
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#00D4FF] transition-colors mb-1">
                {cat.name}
              </h3>
              <p className="text-[10px] text-[#64748B] line-clamp-1">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#3688FF]" />
              <span>Recent Searches</span>
            </h3>
            <button
              onClick={() => onNavigate('history')}
              className="text-xs text-[#00D4FF] hover:underline"
            >
              All History
            </button>
          </div>

          <div className="card-base p-4 space-y-2 bg-[#111B2B]">
            {loading ? (
              <p className="text-xs text-[#94A3B8] p-2">Loading queries...</p>
            ) : recentSearches.length === 0 ? (
              <p className="text-xs text-[#64748B] p-2 italic">
                No recent searches. Try clicking "Start Speaking" above!
              </p>
            ) : (
              recentSearches.map((s) => (
                <div
                  key={s.id}
                  onClick={() => onNavigate('voice', s.query)}
                  className="p-2.5 rounded-lg bg-[#172438] hover:bg-[#1E2F4A] border border-[#1E2D44] hover:border-[#00D4FF]/40 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="space-y-0.5 max-w-[80%]">
                    <p className="text-xs font-medium text-white truncate group-hover:text-[#00D4FF]">
                      "{s.query}"
                    </p>
                    <div className="text-[10px] text-[#64748B] flex items-center gap-1.5">
                      <span className="font-mono text-[#00D4FF]">{s.language}</span>
                      <span>•</span>
                      <span>{s.match_count} match(es)</span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#00D4FF] transition-colors" />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#00D4FF]" />
              <span>Featured Repair Solutions</span>
            </h3>
            <button
              onClick={() => onNavigate('explore')}
              className="text-xs text-[#00D4FF] hover:underline"
            >
              Browse Library
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {loading ? (
              <p className="text-xs text-[#94A3B8] p-4">Loading solutions...</p>
            ) : recentRepairs.length === 0 ? (
              <p className="text-xs text-[#64748B] p-4">No records found.</p>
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
      </div>
    </div>
  );
};
