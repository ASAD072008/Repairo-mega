import React from 'react';
import { DollarSign } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfessionalEarnings: React.FC = () => {
  const { professionals: allPros, bookings: allBookings, user, loggedInRole } = useApp();

  const currentPro =
    loggedInRole === 'admin'
      ? allPros[0]
      : allPros.find(
          (p) =>
            (p.userId && user?.uid && p.userId === user.uid) ||
            (user?.email && p.email && p.email.trim().toLowerCase() === user.email.trim().toLowerCase())
        );

  const completedJobs = currentPro
    ? allBookings.filter((b) => b.status === 'completed' && b.professionalId === currentPro.id)
    : [];

  const todayEarnings =
    currentPro?.totalEarningsToday ||
    completedJobs.reduce((acc, b) => acc + (b.invoice?.totalAmount || b.visitCharge), 0);
  const totalCompletedEarnings = completedJobs.reduce(
    (acc, b) => acc + (b.invoice?.totalAmount || b.visitCharge),
    0
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8 text-slate-900">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Earnings & Real-time Settlements</h2>
        <p className="text-sm text-slate-600 mt-0.5">
          Live payout audit from completed digital job cards and verified invoices
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Today's Earnings</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1.5 tabular-nums">₹{todayEarnings}</p>
          <span className="text-xs text-emerald-700 font-semibold">Live tally</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Completed Jobs</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1.5 tabular-nums">{completedJobs.length}</p>
          <span className="text-xs text-slate-500">Verified invoices</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Earned</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1.5 tabular-nums">₹{totalCompletedEarnings}</p>
          <span className="text-xs text-emerald-700 font-semibold">100% direct payout</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Payout Mode</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1.5">Direct UPI</p>
          <span className="text-xs text-emerald-700 font-semibold">Instant settlement</span>
        </div>
      </div>

      {/* Completed Jobs & Settlements Ledger */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Completed Service Job Payouts</h3>
            <p className="text-sm text-slate-600">Every completed job generates an itemized settlement entry</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 tabular-nums">
            {completedJobs.length} Settled
          </span>
        </div>

        {completedJobs.length === 0 ? (
          <div className="py-12 text-center text-slate-500 space-y-2">
            <DollarSign className="w-9 h-9 mx-auto text-slate-400" />
            <p className="text-base font-bold text-slate-800">No completed job settlements yet</p>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              Once you accept service requests and complete repairs, your verified payouts and parts reimbursements will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 text-sm">
            {completedJobs.map((b) => (
              <div key={b.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      #{b.id}
                    </span>
                    <span className="font-bold text-slate-900">{b.categoryName} ({b.skillName})</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Customer: {b.customerName} · {b.customerAddress}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-base font-extrabold text-emerald-700 tabular-nums">
                    ₹{b.invoice?.totalAmount || b.visitCharge}
                  </p>
                  <p className="text-xs text-slate-500">Credited via UPI</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
