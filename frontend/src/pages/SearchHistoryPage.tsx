import React, { useEffect, useState } from 'react';
import { Clock, ArrowRight, RotateCcw, Info } from 'lucide-react';
import { SearchHistoryItem } from '../types';
import { fetchSearchHistory } from '../services/api';
import { EmptyState } from '../components/EmptyState';

interface SearchHistoryPageProps {
  onRepeatSearch: (query: string) => void;
}

export const SearchHistoryPage: React.FC<SearchHistoryPageProps> = ({
  onRepeatSearch,
}) => {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await fetchSearchHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load search history:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  return (
    <div className="page-wrapper space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#3688FF]">
              Persistent Query Audit Log
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#3688FF]" />
            <span className="text-xs text-[#94A3B8]">SQLite `search_history` Table</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Search History
          </h1>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
            Every spoken voice query and text search is indexed with timestamp, detected category, and match count.
          </p>
        </div>

        <button
          onClick={loadHistory}
          className="btn-secondary text-xs sm:text-sm self-start md:self-auto"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Refresh History</span>
        </button>
      </div>

      <div className="bg-[#111B2B] border border-[#1E2D44] rounded-xl p-4 text-xs text-[#94A3B8] flex items-start gap-3">
        <Info className="w-4 h-4 text-[#00D4FF] flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-white">Prototype Scope Notice:</strong> FixVox Round 2 is an open, unauthenticated local repair knowledge tool. All history records are stored in the local SQLite database without multi-user authentication isolation.
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-xs text-[#94A3B8] animate-pulse">
          Loading search queries from SQLite...
        </div>
      ) : history.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No Queries Logged Yet"
          description="Speak or type a repair problem in the Voice Assistant to populate your search history log."
        />
      ) : (
        <div className="card-base bg-[#111B2B] border-[#1E2D44] overflow-hidden">
          <div className="p-4 border-b border-[#1E2D44] flex items-center justify-between text-xs text-[#94A3B8]">
            <span className="font-mono uppercase font-semibold">
              Logged Queries ({history.length})
            </span>
            <span>Click any query to repeat search</span>
          </div>

          <div className="divide-y divide-[#1E2D44]">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onRepeatSearch(item.query)}
                className="p-4 sm:p-5 hover:bg-[#172438] cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 group min-w-0"
              >
                <div className="space-y-1.5 max-w-xl min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold bg-[#172438] group-hover:bg-[#1E2F4A] text-[#00D4FF] px-2 py-0.5 rounded border border-[#00D4FF]/30">
                      {item.language}
                    </span>
                    {item.detected_category && (
                      <span className="text-xs text-[#CBD5E1] bg-[#0B1322] px-2 py-0.5 rounded border border-[#1E2D44]">
                        {item.detected_category}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-[#64748B]">
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#00D4FF] transition-colors break-words">
                    "{item.query}"
                  </h3>

                  {item.detected_symptoms && (
                    <div className="text-xs text-[#94A3B8] break-words">
                      <span className="text-[#64748B]">Symptoms: </span>
                      {item.detected_symptoms}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white font-mono">
                      {item.match_count}
                    </div>
                    <div className="text-[10px] text-[#64748B] uppercase font-mono">
                      Matches
                    </div>
                  </div>

                  <button
                    type="button"
                    className="p-2 rounded-lg bg-[#172438] text-[#94A3B8] group-hover:text-[#00D4FF] group-hover:bg-[#00D4FF]/10 transition-colors"
                    title="Repeat this query"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
