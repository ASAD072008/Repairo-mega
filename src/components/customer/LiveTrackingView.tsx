import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  RotateCcw,
  FileText,
  Camera,
  ShieldCheck,
  ChevronRight,
  ShieldAlert,
  Search
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { StatusBadge } from '../common/StatusBadge';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import { Avatar } from '../common/Avatar';

export const LiveTrackingView: React.FC = () => {
  const {
    activeBooking,
    setIsApprovalModalOpen,
    setIsProofModalOpen,
    setIsJobCardModalOpen,
    setIsInvoiceModalOpen
  } = useApp();

  const [isCalling, setIsCalling] = useState(false);
  const [chatMessageSent, setChatMessageSent] = useState(false);

  if (!activeBooking) {
    return (
      <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 text-slate-900">
        <Clock className="w-10 h-10 text-slate-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-slate-900">No Active Service Booking</h3>
        <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
          You don't have any pending or ongoing service requests at the moment.
        </p>
      </div>
    );
  }

  const steps = [
    { key: 'accepted', label: 'Accepted', desc: 'Technician confirmed' },
    { key: 'on_the_way', label: 'On the Way', desc: 'In transit to site' },
    { key: 'arrived', label: 'Arrived', desc: 'At your location' },
    { key: 'in_progress', label: 'In Progress', desc: 'Inspection & repair' },
    { key: 'completed', label: 'Completed', desc: 'Invoice ready' }
  ];

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'accepted': return 0;
      case 'on_the_way': return 1;
      case 'arrived': return 2;
      case 'in_progress':
      case 'waiting_approval': return 3;
      case 'completed': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = getStepIndex(activeBooking.status);
  const pro = activeBooking.professional;

  return (
    <div className="space-y-6 max-w-4xl mx-auto text-slate-900">
      {/* AUTO-REASSIGNMENT NOTIFICATION BANNER */}
      {activeBooking.status === 'searching' && (
        <div className="p-5 bg-amber-50 rounded-2xl border border-amber-300 space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-amber-600 shrink-0 border border-amber-200">
              <Search className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <h3 className="text-base font-bold text-amber-950">
                Your previous professional became unavailable.
              </h3>
              <p className="text-sm text-amber-800 mt-0.5 leading-relaxed">
                Repairo is automatically searching for the next available professional matching your exact skill ({activeBooking.skillName}).
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-amber-200 text-xs sm:text-sm">
            <span className="text-amber-900 font-semibold flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
              Scanning verified Rendal City technicians nearby...
            </span>
            <button
              onClick={() => repairoService.updateBookingStatus(activeBooking.id, 'cancelled')}
              className="text-rose-700 font-bold hover:underline cursor-pointer"
            >
              Cancel Request
            </button>
          </div>
        </div>
      )}

      {/* REASSIGNED NOTICE */}
      {activeBooking.reassignedFrom && activeBooking.status !== 'searching' && (
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-xs sm:text-sm text-blue-900 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              <strong>Auto-Reassigned:</strong> Replaced previous technician ({activeBooking.reassignedFrom}) with {activeBooking.professional?.name}.
            </span>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            Updated ETA: {activeBooking.professional?.etaMinutes} min
          </span>
        </div>
      )}

      {/* EXTRA WORK APPROVAL ALERT BANNER */}
      {activeBooking.extraWork && activeBooking.extraWork.status === 'pending' && (
        <div className="p-4 sm:p-5 bg-amber-50 border-2 border-amber-300 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-amber-950">
                Your Approval Required: Additional Work (+₹{activeBooking.extraWork.additionalCost})
              </p>
              <p className="text-xs sm:text-sm text-amber-800 mt-0.5">
                Technician noted: {activeBooking.extraWork.reason}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsApprovalModalOpen(true)}
            className="min-h-[44px] px-5 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors shrink-0 cursor-pointer"
          >
            Review & Approve
          </button>
        </div>
      )}

      {/* MAIN TRACKING STATUS CARD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                #{activeBooking.id}
              </span>
              <h2 className="text-lg font-extrabold text-slate-900">
                {activeBooking.categoryName} ({activeBooking.skillName})
              </h2>
            </div>
            <p className="text-sm text-slate-600 mt-1">
              Service location: {activeBooking.customerAddress}
            </p>
          </div>
          <div>
            <StatusBadge status={activeBooking.status} />
          </div>
        </div>

        {/* Status Stepper Progression */}
        <div className="grid grid-cols-5 gap-2 text-center">
          {steps.map((st, idx) => {
            const isPast = idx < currentStepIdx;
            const isCurrent = idx === currentStepIdx;
            return (
              <div key={st.key} className="flex flex-col items-center">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all mb-1.5 ${
                    isPast
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                      : 'bg-slate-100 text-slate-500 border border-slate-200'
                  }`}
                >
                  {isPast ? <CheckCircle2 className="w-4 h-4 stroke-[2.5]" /> : idx + 1}
                </div>
                <span className={`text-xs font-bold ${isCurrent ? 'text-emerald-700' : isPast ? 'text-slate-900' : 'text-slate-500'}`}>
                  {st.label}
                </span>
                <span className="text-[11px] text-slate-500 hidden sm:block mt-0.5">
                  {st.desc}
                </span>
              </div>
            );
          })}
        </div>

        {/* DAYLIGHT SCHEMATIC ROUTE PANEL */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-56 flex flex-col justify-between p-4">
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}
          />

          {/* Top route card overlay */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs flex items-center gap-2.5 text-xs sm:text-sm">
              <Navigation className="w-4 h-4 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-slate-900 tabular-nums">
                  {pro?.distanceKm || 1.8} km away · ETA {pro?.etaMinutes || 12} mins
                </p>
                <p className="text-[11px] text-slate-500">Live Rendal City technician route</p>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">
              Vehicle: Two-Wheeler
            </div>
          </div>

          {/* Schematics points */}
          <div className="relative z-10 flex items-center justify-between px-6 sm:px-10">
            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-md animate-bounce">
                <Navigation className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xs font-bold text-white bg-emerald-700 px-2.5 py-0.5 rounded-md shadow-xs mt-1.5">
                {pro?.name?.split(' ')[0] || 'Pro'}
              </span>
            </div>

            <div className="flex-1 mx-4 h-0.5 border-t-2 border-dashed border-emerald-600/60" />

            <div className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-900 bg-white px-2.5 py-0.5 rounded-md border border-slate-200 shadow-xs mt-1.5">
                Your Home
              </span>
            </div>
          </div>

          <div className="relative z-10 text-xs text-slate-700 font-medium bg-white/90 px-3 py-1 rounded-lg border border-slate-200 w-fit">
            {activeBooking.customerAddress}
          </div>
        </div>

        {/* PROFESSIONAL CARD WITH TRUST SCORE */}
        {pro && (
          <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <Avatar name={pro.name} src={pro.avatar} size="xl" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-slate-900 text-base">{pro.name}</h3>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ✓ Verified
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                    Certified Specialist · {pro.experienceYears} Years Experience
                  </p>
                  <p className="text-xs text-slate-500 font-mono">{pro.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsCalling(true);
                    setTimeout(() => setIsCalling(false), 3000);
                  }}
                  className="min-h-[44px] px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isCalling ? 'Calling...' : 'Call Pro'}</span>
                </button>
                <button
                  onClick={() => {
                    setChatMessageSent(true);
                    setTimeout(() => setChatMessageSent(false), 3000);
                  }}
                  className="min-h-[44px] px-4 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-50 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                  <span>{chatMessageSent ? 'Sent!' : 'Message'}</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200">
              <TrustScoreBadge professional={pro} detailed={true} />
            </div>
          </div>
        )}

        {/* SERVICE DOCUMENTS & AUDIT TRAIL SHORTCUTS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => setIsJobCardModalOpen(true)}
            className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 text-left flex items-center justify-between transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">Digital Job Card</p>
                <p className="text-xs text-slate-500">Inspection & parts audit</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
          </button>

          <button
            onClick={() => setIsProofModalOpen(true)}
            className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 text-left flex items-center justify-between transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">Before / After Proof</p>
                <p className="text-xs text-slate-500">Visual verification</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
          </button>

          <button
            onClick={() => setIsInvoiceModalOpen(true)}
            className="min-h-[56px] p-3.5 rounded-xl border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/40 text-left flex items-center justify-between transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">Invoice & Warranty</p>
                <p className="text-xs text-slate-500">90-day coverage</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
          </button>
        </div>

        {/* Technician Delay / Reassignment Assistance */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-slate-900">Technician Unreachable or Delayed?</p>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Request auto-reassignment to locate the next closest verified specialist immediately.
            </p>
          </div>
          <button
            onClick={() => repairoService.triggerAutoReassignment(activeBooking.id)}
            className="min-h-[42px] px-4 py-2 bg-white border border-slate-300 hover:border-emerald-500 text-slate-800 hover:text-emerald-800 font-bold rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-emerald-600" />
            <span>Find Replacement Pro</span>
          </button>
        </div>
      </div>
    </div>
  );
};
