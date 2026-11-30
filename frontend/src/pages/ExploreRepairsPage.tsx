import React, { useState, useEffect } from 'react';
import { Search, RotateCcw, Wrench } from 'lucide-react';
import { RepairRecord } from '../types';
import { fetchRepairs } from '../services/api';
import { RepairCard } from '../components/RepairCard';
import { EmptyState } from '../components/EmptyState';
import { SafetyBanner } from '../components/SafetyBanner';

interface ExploreRepairsPageProps {
  initialCategory?: string;
  onViewRepair: (repair: RepairRecord) => void;
  onNavigateContribute: () => void;
}

const CATEGORIES = [
  'All',
  'Washing Machine',
  'Refrigerator',
  'Air Conditioner',
  'Microwave Oven',
  'Water Purifier',
  'Electric Fan',
];

const SOURCES = ['All', 'sample', 'technician'];

export const ExploreRepairsPage: React.FC<ExploreRepairsPageProps> = ({
  initialCategory = 'All',
  onViewRepair,
  onNavigateContribute,
}) => {
  const [repairs, setRepairs] = useState<RepairRecord[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSource, setSelectedSource] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await fetchRepairs(
        selectedCategory,
        selectedSource,
        searchQuery
      );
      setRepairs(data);
    } catch (err) {
      console.error('Failed to load repairs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedCategory, selectedSource]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadData();
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedSource('All');
    setSearchQuery('');
  };

  return (
    <div className="page-wrapper space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00D4FF]">
              Knowledge Repository
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
            <span className="text-xs text-[#94A3B8]">Structured SQLite Database</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Explore Repair Knowledge
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Search peer-reviewed technician procedures, diagnostic symptom trees, and field-tested fixes.
          </p>
        </div>

        <button
          onClick={onNavigateContribute}
          className="btn-primary text-xs sm:text-sm self-start md:self-auto"
        >
          <Wrench className="w-4 h-4" />
          <span>Contribute New Fix</span>
        </button>
      </div>

      <SafetyBanner compact />

      <div className="card-base p-4 sm:p-5 space-y-4 bg-[#111B2B]">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword (e.g. water not draining, defrost, capacitor, OE error)..."
              className="input-base pl-10 text-xs sm:text-sm"
            />
          </div>
          <button type="submit" className="btn-primary text-xs sm:text-sm px-4 flex-shrink-0">
            Search
          </button>
          {(searchQuery || selectedCategory !== 'All' || selectedSource !== 'All') && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn-secondary text-xs sm:text-sm px-3 flex-shrink-0"
              title="Reset filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </form>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase text-[#64748B]">
            <span>Appliance Category</span>
            <span>{repairs.length} records matching</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#00D4FF] text-[#080D18] border-[#00D4FF] font-bold shadow-sm'
                    : 'bg-[#172438] text-[#94A3B8] hover:text-white border-[#1E2D44] hover:bg-[#1E2F4A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-[#1E2D44] text-xs">
          <span className="text-[#64748B] font-mono text-[11px] uppercase mr-1">Source:</span>
          {SOURCES.map((src) => (
            <button
              key={src}
              onClick={() => setSelectedSource(src)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                selectedSource === src
                  ? 'bg-[#3688FF] text-white font-bold'
                  : 'bg-[#172438] text-[#94A3B8] hover:text-white'
              }`}
            >
              {src === 'All' ? 'All Sources' : src === 'sample' ? 'Sample Data Only' : 'Technician Contributed Only'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs text-[#94A3B8] animate-pulse">
          Loading repair knowledge records from SQLite...
        </div>
      ) : repairs.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No Repair Records Found"
          description="We couldn't find any records matching your current filter criteria. You can clear the search or add a new technician record."
          actionLabel="Clear Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repairs.map((repair) => (
            <RepairCard
              key={repair.id}
              repair={repair}
              onViewDetails={onViewRepair}
            />
          ))}
        </div>
      )}
    </div>
  );
};
