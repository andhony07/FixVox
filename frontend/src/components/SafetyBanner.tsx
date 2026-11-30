import React from 'react';
import { AlertTriangle, Zap, ShieldCheck } from 'lucide-react';

interface SafetyBannerProps {
  compact?: boolean;
}

export const SafetyBanner: React.FC<SafetyBannerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-[#191309] border border-[#8A4B08]/60 rounded-xl p-3 flex items-start gap-2.5 text-xs text-[#FDE68A]">
        <Zap className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
        <div className="min-w-0 leading-relaxed">
          <span className="font-bold text-white">Electrical Hazard Warning:</span> Always disconnect 230V mains power before servicing. Microwave capacitors hold fatal voltage even when unplugged.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#140E07] border border-[#8A4B08]/60 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-[#FDE68A] shadow-md overflow-hidden">
      <div className="flex items-start gap-3 sm:gap-3.5">
        <div className="p-2 bg-[#8A4B08]/40 border border-[#F59E0B]/40 rounded-xl text-[#F59E0B] flex-shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-xs sm:text-sm text-white tracking-wide">
              Mandatory Technician & Household Safety Warning
            </h4>
            <span className="text-[9px] uppercase font-mono font-bold bg-[#F59E0B]/20 text-[#F59E0B] px-1.5 py-0.5 rounded border border-[#F59E0B]/40 flex-shrink-0">
              Protocol First
            </span>
          </div>
          <p className="text-xs text-[#E2D9C8] leading-relaxed">
            Never open or inspect any appliance while it is connected to a live electrical supply. Always pull the 230V mains plug and confirm zero current.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-xs text-[#CBD5E1]">
            <div className="flex items-center gap-2 bg-[#0B0906] px-2.5 py-1.5 rounded-lg border border-[#8A4B08]/30 min-w-0">
              <Zap className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0" />
              <span className="text-[11px] truncate">Microwave capacitors hold lethal voltage</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0B0906] px-2.5 py-1.5 rounded-lg border border-[#8A4B08]/30 min-w-0">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00D4FF] flex-shrink-0" />
              <span className="text-[11px] truncate">Refrigerants require HVAC gear</span>
            </div>
            <div className="flex items-center gap-2 bg-[#0B0906] px-2.5 py-1.5 rounded-lg border border-[#8A4B08]/30 min-w-0">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span className="text-[11px] truncate">Community guides are informational</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
