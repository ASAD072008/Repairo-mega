import React, { useState } from 'react';
import {
  Check,
  MapPin,
  Phone,
  Navigation,
  Clock,
  Camera,
  DollarSign,
  ShieldAlert,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { StatusBadge } from '../common/StatusBadge';
import { JobStatus } from '../../types';
import { ProofCard } from '../common/ProofCard';

export const ProfessionalActiveJob: React.FC = () => {
  const {
    activeBooking,
    setIsProofModalOpen
  } = useApp();

  const [isExtraWorkModalOpen, setIsExtraWorkModalOpen] = useState(false);
  const [extraCost, setExtraCost] = useState('450');
  const [extraReason, setExtraReason] = useState('Outdoor compressor capacitor (45μF) is weak. Replacement required to restore cooling.');
  const [partName, setPartName] = useState('Heavy-Duty 45μF Dual Run Capacitor');

  const [beforeNotes, setBeforeNotes] = useState('Unit inspected. Faulty component confirmed during diagnostics.');
  const [afterNotes, setAfterNotes] = useState('Installed replacement part and tested normal operation at customer doorstep.');

  if (!activeBooking) {
    return (
      <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 max-w-xl mx-auto text-slate-900">
        <Clock className="w-10 h-10 text-slate-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-900">No Active Service Assigned</h3>
        <p className="text-sm text-slate-600 mt-1">
          Switch to Dashboard to view incoming matched job requests.
        </p>
      </div>
    );
  }

  const handleUpdateStatus = (status: JobStatus) => {
    repairoService.updateBookingStatus(activeBooking.id, status);
  };

  const handleSendExtraWorkRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const cost = parseInt(extraCost, 10) || 350;
    repairoService.requestExtraWork(activeBooking.id, cost, extraReason, partName);
    setIsExtraWorkModalOpen(false);
  };

  const handleCompleteJob = () => {
    repairoService.uploadProof(activeBooking.id, {
      beforePhotoUrl: '',
      beforeTimestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      beforeNotes,
      afterPhotoUrl: '',
      afterTimestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      afterNotes
    });

    repairoService.completeService(activeBooking.id);
  };

  const statusWorkflow: { id: JobStatus; label: string; desc: string }[] = [
    { id: 'accepted', label: '1. Accepted', desc: 'Job confirmed' },
    { id: 'on_the_way', label: '2. On The Way', desc: 'Driving to site' },
    { id: 'arrived', label: '3. Arrived', desc: 'At doorstep' },
    { id: 'in_progress', label: '4. Started', desc: 'Repair in progress' },
    { id: 'completed', label: '5. Completed', desc: 'Bill generated' }
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-8 text-slate-900">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              #{activeBooking.id}
            </span>
            <h1 className="text-lg font-extrabold text-slate-900">
              {activeBooking.categoryName} ({activeBooking.skillName})
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Customer: {activeBooking.customerName} · {activeBooking.customerAddress}
          </p>
        </div>
        <div>
          <StatusBadge status={activeBooking.status} />
        </div>
      </div>

      {/* STATUS WORKFLOW STEPPER BAR */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Tap to Update Job Progress
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {statusWorkflow.map((step) => {
            const isActive = activeBooking.status === step.id;
            return (
              <button
                key={step.id}
                onClick={() => handleUpdateStatus(step.id)}
                className={`min-h-[64px] p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-400 hover:bg-white'
                }`}
              >
                <p className="text-xs sm:text-sm font-bold">{step.label}</p>
                <p className={`text-[11px] mt-0.5 ${isActive ? 'text-emerald-50' : 'text-slate-500'}`}>
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* EXTRA WORK APPROVAL REQUEST STATUS */}
      {activeBooking.extraWork && (
        <div className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <h3 className="text-base font-bold text-slate-900">
                Extra Work Approval Status
              </h3>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                activeBooking.extraWork.status === 'approved'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : activeBooking.extraWork.status === 'rejected'
                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {activeBooking.extraWork.status.toUpperCase()}
            </span>
          </div>

          <p className="text-sm text-slate-700">
            <strong className="text-slate-900">Requested:</strong> ₹{activeBooking.extraWork.additionalCost} for {activeBooking.extraWork.reason}
          </p>

          {activeBooking.extraWork.status === 'pending' && (
            <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-xl font-medium">
              Waiting for {activeBooking.customerName || 'the customer'} to approve or reject in their app.
            </p>
          )}

          {activeBooking.extraWork.status === 'approved' && (
            <p className="text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 p-3 rounded-xl font-semibold">
              ✓ Approved by customer! You may proceed to install the replacement part.
            </p>
          )}
        </div>
      )}

      {/* CUSTOMER INFORMATION & ACTIONS PANEL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Customer Information
          </h3>

          <div className="space-y-2 text-sm text-slate-700">
            <p className="font-extrabold text-slate-900 text-base">{activeBooking.customerName}</p>
            <p className="text-slate-600 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{activeBooking.customerAddress}</span>
            </p>
            <p className="text-slate-700 flex items-center gap-2 font-mono text-xs sm:text-sm">
              <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{activeBooking.customerPhone}</span>
            </p>
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <a
              href={`tel:${activeBooking.customerPhone}`}
              className="flex-1 min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-800 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              <span>Call Customer</span>
            </a>
            <button
              onClick={() => handleUpdateStatus('on_the_way')}
              className="flex-1 min-h-[44px] px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Start Route</span>
            </button>
          </div>
        </div>

        {/* ACTIONS PANEL */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Technician Actions
          </h3>

          <div className="space-y-2.5">
            <button
              onClick={() => setIsExtraWorkModalOpen(true)}
              className="w-full min-h-[46px] px-4 py-2.5 bg-amber-50 border border-amber-300 text-amber-950 rounded-xl text-sm font-bold hover:bg-amber-100 flex items-center justify-between transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-amber-700" />
                Request Extra Work
              </span>
              <span className="text-xs font-bold text-amber-800">+ Parts/Labor</span>
            </button>

            <button
              onClick={() => setIsProofModalOpen(true)}
              className="w-full min-h-[46px] px-4 py-2.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl text-sm font-semibold hover:bg-slate-100 flex items-center justify-between transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-emerald-600" />
                View Photo Proof
              </span>
              <span className="text-xs text-emerald-700 font-bold">2 Records</span>
            </button>

            <button
              onClick={handleCompleteJob}
              className="w-full min-h-[48px] px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Check className="w-4 h-4 stroke-[2.5]" />
              <span>Complete Service & Generate Bill</span>
            </button>
          </div>
        </div>
      </div>

      {/* BEFORE / AFTER PHOTO RECORD SECTION */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Service Proof Record</h3>
            <p className="text-sm text-slate-600">Document findings clearly to ensure transparent billing</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
            Audit Ready
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <ProofCard
              type="before"
              timestamp="Inspection Recorded"
              notes={beforeNotes}
              itemTitle={`${activeBooking.categoryName} - Initial Inspection`}
            />
            <input
              type="text"
              value={beforeNotes}
              onChange={(e) => setBeforeNotes(e.target.value)}
              className="w-full min-h-[42px] px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              placeholder="Update inspection notes..."
            />
          </div>

          <div className="space-y-2.5">
            <ProofCard
              type="after"
              timestamp="Post-Repair Test"
              notes={afterNotes}
              itemTitle={`${activeBooking.categoryName} - Restored & Tested`}
            />
            <input
              type="text"
              value={afterNotes}
              onChange={(e) => setAfterNotes(e.target.value)}
              className="w-full min-h-[42px] px-3.5 py-2 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              placeholder="Update completion notes..."
            />
          </div>
        </div>
      </div>

      {/* MODAL: REQUEST EXTRA WORK APPROVAL */}
      {isExtraWorkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-4 text-slate-900">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-extrabold text-slate-900">
                Request Customer Approval
              </h3>
              <button
                onClick={() => setIsExtraWorkModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendExtraWorkRequest} className="space-y-4 text-sm">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Additional Cost (₹)
                </label>
                <input
                  type="number"
                  value={extraCost}
                  onChange={(e) => setExtraCost(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-base font-bold tabular-nums text-slate-900 outline-none focus:border-emerald-600"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Reason for Additional Work
                </label>
                <textarea
                  rows={3}
                  value={extraReason}
                  onChange={(e) => setExtraReason(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 bg-white text-slate-900 outline-none focus:border-emerald-600"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">
                  Replacement Part Name
                </label>
                <input
                  type="text"
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 outline-none focus:border-emerald-600"
                  required
                />
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
                Customer must approve this estimate before you open packaging or install parts.
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsExtraWorkModalOpen(false)}
                  className="min-h-[42px] px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 cursor-pointer"
                >
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
