import React from 'react';
import { AlertTriangle, ShieldAlert, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SafetyAlertModal: React.FC = () => {
  const { isSafetyWarningOpen, setIsSafetyWarningOpen, safetyWarningContent } = useApp();

  if (!isSafetyWarningOpen || !safetyWarningContent) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-rose-200 overflow-hidden text-slate-900">
        {/* Urgent header banner */}
        <div className="bg-rose-50 border-b border-rose-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white border border-rose-200 flex items-center justify-center text-rose-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-rose-950">
              {safetyWarningContent.title || 'Safety Warning Notice'}
            </h3>
            <p className="text-xs text-rose-700 font-semibold">Household Hazard Precaution</p>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-4 bg-rose-50/50 rounded-xl border border-rose-200 text-sm text-slate-800 leading-relaxed font-medium">
            {safetyWarningContent.message}
          </div>

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
            <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <p>
              Repairo connects verified repair specialists for household fixes. For active fire or life-threatening emergencies, call official emergency services (112) immediately.
            </p>
          </div>

          <div className="pt-1">
            <button
              onClick={() => setIsSafetyWarningOpen(false)}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              I Understand & Will Maintain Safe Distance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
