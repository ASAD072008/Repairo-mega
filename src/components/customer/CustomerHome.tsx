import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Zap,
  Wrench,
  Wind,
  Disc,
  Snowflake,
  Flame,
  Droplets,
  Hammer,
  Sparkles,
  Cpu,
  AlertTriangle,
  RotateCcw,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import { StatusBadge } from '../common/StatusBadge';
import { SeniorHomeView } from './SeniorHomeView';
import { Avatar } from '../common/Avatar';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5 text-emerald-600" />,
  Wrench: <Wrench className="w-5 h-5 text-emerald-600" />,
  Wind: <Wind className="w-5 h-5 text-emerald-600" />,
  Disc: <Disc className="w-5 h-5 text-emerald-600" />,
  Snowflake: <Snowflake className="w-5 h-5 text-emerald-600" />,
  Flame: <Flame className="w-5 h-5 text-emerald-600" />,
  Droplets: <Droplets className="w-5 h-5 text-emerald-600" />,
  Hammer: <Hammer className="w-5 h-5 text-emerald-600" />,
  Sparkles: <Sparkles className="w-5 h-5 text-emerald-600" />,
  Cpu: <Cpu className="w-5 h-5 text-emerald-600" />
};

export const CustomerHome: React.FC = () => {
  const {
    seniorMode,
    setSelectedSkillForBooking,
    setIsReportModalOpen,
    activeBooking,
    setCurrentCustomerTab,
    preloadRepeatService,
    setIsApprovalModalOpen,
    user,
    loggedInRole,
    bookings: allBookings,
    verifiedProfessionals
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');

  if (seniorMode) {
    return <SeniorHomeView />;
  }

  const categories = repairoService.getCategories();
  const scopedBookings =
    loggedInRole === 'customer' && user?.uid
      ? allBookings.filter((b) => b.customerId === user.uid)
      : allBookings;
  const recentBookings = scopedBookings.filter((b) => b.status === 'completed').slice(0, 2);
  const professionals = verifiedProfessionals.slice(0, 6);

  const displayName = user?.displayName ? user.displayName.split(' ')[0] : 'there';
  const displayAddress = user?.address || 'Main Road, Bazar Peth, Rendal City (416203)';

  const handleSelectCategory = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    if (cat && cat.skills[0]) {
      setSelectedSkillForBooking({
        categoryId: cat.id,
        skillId: cat.skills[0].id
      });
      setIsReportModalOpen(true);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const q = searchQuery.toLowerCase();
    let matchedSkill = null;
    let matchedCat = null;

    for (const cat of categories) {
      for (const sk of cat.skills) {
        if (
          sk.name.toLowerCase().includes(q) ||
          sk.commonIssues.some((iss) => iss.toLowerCase().includes(q)) ||
          cat.name.toLowerCase().includes(q)
        ) {
          matchedSkill = sk;
          matchedCat = cat;
          break;
        }
      }
      if (matchedSkill) break;
    }

    if (matchedSkill && matchedCat) {
      setSelectedSkillForBooking({
        categoryId: matchedCat.id,
        skillId: matchedSkill.id
      });
    } else {
      setSelectedSkillForBooking({
        categoryId: 'electrical',
        skillId: 'fan_repair'
      });
    }
    setIsReportModalOpen(true);
  };

  const isJobActive = activeBooking && !['completed', 'cancelled'].includes(activeBooking.status);

  return (
    <div className="space-y-7 max-w-5xl mx-auto pb-8 text-slate-900">
      {/* Top Greeting & Location Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-sm text-slate-600 font-medium">
            <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-slate-800 font-semibold">{displayAddress}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
            Good day, <span className="text-emerald-600">{displayName}</span>
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Verified local Rendal City technicians available for dispatch within 15 minutes
          </p>
        </div>

        {/* Emergency / Urgent Service CTA */}
        <button
          onClick={() => {
            setSelectedSkillForBooking({
              categoryId: 'electrical',
              skillId: 'wiring_repair'
            });
            setIsReportModalOpen(true);
          }}
          className="min-h-[44px] px-4 py-2.5 bg-rose-50 border border-rose-300 text-rose-800 hover:bg-rose-100 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors self-start sm:self-auto cursor-pointer"
        >
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>Emergency Hazard Service</span>
        </button>
      </div>

      {/* ACTIVE BOOKING CARD */}
      {isJobActive && (
        <div className="p-5 bg-white rounded-2xl border-2 border-emerald-200 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-600 animate-pulse shrink-0" />
              <div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Active Service Request #{activeBooking.id}
                </p>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {activeBooking.categoryName} ({activeBooking.skillName})
                </h3>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={activeBooking.status} />
              <button
                onClick={() => setCurrentCustomerTab('bookings')}
                className="min-h-[40px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Live Map & Tracking</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-700">
            <div className="flex items-center gap-3">
              <Avatar
                name={activeBooking.professional?.name || 'Assigned Technician'}
                src={activeBooking.professional?.avatar}
                size="md"
              />
              <div>
                <p className="font-bold text-slate-900">
                  Technician: {activeBooking.professional?.name || 'Assigned Technician'}
                </p>
                <p className="text-slate-600 text-xs">
                  {activeBooking.professional?.specializedSkills?.length || 1} verified skills · ETA {activeBooking.professional?.etaMinutes || 15} mins
                </p>
              </div>
            </div>

            {activeBooking.extraWork && activeBooking.extraWork.status === 'pending' && (
              <button
                onClick={() => setIsApprovalModalOpen(true)}
                className="min-h-[40px] px-4 py-2 bg-amber-50 text-amber-900 border border-amber-300 font-bold rounded-xl text-xs sm:text-sm hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Approval Pending (+₹{activeBooking.extraWork.additionalCost}) →
              </button>
            )}
          </div>
        </div>
      )}

      {/* SEARCH / DESCRIBE PROBLEM BAR */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-100 transition-all">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="What needs repair? e.g. Fan slow, Tap leak, AC cooling..."
              className="w-full min-h-[46px] pl-11 pr-4 py-2.5 bg-transparent text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-hidden"
            />
          </div>
          <button
            type="submit"
            className="min-h-[46px] px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-colors shrink-0 cursor-pointer"
          >
            Find Specialist
          </button>
        </form>
      </div>

      {/* SERVICE CATEGORIES GRID */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Core Service Categories</h2>
            <p className="text-sm text-slate-600">Pick a service to book a verified technician</p>
          </div>
          <button
            onClick={() => setCurrentCustomerTab('services')}
            className="min-h-[38px] px-3 text-sm font-bold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {categories.slice(0, 8).map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleSelectCategory(cat.id)}
              className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:shadow-sm transition-all text-left flex flex-col justify-between group min-h-[124px] cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                  {CATEGORY_ICONS[cat.iconName] || <Wrench className="w-5 h-5 text-emerald-600" />}
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  {cat.skills.length} skills
                </span>
              </div>
              <div className="mt-3">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-emerald-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 truncate mt-0.5">{cat.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* RECENT SERVICES & BOOK AGAIN SECTION */}
      {recentBookings.length > 0 && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Recent Services & Book Again</h2>
              <p className="text-sm text-slate-600">Re-book past trusted technicians in one tap</p>
            </div>
            <button
              onClick={() => setCurrentCustomerTab('history')}
              className="text-sm font-bold text-emerald-700 hover:underline transition-colors cursor-pointer"
            >
              Full History
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recentBookings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-emerald-600 shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 truncate">
                      {b.categoryName} · {b.skillName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 truncate tabular-nums">
                      {b.professional?.name} · ₹{b.jobCard?.totalAmount || 449}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => preloadRepeatService(b)}
                  className="min-h-[40px] px-3.5 py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 hover:border-emerald-600 rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Book Again</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEARBY VERIFIED PROFESSIONALS */}
      <div className="space-y-3.5">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Nearby Verified Professionals</h2>
          <p className="text-sm text-slate-600">
            Rated on punctual arrival, verified skills, and repeat customer trust
          </p>
        </div>

        {professionals.length === 0 ? (
          <div className="p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-2">
            <Wrench className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">Hyperlocal Dispatch Active</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Select any service above to request a repair. Verified technicians registered across Rendal City receive real-time alerts and dispatch to your location.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {professionals.map((pro) => (
              <div
                key={pro.id}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-300 transition-colors space-y-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={pro.name} src={pro.avatar} size="lg" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-base">{pro.name}</h3>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          ✓ Verified
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                            pro.status === 'available'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {pro.status === 'available' ? 'Available Now' : pro.status === 'busy' ? 'On Job' : 'Offline'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
                        {pro.primaryCategory.replace('_', ' ').toUpperCase()} · {pro.experienceYears} Yrs Exp
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-base font-extrabold text-slate-900 tabular-nums">
                      ₹{pro.visitCharge}
                    </span>
                    <p className="text-xs text-slate-500">visit fee</p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-100">
                  <TrustScoreBadge professional={pro} />
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 text-xs sm:text-sm">
                  <span className="text-slate-600 font-medium tabular-nums">
                    {pro.distanceKm} km away · ETA {pro.etaMinutes} min
                  </span>
                  <button
                    onClick={() => {
                      setSelectedSkillForBooking({
                        categoryId: pro.primaryCategory,
                        skillId: pro.specializedSkills[0] || 'fan_repair'
                      });
                      setIsReportModalOpen(true);
                    }}
                    className="min-h-[40px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-700 transition-colors cursor-pointer"
                  >
                    Book Specialist
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
