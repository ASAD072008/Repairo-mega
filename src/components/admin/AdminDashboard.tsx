import React, { useState } from 'react';
import {
  Users,
  Layers,
  AlertCircle,
  CheckCircle2,
  Search,
  Plus,
  X,
  Trash2,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { Avatar } from '../common/Avatar';
import { StatusBadge } from '../common/StatusBadge';

export const AdminDashboard: React.FC = () => {
  const {
    currentAdminTab,
    setCurrentAdminTab,
    professionals,
    bookings,
    complaints,
    reviews
  } = useApp();

  const [searchPro, setSearchPro] = useState('');
  const [confirmDeleteProId, setConfirmDeleteProId] = useState<string | null>(null);
  const [confirmDeleteReviewId, setConfirmDeleteReviewId] = useState<string | null>(null);

  // New Technician Onboarding Modal
  const [isOnboardModalOpen, setIsOnboardModalOpen] = useState(false);
  const [newProName, setNewProName] = useState('');
  const [newProPhone, setNewProPhone] = useState('+91 98220 00000');
  const [newProEmail] = useState('');
  const [newProCategory, setNewProCategory] = useState('electrical');
  const [newProArea, setNewProArea] = useState('Bazar Peth, Rendal City');
  const [newProExp] = useState(5);

  const categories = repairoService.getCategories();

  // KPIs
  const activeRequests = bookings.filter((b) => !['completed', 'cancelled'].includes(b.status)).length;
  const availablePros = professionals.filter((p) => p.isVerified && p.status === 'available').length;
  const pendingVerifyCount = professionals.filter((p) => !p.isVerified).length;
  const completedToday = bookings.filter((b) => b.status === 'completed').length;
  const openComplaints = complaints.filter((c) => c.status !== 'Resolved').length;

  // Sort unverified partners to the top so Team SAS immediately sees new registrations waiting for approval
  const filteredPros = [...professionals]
    .sort((a, b) => Number(a.isVerified) - Number(b.isVerified))
    .filter((p) =>
      p.name.toLowerCase().includes(searchPro.toLowerCase()) ||
      p.primaryCategory.toLowerCase().includes(searchPro.toLowerCase()) ||
      (p.email && p.email.toLowerCase().includes(searchPro.toLowerCase()))
    );

  const handleToggleVerification = (proId: string, currentStatus: boolean) => {
    repairoService.verifyProfessional(proId, !currentStatus);
  };

  const handleToggleSuspend = (proId: string) => {
    repairoService.toggleProSuspend(proId);
  };

  const handleDeletePro = async (proId: string) => {
    await repairoService.deleteProfessional(proId);
    setConfirmDeleteProId(null);
  };

  const handleDeleteReview = async (reviewId: string) => {
    await repairoService.deleteReview(reviewId);
    setConfirmDeleteReviewId(null);
  };

  const handleResolveComplaint = (complaintId: string) => {
    repairoService.resolveComplaint(complaintId, 'Resolved after customer audit review.');
  };

  const handleCreatePro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProName.trim()) return;

    const catObj = categories.find((c) => c.id === newProCategory) || categories[0];
    repairoService.registerProfessional({
      name: newProName.trim(),
      avatar: '',
      phone: newProPhone.trim(),
      email: newProEmail.trim() || `${newProName.toLowerCase().replace(/\s+/g, '.')}@repairo.in`,
      isVerified: true,
      status: 'available',
      primaryCategory: newProCategory,
      specializedSkills: catObj.skills.map((s) => s.id),
      distanceKm: 1.5,
      etaMinutes: 15,
      visitCharge: 99,
      experienceYears: newProExp,
      bio: `Certified ${catObj.name} technician serving ${newProArea}.`,
      kycDocuments: [{ type: 'Aadhaar Card', status: 'verified', documentNumber: 'Verified' }],
      liveLocation: { lat: 16.6524, lng: 74.4175, address: newProArea }
    });

    setIsOnboardModalOpen(false);
    setNewProName('');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-8 text-slate-900">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Team SAS Command Center
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Live operations monitoring, technician KYC onboarding, and customer resolution
          </p>
        </div>

        {/* Tab switcher buttons */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 overflow-x-auto">
          {(['overview', 'requests', 'professionals', 'complaints', 'categories', 'analytics'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setCurrentAdminTab(tab)}
              className={`min-h-[36px] px-3 py-1.5 text-xs sm:text-sm font-bold rounded-lg capitalize whitespace-nowrap transition-colors cursor-pointer ${
                currentAdminTab === tab
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'requests' ? 'Live Jobs' : tab}
            </button>
          ))}
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Active Requests</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1.5 tabular-nums">{activeRequests}</p>
          <span className="text-xs text-emerald-700 font-semibold">Live queue</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Available Pros</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1.5 tabular-nums">{availablePros}</p>
          <span className="text-xs text-slate-500 font-medium">On-call partners</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Completed Jobs</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1.5 tabular-nums">{completedToday}</p>
          <span className="text-xs text-slate-500 font-medium">Verified job cards</span>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Open Complaints</p>
          <p className="text-2xl font-extrabold text-rose-700 mt-1.5 tabular-nums">{openComplaints}</p>
          <span className="text-xs text-rose-600 font-semibold">Active disputes</span>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW & LIVE REQUESTS */}
      {(currentAdminTab === 'overview' || currentAdminTab === 'requests') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Live Service Requests & Monitoring</h3>
              <p className="text-sm text-slate-600">Real-time status updates synced from customer bookings</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
              Rendal City Active
            </span>
          </div>

          {bookings.length === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <Layers className="w-9 h-9 mx-auto text-slate-400" />
              <p className="text-base font-bold text-slate-800">No active bookings yet</p>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Customer service requests, technician dispatch, and digital job cards will appear here in real time.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase font-bold text-xs tracking-wider">
                    <th className="pb-3 pr-3">Job ID</th>
                    <th className="pb-3 pr-3">Customer & Locality</th>
                    <th className="pb-3 pr-3">Required Skill</th>
                    <th className="pb-3 pr-3">Assigned Specialist</th>
                    <th className="pb-3 pr-3">Amount</th>
                    <th className="pb-3 pr-3">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="py-3.5 pr-3 font-mono font-bold text-emerald-700 text-xs">#{b.id}</td>
                      <td className="py-3.5 pr-3">
                        <p className="font-bold text-slate-900">{b.customerName}</p>
                        <p className="text-slate-500 text-xs truncate max-w-[180px]">{b.customerAddress}</p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-bold text-slate-900">{b.categoryName}</p>
                        <p className="text-slate-600 text-xs">{b.skillName}</p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-semibold text-slate-900">{b.professional?.name || 'Searching...'}</p>
                        <p className="text-xs text-slate-500 font-mono">{b.professional?.phone || 'Auto-queue'}</p>
                      </td>
                      <td className="py-3.5 pr-3 font-bold text-emerald-700 tabular-nums">
                        ₹{b.jobCard?.totalAmount || b.estimatedCost}
                      </td>
                      <td className="py-3.5 pr-3">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => repairoService.triggerAutoReassignment(b.id)}
                          className="min-h-[34px] px-3 py-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-lg font-bold text-xs transition-colors cursor-pointer"
                        >
                          Reassign
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: PROFESSIONALS & VERIFICATION MANAGEMENT */}
      {(currentAdminTab === 'overview' || currentAdminTab === 'professionals') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">Professional Roster & KYC Verification</h3>
                {pendingVerifyCount > 0 && (
                  <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-lg tabular-nums">
                    {pendingVerifyCount} Pending Approval
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600">Approve credentials to make partners live for Customers in real time</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchPro}
                  onChange={(e) => setSearchPro(e.target.value)}
                  placeholder="Filter pros..."
                  className="min-h-[40px] pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 outline-none focus:border-emerald-600 w-44"
                />
              </div>
              <button
                onClick={() => setIsOnboardModalOpen(true)}
                className="min-h-[40px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Onboard Technician</span>
              </button>
            </div>
          </div>

          {professionals.length === 0 ? (
            <div className="py-12 text-center text-slate-500 space-y-2">
              <Users className="w-9 h-9 mx-auto text-slate-400" />
              <p className="text-base font-bold text-slate-800">No technicians registered yet</p>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Click "Onboard Technician" above or register in the Professional Console to add verified partners.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase font-bold text-xs tracking-wider">
                    <th className="pb-3 pr-3">Technician</th>
                    <th className="pb-3 pr-3">Trade & Sub-Skills</th>
                    <th className="pb-3 pr-3">Trust Rating</th>
                    <th className="pb-3 pr-3">Jobs & On-Time</th>
                    <th className="pb-3 pr-3">Status</th>
                    <th className="pb-3 pr-3">KYC</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPros.map((pro) => (
                    <tr key={pro.id} className="hover:bg-slate-50">
                      <td className="py-3.5 pr-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={pro.name} src={pro.avatar} size="sm" />
                          <div>
                            <p className="font-bold text-slate-900">{pro.name}</p>
                            <p className="text-slate-500 text-xs font-mono">{pro.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-bold text-slate-900 capitalize">{pro.primaryCategory.replace('_', ' ')}</p>
                        <p className="text-xs text-slate-500">{pro.specializedSkills.length} Certified Skills</p>
                      </td>
                      <td className="py-3.5 pr-3 font-bold text-slate-900 tabular-nums">
                        {pro.rating} ★ <span className="text-slate-500 font-normal">({pro.totalReviews})</span>
                      </td>
                      <td className="py-3.5 pr-3">
                        <p className="font-semibold text-slate-900 tabular-nums">{pro.jobsCompleted} completed</p>
                        <p className="text-xs text-emerald-700 font-semibold tabular-nums">{pro.onTimePercentage}% on-time</p>
                      </td>
                      <td className="py-3.5 pr-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${
                            pro.status === 'available'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {pro.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 pr-3">
                        {pro.isVerified ? (
                          <span className="inline-flex items-center gap-1 font-bold text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold text-xs text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md">
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleToggleVerification(pro.id, pro.isVerified)}
                            className={`px-3 py-1.5 rounded-lg font-bold text-xs cursor-pointer transition-colors ${
                              pro.isVerified
                                ? 'bg-white hover:bg-slate-100 border border-slate-300 text-slate-700'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            {pro.isVerified ? 'Revoke' : 'Verify & Go Live'}
                          </button>
                          <button
                            onClick={() => handleToggleSuspend(pro.id)}
                            className={`px-2.5 py-1.5 rounded-lg font-bold text-xs border cursor-pointer ${
                              pro.status === 'offline'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                            }`}
                          >
                            {pro.status === 'offline' ? 'Activate' : 'Suspend'}
                          </button>

                          {confirmDeleteProId === pro.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDeletePro(pro.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setConfirmDeleteProId(null)}
                                className="px-2 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteProId(pro.id)}
                              title="Delete technician"
                              className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-rose-50 text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION: LIVE CUSTOMER REVIEWS */}
      {(currentAdminTab === 'overview' || currentAdminTab === 'professionals') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Live Customer Reviews & Ratings</h3>
              <p className="text-sm text-slate-600">Real-time ratings submitted by customers upon job completion</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg tabular-nums">
              {reviews.length} Verified Reviews
            </span>
          </div>

          {reviews.length === 0 ? (
            <div className="py-10 text-center text-slate-500 space-y-2">
              <MessageSquare className="w-9 h-9 mx-auto text-slate-400" />
              <p className="text-base font-bold text-slate-800">No customer reviews yet</p>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Ratings submitted by customers after service completion sync here in real time.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 text-sm">
              {reviews.map((r) => (
                <div key={r.id} className="py-4 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-slate-900">{r.customerName}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-amber-600 font-bold">{r.stars} ★</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500 text-xs">{r.ratedAt}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed italic">"{r.review}"</p>
                    <p className="text-slate-500 text-xs">
                      Technician: <span className="text-slate-800 font-semibold">{r.professionalName}</span> · Job #{r.bookingId} {r.customerArea && `· ${r.customerArea}`}
                    </p>
                  </div>

                  {confirmDeleteReviewId === r.id ? (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleDeleteReview(r.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setConfirmDeleteReviewId(null)}
                        className="px-2 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteReviewId(r.id)}
                      title="Delete review"
                      className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: COMPLAINTS DESK */}
      {(currentAdminTab === 'overview' || currentAdminTab === 'complaints') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Complaints Desk & Dispute Resolution</h3>
              <p className="text-sm text-slate-600">Real-time customer grievance audit and accountability</p>
            </div>
            <span className="text-xs font-bold text-rose-800 bg-rose-50 border border-rose-200 px-3 py-1 rounded-lg tabular-nums">
              {openComplaints} Open Cases
            </span>
          </div>

          {complaints.length === 0 ? (
            <div className="py-10 text-center text-slate-500 space-y-2">
              <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-600" />
              <p className="text-base font-bold text-slate-800">Zero active customer complaints</p>
              <p className="text-sm text-slate-600">All services are operating smoothly.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 text-sm">
              {complaints.map((c) => (
                <div key={c.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-700">#{c.id}</span>
                      <span className="text-slate-300">·</span>
                      <span className="font-bold text-slate-900">{c.complaintType}</span>
                    </div>
                    <p className="text-slate-700">{c.description}</p>
                    <p className="text-slate-500 text-xs">
                      Customer: {c.customerName} · Tech: {c.professionalName} · {c.date}
                    </p>
                  </div>

                  {c.status !== 'Resolved' && (
                    <button
                      onClick={() => handleResolveComplaint(c.id)}
                      className="min-h-[40px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 self-start sm:self-auto cursor-pointer"
                    >
                      Resolve Case
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: SERVICE CATEGORIES & SKILLS CONFIG */}
      {currentAdminTab === 'categories' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Service Categories & Sub-Skills</h3>
              <p className="text-sm text-slate-600">Configured trades, standardized visit rates, and sub-skills</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 tabular-nums">
              {categories.length} Categories
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div key={cat.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 text-base">{cat.name}</h4>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">{cat.skills.length} skills</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">{cat.description}</p>
                <div className="pt-2.5 border-t border-slate-200 flex flex-wrap gap-1.5">
                  {cat.skills.map((s) => (
                    <span key={s.id} className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-700 font-medium">
                      {s.name} (<span className="text-emerald-700 font-bold tabular-nums">₹{s.baseCharge}</span>)
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: DEMAND ANALYTICS */}
      {currentAdminTab === 'analytics' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <div className="pb-3.5 border-b border-slate-200">
            <h3 className="text-base font-extrabold text-slate-900">Hyperlocal Demand Analytics</h3>
            <p className="text-sm text-slate-600">Service demand patterns and Rendal City neighborhood coverage</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <h4 className="font-bold text-slate-900">Top In-Demand Trades</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between"><span>1. AC Service & Cooling</span><span className="font-bold text-emerald-700">Active</span></li>
                <li className="flex justify-between"><span>2. Electrical & Motors</span><span className="font-bold text-emerald-700">Active</span></li>
                <li className="flex justify-between"><span>3. Plumbing Leakages</span><span className="font-bold text-emerald-700">Active</span></li>
                <li className="flex justify-between"><span>4. Washing Machine</span><span className="font-bold text-emerald-700">Active</span></li>
              </ul>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <h4 className="font-bold text-slate-900">Peak Booking Slots</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between gap-2"><span>Morning (8–11 AM)</span><span className="font-bold text-amber-700">Urgent Peak</span></li>
                <li className="flex justify-between gap-2"><span>Evening (5–8 PM)</span><span className="font-bold text-emerald-700">Home Peak</span></li>
              </ul>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <h4 className="font-bold text-slate-900">Rendal City Zones</h4>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between"><span>Bazar Peth / Shivaji Chowk</span><span className="font-bold text-emerald-700">Covered</span></li>
                <li className="flex justify-between"><span>ST Stand / Hupari Road</span><span className="font-bold text-emerald-700">Covered</span></li>
                <li className="flex justify-between"><span>Ichalkaranji Rd / Powerloom</span><span className="font-bold text-blue-700">Covered</span></li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Onboard Technician Modal */}
      {isOnboardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 max-w-lg w-full shadow-2xl space-y-5 text-sm text-slate-900">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-extrabold text-slate-900">Onboard Verified Technician Partner</h3>
              <button
                onClick={() => setIsOnboardModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePro} className="space-y-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={newProName}
                  onChange={(e) => setNewProName(e.target.value)}
                  placeholder="Enter technician full name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={newProPhone}
                    onChange={(e) => setNewProPhone(e.target.value)}
                    placeholder="+91 98220 XXXXX"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">Trade / Category</label>
                  <select
                    value={newProCategory}
                    onChange={(e) => setNewProCategory(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Operating Area in Rendal City</label>
                <input
                  type="text"
                  required
                  value={newProArea}
                  onChange={(e) => setNewProArea(e.target.value)}
                  placeholder="e.g. Bazar Peth, Rendal City"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsOnboardModalOpen(false)}
                  className="min-h-[42px] px-4 py-2 border border-slate-300 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[42px] px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 cursor-pointer transition-colors"
                >
                  Register Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
