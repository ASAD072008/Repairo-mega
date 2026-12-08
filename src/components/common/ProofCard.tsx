import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface ProofCardProps {
  type: 'before' | 'after';
  photoUrl?: string | null;
  timestamp?: string;
  notes?: string | null;
  serviceCategory?: string;
  itemTitle: string;
}

export const ProofCard: React.FC<ProofCardProps> = ({
  type,
  photoUrl,
  timestamp = 'Recorded at visit',
  notes = 'Work inspected and verified.',
  itemTitle
}) => {
  const [imgError, setImgError] = useState(false);
  const isBefore = type === 'before';

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 text-xs font-bold">
        <span className={`flex items-center gap-1.5 ${isBefore ? 'text-rose-700' : 'text-emerald-700'}`}>
          <span className={`w-2 h-2 rounded-full ${isBefore ? 'bg-rose-600' : 'bg-emerald-600'}`} />
          {isBefore ? 'BEFORE SERVICE (Inspection)' : 'AFTER SERVICE (Completed)'}
        </span>
        <span className="text-slate-500 font-mono text-[11px]">{timestamp}</span>
      </div>

      <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-16/9 flex items-center justify-center">
        {photoUrl && !imgError ? (
          <img
            src={photoUrl}
            alt={`${type} service proof for ${itemTitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className={`w-full h-full p-4 flex flex-col items-center justify-center text-center ${
              isBefore ? 'bg-rose-50/70 text-rose-800' : 'bg-emerald-50/70 text-emerald-800'
            }`}
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 border ${
                isBefore
                  ? 'bg-white text-rose-600 border-rose-200'
                  : 'bg-white text-emerald-600 border-emerald-200'
              }`}
            >
              {isBefore ? <AlertCircle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
            </div>
            <p className="font-bold text-sm text-slate-900">{itemTitle}</p>
            <p className="text-xs text-slate-600 mt-0.5">
              {isBefore ? 'Fault verified by technician audit' : 'Post-repair verification seal & warranty tag'}
            </p>
          </div>
        )}
      </div>

      <p className="text-xs sm:text-sm p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 leading-relaxed">
        <span className="font-bold text-slate-900">{isBefore ? 'Inspection Finding: ' : 'Resolution: '}</span>
        {notes}
      </p>
    </div>
  );
};
