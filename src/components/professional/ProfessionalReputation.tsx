import React from 'react';
import {
  Award,
  Clock,
  Star,
  ShieldCheck,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProfessionalReputation: React.FC = () => {
  const { professionals: allPros, reviews: allReviews, user, loggedInRole } = useApp();

  const currentPro =
    loggedInRole === 'admin'
      ? allPros[0]
      : allPros.find(
          (p) =>
            (p.userId && user?.uid && p.userId === user.uid) ||
            (user?.email && p.email && p.email.trim().toLowerCase() === user.email.trim().toLowerCase())
        );

  const reviews = currentPro
    ? allReviews.filter((r) => r.professionalId === currentPro.id)
    : [];

  const realJobsCompleted = currentPro?.jobsCompleted || 0;
  const realRating = currentPro?.rating || 5.0;
  const realTotalReviews = currentPro?.totalReviews || reviews.length;
  const realOnTime = currentPro?.onTimePercentage || 100;
  const realRepeat = currentPro?.repeatCustomers || 0;

  const badges = [
    {
      id: 'verified_partner',
      title: 'Verified Technician',
      desc: 'Government ID and police verification confirmed by Team SAS.',
      earned: currentPro?.isVerified ?? false,
      progress: 'Pending KYC',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />
    },
    {
      id: '10_jobs',
      title: '10+ Jobs Completed',
      desc: 'Completed 10 verified service visits with digital documentation.',
      earned: realJobsCompleted >= 10,
      progress: `${realJobsCompleted} / 10 jobs`,
      icon: <Award className="w-6 h-6 text-emerald-600" />
    },
    {
      id: 'reliable_pro',
      title: 'Reliable Professional',
      desc: 'Maintains 95%+ on-time arrival rate at customer homes.',
      earned: realOnTime >= 95 && realJobsCompleted > 0,
      progress: `${realOnTime}% on-time`,
      icon: <Clock className="w-6 h-6 text-blue-600" />
    },
    {
      id: 'highly_rated',
      title: 'Highly Rated Pro',
      desc: 'Maintains 4.8+ customer rating with verified reviews.',
      earned: realRating >= 4.8 && realTotalReviews > 0,
      progress: `${realRating} ★`,
      icon: <Star className="w-6 h-6 text-amber-500" />
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8 text-slate-900">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Reputation & Verified Ratings</h2>
        <p className="text-sm text-slate-600 mt-0.5">
          Live quality metrics calculated from completed customer job cards and reviews
        </p>
      </div>

      {/* Real-time Quality Funnel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Performance Summary
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-center">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{realJobsCompleted}</p>
            <p className="text-sm text-slate-700 mt-1 font-bold">Jobs Completed</p>
            <p className="text-xs text-emerald-700 mt-0.5 font-semibold">Live records</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-2xl font-extrabold text-emerald-700 tabular-nums">{realOnTime}%</p>
            <p className="text-sm text-slate-700 mt-1 font-bold">On-Time Arrival</p>
            <p className="text-xs text-blue-700 mt-0.5 font-semibold">Verified arrival logs</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{realRating} ★</p>
            <p className="text-sm text-slate-700 mt-1 font-bold">Customer Rating</p>
            <p className="text-xs text-emerald-700 mt-0.5 font-semibold">{realTotalReviews} reviews</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums">{realRepeat}</p>
            <p className="text-sm text-slate-700 mt-1 font-bold">Repeat Customers</p>
            <p className="text-xs text-emerald-700 mt-0.5 font-semibold">Re-bookings</p>
          </div>
        </div>
      </div>

      {/* Verified Badges Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Performance Badges</h3>
            <p className="text-sm text-slate-600">Unlocked automatically as real milestones are achieved</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 tabular-nums">
            {badges.filter((b) => b.earned).length} of {badges.length} Earned
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                b.earned
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-slate-50/50 border-dashed border-slate-300 opacity-75'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                {b.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">{b.title}</h4>
                  {b.earned ? (
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                      Earned
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {b.progress || 'Pending'}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Customer Reviews Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-extrabold text-slate-900">Verified Customer Reviews</h3>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 tabular-nums">
            {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
          </span>
        </div>

        {reviews.length === 0 ? (
          <div className="py-10 text-center text-slate-500 space-y-2">
            <Sparkles className="w-9 h-9 mx-auto text-slate-400" />
            <p className="text-base font-bold text-slate-800">No customer reviews yet</p>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              When customers complete service bookings and submit ratings, genuine feedback will appear here in real time.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 text-sm">
            {reviews.map((rev) => (
              <div key={rev.id} className="py-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-slate-900">{rev.customerName}</span>
                    {rev.customerArea && (
                      <span className="text-slate-500 ml-1.5 text-xs">({rev.customerArea})</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-600 font-bold tabular-nums">
                    <span>{rev.stars} ★</span>
                    <span className="text-slate-300 font-normal">·</span>
                    <span className="text-slate-500 text-xs font-normal">{rev.ratedAt}</span>
                  </div>
                </div>
                <p className="text-slate-700 leading-relaxed italic">
                  "{rev.review}"
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono">Job #{rev.bookingId}</span>
                  <span>·</span>
                  <span className="text-emerald-700 font-semibold">✓ Verified Service Completion</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
