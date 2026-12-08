import React, { useState } from 'react';
import { X, Star, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';

export const RatingModal: React.FC = () => {
  const { isRatingModalOpen, setIsRatingModalOpen, activeBooking } = useApp();
  const [stars, setStars] = useState<number>(5);
  const [hoverStars, setHoverStars] = useState<number>(5);
  const [review, setReview] = useState<string>('');
  const [punctual, setPunctual] = useState<boolean>(true);
  const [neat, setNeat] = useState<boolean>(true);

  if (!isRatingModalOpen || !activeBooking) return null;

  const handleSubmit = () => {
    if (!review.trim()) return;
    repairoService.submitRating(activeBooking.id, stars, review.trim());
    setIsRatingModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-900">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Rate Your Service</h3>
            <p className="text-xs text-slate-600">Job #{activeBooking.id} Completed</p>
          </div>
          <button
            onClick={() => setIsRatingModalOpen(false)}
            className="w-9 h-9 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-sm text-slate-700">
          <div className="text-center space-y-1">
            <p className="font-bold text-slate-900 text-base">
              How was your experience with {activeBooking.professional?.name || 'your technician'}?
            </p>
            <p className="text-slate-500 text-xs">
              Service: {activeBooking.categoryName} ({activeBooking.skillName})
            </p>
          </div>

          {/* Star selector */}
          <div className="flex items-center justify-center gap-2 pt-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                onMouseEnter={() => setHoverStars(s)}
                onMouseLeave={() => setHoverStars(stars)}
                onClick={() => setStars(s)}
                className="p-1.5 hover:scale-110 transition-transform focus:outline-none cursor-pointer"
                aria-label={`Rate ${s} stars`}
              >
                <Star
                  className={`w-9 h-9 ${
                    s <= (hoverStars || stars)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => setPunctual(!punctual)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                punctual
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-600 border-slate-300 hover:text-slate-900'
              }`}
            >
              ✓ On-Time Arrival
            </button>
            <button
              onClick={() => setNeat(!neat)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                neat
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-600 border-slate-300 hover:text-slate-900'
              }`}
            >
              ✓ Clean Work & Safety
            </button>
          </div>

          <div>
            <label className="block text-slate-800 font-bold text-sm mb-1.5">Your Review & Feedback</label>
            <textarea
              rows={3}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Write your honest review on service quality, punctuality, and pricing..."
              className="w-full p-3.5 rounded-xl border border-slate-300 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-none text-sm bg-white text-slate-900 placeholder:text-slate-400"
            />
          </div>

          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Your review directly updates the technician's live Trust Score on Repairo.
            </span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!review.trim()}
            className="w-full min-h-[46px] bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Submit Review
          </button>
        </div>
      </div>
    </div>
  );
};
