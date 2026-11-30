import React from 'react';
import { AlertTriangle, Zap, ShieldCheck } from 'lucide-react';

interface SafetyBannerProps {
  compact?: boolean;
}

export const SafetyBanner: React.FC<SafetyBannerProps> = ({ compact = false }) => {
  if (compact) {
    return (
      <div className="bg-[#191309] border border-[#8A4B08]/60 rounded-xl p-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#FDE68A]">
        <Zap className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
        <div className="min-w-0 leading-relaxed">
          <span className="font-bold text-white">Electrical Hazard Warning:</span> Always disconnect 230V mains power before servicing. Microwave capacitors hold fatal voltage even when unplugged.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#140E07] border border-[#8A4B08]/60 rounded-xl sm:rounded-2xl p-5 sm:p-6 text-[#FDE68A] shadow-md overflow-hidden">
      <div className="flex items-start gap-3.5 sm:gap-4">
        <div className="p-2.5 bg-[#8A4B08]/40 border border-[#F59E0B]/40 rounded-xl text-[#F59E0B] flex-shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-bold text-sm sm:text-base text-white tracking-wide">
              Mandatory Technician & Household Safety Protocol
            </h4>
            <span className="text-xs font-semibold bg-[#F59E0B]/15 text-[#F59E0B] px-2.5 py-0.5 rounded border border-[#F59E0B]/30 flex-shrink-0">
              Protocol First
            </span>
          </div>
          <p className="text-sm text-[#E2D9C8] leading-relaxed">
            Never open or service any appliance while it is connected to a live electrical supply. Always pull the 230V mains plug and confirm zero current.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
            <div className="flex items-center gap-2.5 bg-[#0B0906] px-3 py-2 rounded-lg border border-[#8A4B08]/40 min-w-0">
              <Zap className="w-4 h-4 text-[#F59E0B] flex-shrink-0" />
              <span className="text-xs font-medium text-amber-200/90 leading-tight">Microwave capacitors hold lethal charge</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#0B0906] px-3 py-2 rounded-lg border border-[#8A4B08]/40 min-w-0">
              <ShieldCheck className="w-4 h-4 text-[#00D4FF] flex-shrink-0" />
              <span className="text-xs font-medium text-cyan-200/90 leading-tight">Refrigerants require HVAC gear</span>
            </div>
            <div className="flex items-center gap-2.5 bg-[#0B0906] px-3 py-2 rounded-lg border border-[#8A4B08]/40 min-w-0">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span className="text-xs font-medium text-amber-200/90 leading-tight">Community guides are advisory</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
