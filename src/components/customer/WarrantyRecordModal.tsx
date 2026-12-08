import React from 'react';
import { X, ShieldCheck, Calendar, Wrench, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WarrantyRecordModal: React.FC = () => {
  const { isWarrantyModalOpen, setIsWarrantyModalOpen, activeBooking, preloadRepeatService } = useApp();

  if (!isWarrantyModalOpen || !activeBooking) return null;

  const warranty = activeBooking.warranty || {
    id: `WAR-${activeBooking.id.replace('REP-', '')}`,
    jobId: activeBooking.id,
    serviceName: `${activeBooking.categoryName} Repair`,
    categoryName: activeBooking.categoryName,
    professionalName: activeBooking.professional?.name || 'Assigned Technician',
    serviceDate: '07 Oct 2026',
    partsCovered: ['45μF Dual Run Capacitor', 'Compressor Terminal Connector'],
    warrantyDurationDays: 90,
    warrantyEndDate: '05 Jan 2027',
    terms: 'Covers manufacturer defect or premature failure of replaced parts. Zero visit charge on warranty re-inspection.',
    isActive: true
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-900">
        {/* Header */}
        <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">Warranty Certificate</h3>
                <span className="text-xs font-bold uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                  {warranty.isActive ? 'Active' : 'Expired'}
                </span>
              </div>
              <p className="text-xs text-emerald-800 font-medium">Repairo Protection Guarantee</p>
            </div>
          </div>
          <button
            onClick={() => setIsWarrantyModalOpen(false)}
            className="w-9 h-9 rounded-xl text-emerald-900 hover:bg-emerald-100 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Details */}
        <div className="p-6 space-y-4 text-sm text-slate-700">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Service:</span>
              <span className="font-bold text-slate-900 text-right">{warranty.serviceName}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Service Date:</span>
              <span className="font-semibold text-slate-800">{warranty.serviceDate}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Technician:</span>
              <span className="font-semibold text-slate-800">{warranty.professionalName}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Job ID:</span>
              <span className="font-mono text-emerald-700 font-bold">{warranty.jobId}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-emerald-600" />
              Covered Components & Labor
            </p>
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              {warranty.partsCovered.map((part, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{part}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-xs text-emerald-800">Valid Until</p>
                <p className="text-sm font-extrabold text-slate-900">{warranty.warrantyEndDate}</p>
              </div>
            </div>
            <span className="text-xs font-bold text-white bg-emerald-600 px-3 py-1.5 rounded-lg shrink-0">
              {warranty.warrantyDurationDays} Days
            </span>
          </div>

          <div className="text-xs text-slate-600 p-3 bg-slate-50 rounded-xl border border-slate-200 leading-relaxed">
            <span className="font-bold text-slate-800">Policy Terms: </span>
            {warranty.terms}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <button
            onClick={() => {
              setIsWarrantyModalOpen(false);
              preloadRepeatService(activeBooking);
            }}
            className="text-sm font-bold text-emerald-700 hover:underline cursor-pointer"
          >
            Claim Free Inspection
          </button>
          <button
            onClick={() => setIsWarrantyModalOpen(false)}
            className="min-h-[42px] px-6 py-2 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
