import React from 'react';
import { X, CheckCircle2, Printer } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DigitalJobCardModal: React.FC = () => {
  const { isJobCardModalOpen, setIsJobCardModalOpen, activeBooking, user } = useApp();

  if (!isJobCardModalOpen || !activeBooking) return null;

  const jobCard = activeBooking.jobCard || {
    jobId: activeBooking.id,
    bookingId: activeBooking.id,
    problemSummary: activeBooking.problemDescription || 'Requested Service',
    categoryName: activeBooking.categoryName || 'Home Service & Repair',
    requiredSkillName: activeBooking.skillName || 'Repair Service',
    professionalName: activeBooking.professional?.name || 'Assigned Technician',
    professionalId: activeBooking.professionalId || 'unassigned',
    customerName: activeBooking.customerName || user?.displayName || 'Customer',
    customerAddress: activeBooking.customerAddress || user?.address || 'Doorstep Address, Rendal City',
    bookingTime: '08:30 AM',
    arrivalTime: '09:05 AM',
    completionTime: '09:45 AM',
    inspectionCharge: activeBooking.visitCharge || 99,
    repairCharge: 200,
    partsUsed: ['Standard Replacement Parts'],
    partsCost: 250,
    approvedExtraCharge: 450,
    totalAmount: activeBooking.estimatedCost || 549,
    status: activeBooking.status
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] text-slate-900">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-xs">
              DJC
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">Digital Job Card</h3>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  #{jobCard.jobId}
                </span>
              </div>
              <p className="text-xs text-slate-600">Official Service Documentation Record</p>
            </div>
          </div>
          <button
            onClick={() => setIsJobCardModalOpen(false)}
            className="w-9 h-9 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700">
          {/* Metadata Block */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <div>
              <p className="text-slate-500 text-xs font-medium">Customer</p>
              <p className="font-bold text-slate-900 mt-0.5">{jobCard.customerName}</p>
              <p className="text-slate-600 text-xs truncate">{jobCard.customerAddress}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium">Assigned Professional</p>
              <p className="font-bold text-slate-900 mt-0.5">{jobCard.professionalName}</p>
              <p className="text-slate-600 text-xs">Skill: {jobCard.requiredSkillName}</p>
            </div>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-3 gap-2 border-y border-slate-200 py-3.5 text-center">
            <div>
              <p className="text-slate-500 text-xs">Booking Time</p>
              <p className="font-bold text-slate-900 tabular-nums mt-0.5">{jobCard.bookingTime}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs">Arrival Time</p>
              <p className="font-bold text-slate-900 tabular-nums mt-0.5">{jobCard.arrivalTime}</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs">Job Status</p>
              <p className="font-bold text-emerald-700 capitalize mt-0.5">{jobCard.status.replace('_', ' ')}</p>
            </div>
          </div>

          {/* Problem & Diagnosis */}
          <div className="space-y-1.5">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Reported Problem & Observation</p>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <p className="font-bold text-slate-900">{jobCard.problemSummary}</p>
              <p className="text-slate-600 text-xs mt-1">Category: {jobCard.categoryName} · Skill: {jobCard.requiredSkillName}</p>
            </div>
          </div>

          {/* Parts Used */}
          <div className="space-y-1.5">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Replaced Components / Parts</p>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                {jobCard.partsUsed.map((p, idx) => (
                  <span key={idx} className="font-semibold text-slate-800 block">
                    • {p}
                  </span>
                ))}
              </div>
              <span className="font-bold text-emerald-700 tabular-nums shrink-0">₹{jobCard.partsCost}</span>
            </div>
          </div>

          {/* Charge Breakdown */}
          <div className="space-y-2 border-t border-slate-200 pt-3.5">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Financial Breakdown</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Inspection & Diagnostics</span>
                <span className="tabular-nums font-semibold text-slate-900">₹{jobCard.inspectionCharge}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Labor & Repair Execution</span>
                <span className="tabular-nums font-semibold text-slate-900">₹{jobCard.repairCharge}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">Parts & Consumables</span>
                <span className="tabular-nums font-semibold text-slate-900">₹{jobCard.partsCost}</span>
              </div>
              <div className="flex justify-between py-3 text-base font-extrabold text-slate-900 bg-slate-50 px-3.5 rounded-xl border border-slate-200">
                <span>Total Amount</span>
                <span className="tabular-nums text-emerald-700">₹{jobCard.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Technician Stamp */}
          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold text-emerald-900 text-sm">Digitally Signed & Certified</p>
              <p className="text-xs text-emerald-800">Verified by technician {jobCard.professionalName}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <button
            onClick={() => window.print()}
            className="min-h-[42px] px-4 py-2 text-sm font-bold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-emerald-600" />
            <span>Print / Save</span>
          </button>
          <button
            onClick={() => setIsJobCardModalOpen(false)}
            className="min-h-[42px] px-6 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
