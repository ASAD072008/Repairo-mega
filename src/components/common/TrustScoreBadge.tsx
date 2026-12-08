import React from 'react';
import { CheckCircle2, Star, Clock, Users, Award } from 'lucide-react';
import { ProfessionalProfile } from '../../types';

interface TrustScoreBadgeProps {
  professional: ProfessionalProfile;
  detailed?: boolean;
}

export const TrustScoreBadge: React.FC<TrustScoreBadgeProps> = ({ professional, detailed = false }) => {
  return (
    <div className="flex flex-col gap-2">
      {/* Primary Trust Bar */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-600">
        {professional.isVerified && (
          <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Verified
          </span>
        )}
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span className="inline-flex items-center gap-1 font-medium text-slate-900">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="font-bold text-slate-900 tabular-nums">{professional.rating}</span>
          <span className="text-slate-500 tabular-nums">({professional.totalReviews})</span>
        </span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span className="font-medium text-slate-700 tabular-nums">
          {professional.jobsCompleted} jobs
        </span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span className="text-slate-600 tabular-nums">
          {professional.onTimePercentage}% on-time
        </span>
      </div>

      {detailed && (
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Punctuality</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums">{professional.onTimePercentage}% On-Time</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <Users className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Repeat Base</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums">{professional.repeatCustomers} Users</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <Award className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Experience</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums">{professional.experienceYears} Years</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Response</p>
              <p className="text-sm font-bold text-slate-900 tabular-nums">{professional.responseRatePercentage}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
