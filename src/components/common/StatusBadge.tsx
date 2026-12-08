import React from 'react';
import { JobStatus } from '../../types';

interface StatusBadgeProps {
  status: JobStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'requested':
        return { label: 'Requested', dot: 'bg-slate-500', text: 'text-slate-700', bg: 'bg-slate-100 border border-slate-200' };
      case 'searching':
        return { label: 'Assigning Pro...', dot: 'bg-amber-500 animate-pulse', text: 'text-amber-800', bg: 'bg-amber-50 border border-amber-200' };
      case 'accepted':
        return { label: 'Accepted', dot: 'bg-blue-600', text: 'text-blue-800', bg: 'bg-blue-50 border border-blue-200' };
      case 'on_the_way':
        return { label: 'On the Way', dot: 'bg-emerald-600 animate-ping', text: 'text-emerald-800', bg: 'bg-emerald-50 border border-emerald-200' };
      case 'arrived':
        return { label: 'Arrived at Site', dot: 'bg-emerald-600', text: 'text-emerald-800', bg: 'bg-emerald-50 border border-emerald-200' };
      case 'in_progress':
        return { label: 'In Progress', dot: 'bg-emerald-600 animate-pulse', text: 'text-emerald-800', bg: 'bg-emerald-50 border border-emerald-200' };
      case 'waiting_approval':
        return { label: 'Approval Required', dot: 'bg-amber-500', text: 'text-amber-800', bg: 'bg-amber-50 border border-amber-300' };
      case 'completed':
        return { label: 'Completed', dot: 'bg-emerald-600', text: 'text-emerald-800', bg: 'bg-emerald-50 border border-emerald-200' };
      case 'cancelled':
        return { label: 'Cancelled', dot: 'bg-rose-600', text: 'text-rose-800', bg: 'bg-rose-50 border border-rose-200' };
      default:
        return { label: status, dot: 'bg-slate-500', text: 'text-slate-700', bg: 'bg-slate-100 border border-slate-200' };
    }
  };

  const config = getStatusConfig();

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap ${config.bg} ${config.text}`}>
      <span className={`w-2 h-2 rounded-full shrink-0 ${config.dot}`} />
      <span>{config.label}</span>
    </span>
  );
};
