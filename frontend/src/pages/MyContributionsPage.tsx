import React, { useEffect, useState } from 'react';
import { Award, PlusCircle } from 'lucide-react';
import { RepairRecord } from '../types';
import { fetchContributions } from '../services/api';
import { RepairCard } from '../components/RepairCard';
import { EmptyState } from '../components/EmptyState';

interface MyContributionsPageProps {
  onViewRepair: (repair: RepairRecord) => void;
  onNavigateContribute: () => void;
}

export const MyContributionsPage: React.FC<MyContributionsPageProps> = ({
  onViewRepair,
  onNavigateContribute,
}) => {
  const [contributions, setContributions] = useState<RepairRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadContributions() {
      try {
        setLoading(true);
        const data = await fetchContributions();
        setContributions(data);
      } catch (err) {
        console.error('Failed to load contributions:', err);
      } finally {
        setLoading(false);
      }
    }
    loadContributions();
  }, []);

  return (
    <div className="page-wrapper space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              Community Knowledge Portfolio
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-[#94A3B8]">Technician Authored Only</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            My Contributions
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Browse all technician-authored repairs saved to the local SQLite database. These records are isolated from demo data.
          </p>
        </div>

        <button
          onClick={onNavigateContribute}
          className="btn-primary text-xs sm:text-sm self-start md:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Contribution</span>
        </button>
      </div>

      <div className="bg-[#111B2B] border border-[#1E2D44] rounded-xl p-4 flex items-center justify-between text-xs text-[#94A3B8]">
        <div className="flex items-center gap-2">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>
            Displaying <strong className="text-white">{contributions.length}</strong> confirmed technician records.
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#64748B]">
          source = 'technician'
        </span>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs text-[#94A3B8] animate-pulse">
          Loading technician contributions...
        </div>
      ) : contributions.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No Technician Contributions Yet"
          description="You haven't contributed any custom repair guides yet. All 14 baseline records are currently labeled as sample demonstration data."
          actionLabel="Add First Technician Fix"
          onAction={onNavigateContribute}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contributions.map((repair) => (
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
