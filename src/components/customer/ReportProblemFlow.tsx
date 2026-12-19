import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Zap,
  Wrench,
  Wind,
  Disc,
  Snowflake,
  Flame,
  Droplets,
  Hammer,
  Upload,
  Clock,
  Sparkles,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { ServicePriority } from '../../types';
import { TrustScoreBadge } from '../common/TrustScoreBadge';
import { SAFETY_HAZARD_DATABASE } from '../../data/mockData';
import { Avatar } from '../common/Avatar';

const ICONS: Record<string, React.ReactNode> = {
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

export const ReportProblemFlow: React.FC = () => {
  const {
    isReportModalOpen,
    setIsReportModalOpen,
    selectedSkillForBooking,
    setSelectedSkillForBooking,
    setActiveBooking,
    setCurrentCustomerTab,
    setIsSafetyWarningOpen,
    setSafetyWarningContent,
    user,
    verifiedProfessionals
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('electrical');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('fan_repair');
  const [problemDescription, setProblemDescription] = useState<string>('');
  const [priority, setPriority] = useState<ServicePriority>('normal');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [selectedProId, setSelectedProId] = useState<string | null>(null);

  const categories = repairoService.getCategories();
  const currentCategory = categories.find((c) => c.id === selectedCategoryId) || categories[0];
  const currentSkill = currentCategory?.skills.find((s) => s.id === selectedSkillId) || currentCategory?.skills[0];

  const matchedPros = verifiedProfessionals.filter(
    (pro) =>
      (Array.isArray(pro.specializedSkills) && pro.specializedSkills.includes(selectedSkillId)) ||
      pro.primaryCategory === selectedCategoryId
  );

  useEffect(() => {
    if (selectedSkillForBooking) {
      setSelectedCategoryId(selectedSkillForBooking.categoryId);
      setSelectedSkillId(selectedSkillForBooking.skillId);
      setStep(3);
      setProblemDescription('');
    }
  }, [selectedSkillForBooking]);

  if (!isReportModalOpen) return null;

  const handleSelectSkill = (skillId: string) => {
    setSelectedSkillId(skillId);
    const hazard = SAFETY_HAZARD_DATABASE[skillId];
    if (hazard) {
      setSafetyWarningContent({
        title: hazard.title,
        message: hazard.message,
        type: hazard.type
      });
      setIsSafetyWarningOpen(true);
    }
    setStep(3);
  };

  const handleConfirmBooking = () => {
    const newBooking = repairoService.createBooking({
      customerId: user ? user.uid : 'cust-101',
      customerName: user?.displayName || 'Customer',
      customerPhone: user?.phoneNumber || '+91 98230 45678',
      customerAddress: user?.address || 'Main Road, Bazar Peth, Rendal City (416203)',
      categoryId: selectedCategoryId,
      skillId: selectedSkillId,
      problemDescription: problemDescription.trim() || `${currentSkill?.name} inspection required.`,
      priority,
      selectedProfessionalId: selectedProId || undefined
    });

    setActiveBooking(newBooking);
    setIsReportModalOpen(false);
    setSelectedSkillForBooking(null);
    setCurrentCustomerTab('bookings');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] text-slate-900">
        {/* Step Indicator Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="w-9 h-9 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Step {step} of 5
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-xs font-semibold text-slate-500">
                  {step === 1 && 'Select Category'}
                  {step === 2 && 'Specific Skill Match'}
                  {step === 3 && 'Describe Issue'}
                  {step === 4 && 'Choose Specialist'}
                  {step === 5 && 'Confirm Booking'}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {step === 1 && 'What needs fixing in your home?'}
                {step === 2 && `Exact Skill: ${currentCategory.name}`}
                {step === 3 && 'Describe the household problem'}
                {step === 4 && 'Verified professionals for this skill'}
                {step === 5 && 'Confirm Booking & Dispatch'}
              </h3>
            </div>
          </div>
          <button
            onClick={() => {
              setIsReportModalOpen(false);
              setSelectedSkillForBooking(null);
            }}
            className="w-9 h-9 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-slate-700">
          {/* STEP 1: SELECT CATEGORY */}
          {step === 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategoryId(cat.id);
                    setSelectedSkillId(cat.skills[0]?.id || '');
                    setStep(2);
                  }}
                  className={`p-4 rounded-2xl border text-left flex flex-col justify-between transition-all group cursor-pointer ${
                    selectedCategoryId === cat.id
                      ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600'
                      : 'border-slate-200 bg-white hover:border-emerald-400'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    {ICONS[cat.iconName] || <Wrench className="w-5 h-5" />}
                  </div>
                  <div className="mt-3">
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-emerald-700">{cat.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{cat.description}</p>
                    <span className="text-[11px] text-slate-500 font-semibold mt-2 block tabular-nums">
                      {cat.skills.length} skills
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* STEP 2: SELECT SPECIFIC SKILL */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs sm:text-sm text-emerald-900 flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Skill-Level Matching:</strong> We match technicians to your exact repair requirement.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentCategory.skills.map((skill) => (
                  <button
                    key={skill.id}
                    onClick={() => handleSelectSkill(skill.id)}
                    className={`p-4 rounded-2xl border text-left transition-colors cursor-pointer ${
                      selectedSkillId === skill.id
                        ? 'border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600'
                        : 'border-slate-200 bg-white hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">{skill.name}</h4>
                      <span className="text-xs font-bold text-emerald-800 tabular-nums bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 shrink-0">
                        ₹{skill.baseCharge} visit
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-1">Est. Duration: {skill.estimatedDuration}</p>

                    <div className="mt-3 pt-2.5 border-t border-slate-100">
                      <p className="text-xs text-slate-500 font-semibold">Common issues covered:</p>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {skill.commonIssues.slice(0, 3).map((issue, idx) => (
                          <span key={idx} className="text-xs text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                            {issue}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: DESCRIBE ISSUE & PHOTOS */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <span className="text-slate-500">Selected Service: </span>
                  <span className="font-bold text-slate-900">{currentCategory.name} → {currentSkill?.name}</span>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="text-emerald-700 hover:underline font-bold cursor-pointer"
                >
                  Change
                </button>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  Describe what is happening (symptoms, sounds, timing)
                </label>
                <textarea
                  rows={4}
                  value={problemDescription}
                  onChange={(e) => setProblemDescription(e.target.value)}
                  placeholder="e.g. Ceiling fan running very slow even on speed 5, or kitchen tap dripping continuously."
                  className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-hidden"
                />
                <p className="text-xs text-slate-500 mt-1.5">
                  Clear notes help your Rendal City technician bring the right tools and spare parts.
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  Attach a Photo of the Issue (Optional)
                </label>
                <div
                  onClick={() => setSelectedPhoto(selectedPhoto ? null : 'attached')}
                  className="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center cursor-pointer hover:bg-slate-50 hover:border-emerald-400 transition-colors"
                >
                  {selectedPhoto ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                        <Check className="w-6 h-6 stroke-[2.5]" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-bold text-slate-900">issue_photo.jpg</p>
                        <p className="text-xs text-emerald-700 font-medium">Photo attached · Click to remove</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-1 text-slate-600">
                      <Upload className="w-5 h-5 text-slate-400" />
                      <span className="text-sm font-semibold text-slate-800">Click to attach a photo</span>
                      <span className="text-xs text-slate-500">Helps technician bring matching spare parts</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setStep(4)}
                  className="min-h-[46px] px-6 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>View Matching Professionals</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SKILL-MATCHED PROFESSIONALS */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    Verified Specialists for "{currentSkill?.name}"
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Filtered by verified skills and proximity to your address
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg tabular-nums">
                  {matchedPros.length} available
                </span>
              </div>

              {matchedPros.length === 0 ? (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-3">
                  <Sparkles className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900">Auto-Dispatch to Nearest Verified Specialist</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Repairo will automatically dispatch the nearest verified technician specializing in {currentSkill?.name} once you confirm.
                  </p>
                  <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-lg border border-emerald-200 tabular-nums">
                    Standard Upfront ₹{currentSkill?.baseCharge || 99} Visit Fee
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  {matchedPros.map((pro) => (
                    <div
                      key={pro.id}
                      onClick={() => setSelectedProId(pro.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        selectedProId === pro.id
                          ? 'border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600'
                          : 'border-slate-200 hover:border-emerald-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={pro.name} src={pro.avatar} size="lg" />
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="font-bold text-slate-900 text-base">{pro.name}</h5>
                              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                ✓ Verified
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                              {currentSkill?.name} Specialist · {pro.experienceYears} yrs exp
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-base font-extrabold text-emerald-700 tabular-nums">
                            ₹{pro.visitCharge}
                          </span>
                          <p className="text-xs text-slate-500">visit fee</p>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-100">
                        <TrustScoreBadge professional={pro} />
                      </div>

                      <div className="mt-2.5 flex items-center justify-between text-xs sm:text-sm text-slate-600 pt-1">
                        <span className="flex items-center gap-1.5 font-medium text-slate-700 tabular-nums">
                          <Clock className="w-4 h-4 text-emerald-600" />
                          ETA {pro.etaMinutes} min ({pro.distanceKm} km away)
                        </span>
                        <span className={`font-bold ${selectedProId === pro.id ? 'text-emerald-700' : 'text-slate-500'}`}>
                          {selectedProId === pro.id ? '✓ Selected' : 'Tap to Select'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 flex justify-between items-center">
                <button
                  onClick={() => setStep(3)}
                  className="min-h-[42px] px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="min-h-[46px] px-6 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Confirm</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: PRIORITY & CONFIRM BOOKING */}
          {step === 5 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
                  Select Dispatch Priority
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: 'emergency', label: 'Emergency', time: '15 min response', color: 'border-rose-200 text-rose-800 bg-rose-50/70' },
                    { id: 'urgent', label: 'Urgent', time: 'Within 1 hour', color: 'border-amber-200 text-amber-900 bg-amber-50/70' },
                    { id: 'normal', label: 'Normal', time: 'Today anytime', color: 'border-slate-200 text-slate-800 bg-white' },
                    { id: 'scheduled', label: 'Scheduled', time: 'Later date/time', color: 'border-slate-200 text-slate-800 bg-white' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPriority(p.id as ServicePriority)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        priority === p.id
                          ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600 text-emerald-950'
                          : `${p.color} hover:border-slate-300`
                      }`}
                    >
                      <p className="text-sm font-bold">{p.label}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{p.time}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Booking Summary Card */}
              <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5 text-sm">
                <p className="font-bold text-slate-500 text-xs uppercase tracking-wider">Order Summary</p>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Service:</span>
                  <span className="font-bold text-slate-900 text-right">{currentCategory.name} → {currentSkill?.name}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Technician:</span>
                  <span className="font-bold text-slate-900 text-right">
                    {matchedPros.find((p) => p.id === selectedProId)?.name || matchedPros[0]?.name || 'Next Available Specialist'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Address:</span>
                  <span className="text-slate-800 text-right">{user?.address || 'Main Road, Bazar Peth, Rendal City (416203)'}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-200 font-bold text-base text-slate-900">
                  <span>Visit / Inspection Fee</span>
                  <span className="tabular-nums text-emerald-700 font-extrabold">₹{currentSkill?.baseCharge || 99}</span>
                </div>
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-900">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  Protected by Repairo Guarantee. Zero advance payment required — pay after work is done.
                </span>
              </div>

              <div className="pt-2 flex justify-between items-center gap-3">
                <button
                  onClick={() => setStep(4)}
                  className="min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleConfirmBooking}
                  className="min-h-[48px] px-7 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  Confirm & Request Service
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
