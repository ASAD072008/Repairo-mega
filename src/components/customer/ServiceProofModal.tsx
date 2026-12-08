import React, { useState } from 'react';
import { X, Camera, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProofCard } from '../common/ProofCard';

export const ServiceProofModal: React.FC = () => {
  const { isProofModalOpen, setIsProofModalOpen, activeBooking } = useApp();
  const [activeTab, setActiveTab] = useState<'side_by_side' | 'before' | 'after'>('side_by_side');

  if (!isProofModalOpen || !activeBooking || !activeBooking.proof) {
    return null;
  }

  const proof = activeBooking.proof;
  const itemTitle = `${activeBooking.categoryName} (${activeBooking.skillName})`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] text-slate-900">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  Before / After Service Proof
                </h3>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Verified Record
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Job #{activeBooking.id} · Technician: {activeBooking.professional?.name || 'Assigned Technician'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsProofModalOpen(false)}
            className="w-9 h-9 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View mode segmented toggle */}
        <div className="px-6 pt-4 pb-2 shrink-0">
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit">
            <button
              onClick={() => setActiveTab('side_by_side')}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'side_by_side'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Side-by-Side
            </button>
            <button
              onClick={() => setActiveTab('before')}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'before'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Before Only
            </button>
            <button
              onClick={() => setActiveTab('after')}
              className={`min-h-[36px] px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'after'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              After Only
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {(activeTab === 'side_by_side' || activeTab === 'before') && (
            <ProofCard
              type="before"
              photoUrl={proof.beforePhotoUrl}
              timestamp={proof.beforeTimestamp}
              notes={proof.beforeNotes}
              itemTitle={itemTitle}
            />
          )}

          {(activeTab === 'side_by_side' || activeTab === 'after') && (
            <ProofCard
              type="after"
              photoUrl={proof.afterPhotoUrl}
              timestamp={proof.afterTimestamp}
              notes={proof.afterNotes}
              itemTitle={itemTitle}
            />
          )}

          <div className="flex items-center gap-2.5 p-3.5 bg-emerald-50 rounded-xl text-xs sm:text-sm text-emerald-900 border border-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              Proof records are permanently saved with Job #{activeBooking.id} for warranty coverage and support.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end shrink-0">
          <button
            onClick={() => setIsProofModalOpen(false)}
            className="min-h-[42px] px-6 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            Close Proof Record
          </button>
        </div>
      </div>
    </div>
  );
};
