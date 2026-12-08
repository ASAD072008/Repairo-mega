import React from 'react';
import { AlertCircle, Check, X, ShieldAlert, Wrench } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';

export const ExtraWorkApprovalModal: React.FC = () => {
  const { isApprovalModalOpen, setIsApprovalModalOpen, activeBooking } = useApp();

  if (!isApprovalModalOpen || !activeBooking || !activeBooking.extraWork) {
    return null;
  }

  const extraWork = activeBooking.extraWork;
  const originalEstimate = extraWork.originalEstimate || 99;
  const additionalCost = extraWork.additionalCost || 450;
  const newTotal = originalEstimate + additionalCost;

  const handleApprove = () => {
    repairoService.respondToExtraWork(activeBooking.id, 'approved');
    setIsApprovalModalOpen(false);
  };

  const handleReject = () => {
    repairoService.respondToExtraWork(activeBooking.id, 'rejected');
    setIsApprovalModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900">
        {/* Header */}
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-amber-950">
                Customer Approval Required
              </h3>
              <p className="text-xs text-amber-800 font-medium">
                No extra charges can be added without your approval
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsApprovalModalOpen(false)}
            className="w-9 h-9 rounded-xl text-amber-800 hover:bg-amber-100 flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Pro info & reason */}
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <Wrench className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-bold text-slate-900">
                Technician: {activeBooking.professional?.name || 'Assigned Technician'}
              </p>
              <p className="text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">Diagnosis: </span>
                {extraWork.reason}
              </p>
              {extraWork.partsNeeded && (
                <p className="text-slate-700">
                  <span className="font-semibold text-slate-900">Part Required: </span>
                  <span className="font-bold text-emerald-700">{extraWork.partsNeeded}</span>
                </p>
              )}
            </div>
          </div>

          {/* Transparent Price Breakdown */}
          <div className="rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            <div className="p-4 bg-white flex items-center justify-between text-sm">
              <span className="text-slate-600">Original Visit / Inspection</span>
              <span className="font-bold text-slate-900 tabular-nums">₹{originalEstimate}</span>
            </div>

            <div className="p-4 bg-amber-50/70 flex items-center justify-between text-sm">
              <div>
                <span className="font-bold text-amber-950 block">Additional Parts & Labor</span>
                <span className="text-xs text-amber-800">Requires your consent</span>
              </div>
              <span className="font-extrabold text-amber-800 tabular-nums">+₹{additionalCost}</span>
            </div>

            <div className="p-4 bg-slate-50 flex items-center justify-between text-base">
              <span className="font-extrabold text-slate-900">Revised Total Amount</span>
              <span className="font-extrabold text-emerald-700 tabular-nums text-lg">₹{newTotal}</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl text-xs sm:text-sm text-slate-600 border border-slate-200 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              If you reject, the technician will complete only the standard inspection without replacing parts.
            </span>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={handleReject}
              className="min-h-[46px] flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 text-slate-600" />
              <span>Reject</span>
            </button>

            <button
              onClick={handleApprove}
              className="min-h-[46px] flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Approve Work</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
