import React, { useState, useEffect } from 'react';
import {
  Power,
  Clock,
  DollarSign,
  Star,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Wrench,
  UserPlus,
  Check,
  ShieldAlert,
  Edit2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { StatusBadge } from '../common/StatusBadge';
import { Avatar } from '../common/Avatar';

export const ProfessionalDashboard: React.FC = () => {
  const {
    setCurrentProTab,
    activeBooking,
    setActiveBooking,
    user,
    loggedInRole,
    professionals: allPros,
    bookings: realBookings
  } = useApp();

  const isTeamSas = loggedInRole === 'admin';
  const categories = repairoService.getCategories();

  // Match strictly to logged-in Professional account (by userId or email)
  const matchedOwnPro = user
    ? allPros.find((p) => {
        if (p.userId && p.userId === user.uid) return true;
        if (user.email && p.email && p.email.trim().toLowerCase() === user.email.trim().toLowerCase()) return true;
        return false;
      })
    : undefined;

  const [selectedProId, setSelectedProId] = useState<string>(matchedOwnPro?.id || (isTeamSas ? allPros[0]?.id || '' : ''));
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [isAddingPartner, setIsAddingPartner] = useState<boolean>(false);

  const currentPro = isTeamSas
    ? allPros.find((p) => p.id === selectedProId) || allPros[0]
    : matchedOwnPro;

  // Keep selectedProId synced if Team SAS adds/switches partners
  useEffect(() => {
    if (isTeamSas && !selectedProId && allPros[0]?.id) {
      setSelectedProId(allPros[0].id);
    } else if (!isTeamSas && matchedOwnPro?.id) {
      setSelectedProId(matchedOwnPro.id);
    }
  }, [isTeamSas, allPros, matchedOwnPro?.id, selectedProId]);

  // Onboarding / Edit Profile Form State
  const [regName, setRegName] = useState(currentPro?.name || user?.displayName || '');
  const [regPhone, setRegPhone] = useState(currentPro?.phone || user?.phoneNumber || '');
  const [regCategory, setRegCategory] = useState(currentPro?.primaryCategory || 'electrical');
  const [regArea, setRegArea] = useState(currentPro?.liveLocation?.address || user?.address || 'Rendal City, Maharashtra (416203)');
  const [regExp, setRegExp] = useState<number>(currentPro?.experienceYears || 3);
  const [regVisitFee, setRegVisitFee] = useState<number>(currentPro?.visitCharge || 99);

  const selectedCatObj = categories.find((c) => c.id === regCategory) || categories[0];
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    currentPro?.specializedSkills?.length
      ? currentPro.specializedSkills
      : selectedCatObj?.skills.map((s) => s.id) || ['fan_repair', 'wiring_repair']
  );

  // Sync form defaults when opening onboarding or switching user
  useEffect(() => {
    if (!isEditingProfile && !isAddingPartner && !currentPro) {
      setRegName(user?.displayName || '');
      setRegPhone(user?.phoneNumber || '');
      setRegArea(user?.address || 'Rendal City, Maharashtra (416203)');
    }
  }, [user, currentPro, isEditingProfile, isAddingPartner]);

  const openEditForm = () => {
    if (!currentPro) return;
    setRegName(currentPro.name);
    setRegPhone(currentPro.phone);
    setRegCategory(currentPro.primaryCategory);
    setRegArea(currentPro.liveLocation?.address || user?.address || 'Rendal City, Maharashtra (416203)');
    setRegExp(currentPro.experienceYears || 3);
    setRegVisitFee(currentPro.visitCharge || 99);
    const cat = categories.find((c) => c.id === currentPro.primaryCategory) || categories[0];
    setSelectedSkills(
      currentPro.specializedSkills?.length
        ? currentPro.specializedSkills
        : cat.skills.map((s) => s.id)
    );
    setIsEditingProfile(true);
  };

  const isAvailable = currentPro?.status === 'available';

  const handleToggleAvailability = () => {
    if (!currentPro || !currentPro.isVerified) return;
    const nextStatus = isAvailable ? 'offline' : 'available';
    repairoService.setProfessionalAvailability(currentPro.id, nextStatus);
  };

  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) return;

    const skillsToSave =
      selectedSkills.length > 0 ? selectedSkills : [selectedCatObj.skills[0]?.id || 'fan_repair'];

    if (isEditingProfile && currentPro) {
      repairoService.updateProfessionalProfile(currentPro.id, {
        name: regName.trim(),
        phone: regPhone.trim() || '+91 98000 00000',
        primaryCategory: regCategory,
        specializedSkills: skillsToSave,
        experienceYears: regExp,
        visitCharge: regVisitFee,
        bio: `${selectedCatObj.name} specialist based in ${regArea.trim() || 'Rendal City'}.`,
        liveLocation: {
          lat: 16.6524,
          lng: 74.4175,
          address: regArea.trim() || 'Rendal City, Maharashtra (416203)'
        }
      });
      setIsEditingProfile(false);
      return;
    }

    const emailToSave = isAddingPartner
      ? `${regName.trim().toLowerCase().replace(/\s+/g, '.')}@repairo.in`
      : user?.email || `${regName.trim().toLowerCase().replace(/\s+/g, '.')}@repairo.in`;

    const newPro = repairoService.registerProfessional({
      userId: isAddingPartner ? undefined : user?.uid,
      name: regName.trim(),
      avatar: user?.photoURL || '',
      phone: regPhone.trim() || '+91 98000 00000',
      email: emailToSave,
      // Option 3: Self-onboarding partners start as Pending Verification until Team SAS approves
      isVerified: isTeamSas,
      status: 'available',
      primaryCategory: regCategory,
      specializedSkills: skillsToSave,
      distanceKm: 1.5,
      etaMinutes: 15,
      visitCharge: regVisitFee,
      experienceYears: regExp,
      bio: `${selectedCatObj.name} specialist based in ${regArea.trim() || 'Rendal City'}.`,
      kycDocuments: [
        {
          type: 'Aadhaar Card',
          status: isTeamSas ? 'verified' : 'pending',
          documentNumber: isTeamSas ? 'Verified' : 'Submitted for Review'
        }
      ],
      liveLocation: {
        lat: 16.6524,
        lng: 74.4175,
        address: regArea.trim() || 'Rendal City, Maharashtra (416203)'
      }
    });

    setSelectedProId(newPro.id);
    setIsAddingPartner(false);
    setIsEditingProfile(false);
  };

  // Incoming requests matching this verified partner's trade or assigned directly to them
  const pendingRequests = currentPro?.isVerified
    ? realBookings.filter((b) => {
        if (['completed', 'cancelled'].includes(b.status)) return false;
        const isAssignedToMe = b.professionalId === currentPro.id;
        const isOpenAndMatching =
          !b.professionalId &&
          (b.categoryId === currentPro.primaryCategory ||
            currentPro.specializedSkills.includes(b.skillId));
        return isAssignedToMe || isOpenAndMatching;
      })
    : [];

  const myActiveJob =
    activeBooking &&
    currentPro &&
    activeBooking.professionalId === currentPro.id &&
    !['completed', 'cancelled'].includes(activeBooking.status)
      ? activeBooking
      : pendingRequests.find((b) => b.professionalId === currentPro?.id);

  // 1-Step Trade & Skills Onboarding (or Edit Form)
  if (!currentPro || isEditingProfile || isAddingPartner) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-8 text-slate-900">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3.5 pb-4 border-b border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {isEditingProfile
                  ? 'Update Your Trade & Skills'
                  : 'Complete Partner Onboarding'}
              </h2>
              <p className="text-sm text-slate-600">
                {isTeamSas
                  ? 'Onboard a verified partner directly into Rendal City live dispatch'
                  : 'Choose your trade, skills, and Rendal City area. Team SAS will verify your profile so customers can book you.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSavePartner} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+91 98220 XXXXX"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Primary Trade / Category</label>
                <select
                  value={regCategory}
                  onChange={(e) => {
                    setRegCategory(e.target.value);
                    const cat = categories.find((c) => c.id === e.target.value);
                    if (cat) setSelectedSkills(cat.skills.map((s) => s.id));
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Service Area / Locality</label>
                <input
                  type="text"
                  required
                  value={regArea}
                  onChange={(e) => setRegArea(e.target.value)}
                  placeholder="e.g. Bazar Peth, Shivaji Chowk, Rendal City"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Years of Experience</label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={regExp}
                  onChange={(e) => setRegExp(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 mb-1.5">Visit / Inspection Fee (₹)</label>
                <input
                  type="number"
                  min={49}
                  max={999}
                  value={regVisitFee}
                  onChange={(e) => setRegVisitFee(Math.max(49, Number(e.target.value) || 99))}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-800 mb-2">
                Select Your Sub-Skills in {selectedCatObj.name}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                {selectedCatObj.skills.map((skill) => {
                  const checked = selectedSkills.includes(skill.id);
                  return (
                    <label
                      key={skill.id}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-colors text-sm ${
                        checked
                          ? 'bg-emerald-50 font-bold text-emerald-900 border border-emerald-300'
                          : 'text-slate-700 hover:bg-white border border-transparent'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedSkills([...selectedSkills, skill.id]);
                          } else {
                            setSelectedSkills(selectedSkills.filter((s) => s !== skill.id));
                          }
                        }}
                        className="rounded border-slate-400 text-emerald-600 focus:ring-emerald-600"
                      />
                      <span>{skill.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              {(isEditingProfile || (isAddingPartner && allPros.length > 0)) && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingProfile(false);
                    setIsAddingPartner(false);
                  }}
                  className="min-h-[44px] px-4 text-sm text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="w-full sm:w-auto ml-auto min-h-[48px] px-6 py-2.5 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>
                  {isEditingProfile
                    ? 'Save Profile Updates'
                    : isTeamSas
                    ? 'Register & Verify Partner'
                    : 'Submit for Team SAS Verification'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-8 text-slate-900">
      {/* Top Header & Duty Status Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-3.5">
          <Avatar name={currentPro.name} src={currentPro.avatar} size="xl" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-extrabold text-slate-900">{currentPro.name}</h1>
              {currentPro.isVerified ? (
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                  ✓ Verified Partner
                </span>
              ) : (
                <span className="text-xs font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-300">
                  Pending Verification
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 mt-0.5">
              {currentPro.bio || `${currentPro.primaryCategory.toUpperCase()} Specialist · Rendal City`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {isTeamSas && allPros.length > 1 && (
            <select
              value={currentPro.id}
              onChange={(e) => setSelectedProId(e.target.value)}
              className="min-h-[42px] text-sm border border-slate-300 rounded-xl px-3 py-2 font-semibold bg-white text-slate-800 outline-none"
            >
              {allPros.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.primaryCategory}){p.isVerified ? '' : ' — Pending'}
                </option>
              ))}
            </select>
          )}

          <button
            onClick={openEditForm}
            className="min-h-[42px] px-3.5 py-2 border border-slate-300 hover:bg-slate-50 bg-white text-slate-800 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit2 className="w-4 h-4 text-emerald-600" />
            <span>Edit Skills</span>
          </button>

          {isTeamSas && (
            <button
              onClick={() => setIsAddingPartner(true)}
              className="min-h-[42px] px-3.5 py-2 border border-slate-300 hover:bg-slate-50 bg-white text-slate-800 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-emerald-600" />
              <span>Add Partner</span>
            </button>
          )}

          {/* Sunlight-readable Online / Offline Switch */}
          <button
            onClick={handleToggleAvailability}
            disabled={!currentPro.isVerified}
            className={`min-h-[42px] px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors ${
              !currentPro.isVerified
                ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                : isAvailable
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300 cursor-pointer'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>
              {!currentPro.isVerified
                ? 'Awaiting Approval'
                : isAvailable
                ? 'Online (On Duty)'
                : 'Offline'}
            </span>
          </button>
        </div>
      </div>

      {/* OPTION 3 VERIFICATION GATE BANNER */}
      {!currentPro.isVerified && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-300 text-amber-800 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg font-extrabold text-amber-950">
                Profile Submitted — Waiting for Team SAS Verification
              </h2>
              <p className="text-sm text-amber-900 leading-relaxed">
                Your profile is synced in real time to Team SAS for KYC review. Until Team SAS clicks <strong>Verify</strong>, you remain hidden from the Customer app. The moment you are verified, this screen unlocks automatically and customers can book you immediately.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-1">
            <div className="p-3.5 bg-white rounded-xl border border-amber-200">
              <p className="text-xs font-semibold text-slate-500">Trade & Skills</p>
              <p className="font-bold text-slate-900 capitalize mt-0.5">
                {currentPro.primaryCategory.replace('_', ' ')} ({currentPro.specializedSkills.length} skills)
              </p>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-amber-200">
              <p className="text-xs font-semibold text-slate-500">Service Area</p>
              <p className="font-bold text-slate-900 mt-0.5">
                {currentPro.liveLocation?.address || 'Rendal City, Maharashtra (416203)'}
              </p>
            </div>
            <div className="p-3.5 bg-white rounded-xl border border-amber-200">
              <p className="text-xs font-semibold text-slate-500">Contact Phone</p>
              <p className="font-bold text-slate-900 font-mono mt-0.5">{currentPro.phone}</p>
            </div>
          </div>
        </div>
      )}

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs sm:text-sm font-semibold">Today's Earnings</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            ₹{currentPro.totalEarningsToday}
          </p>
          <span className="text-xs text-emerald-700 font-semibold">Real-time tally</span>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs sm:text-sm font-semibold">Customer Rating</span>
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {currentPro.rating} / 5.0
          </p>
          <span className="text-xs text-slate-500 font-medium">{currentPro.totalReviews} verified reviews</span>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs sm:text-sm font-semibold">On-Time Arrival</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {currentPro.onTimePercentage}%
          </p>
          <span className="text-xs text-emerald-700 font-semibold">Target ≥ 90%</span>
        </div>

        <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-xs sm:text-sm font-semibold">Jobs Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">
            {currentPro.jobsCompleted}
          </p>
          <span className="text-xs text-slate-500 font-medium">Recorded jobs</span>
        </div>
      </div>

      {/* ACTIVE JOB CARD (only when verified) */}
      {currentPro.isVerified && myActiveJob && (
        <div className="bg-white rounded-2xl border-2 border-emerald-300 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-600 animate-ping shrink-0" />
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Active Service · #{myActiveJob.id}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {myActiveJob.categoryName} ({myActiveJob.skillName})
                </h3>
              </div>
            </div>
            <StatusBadge status={myActiveJob.status} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <p className="text-slate-500 text-xs font-semibold">Customer & Address</p>
              <p className="font-bold text-slate-900">{myActiveJob.customerName}</p>
              <p className="text-slate-700 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{myActiveJob.customerAddress}</span>
              </p>
              <p className="text-slate-600 pt-1 font-mono text-xs">Phone: {myActiveJob.customerPhone}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <p className="text-slate-500 text-xs font-semibold">Problem Description</p>
              <p className="text-slate-800 font-medium italic">
                "{myActiveJob.problemDescription}"
              </p>
              <p className="text-xs text-emerald-700 pt-1.5 font-bold tabular-nums">
                Base Visit Fee: ₹{myActiveJob.visitCharge}
              </p>
            </div>
          </div>

          <div className="pt-1 flex justify-end">
            <button
              onClick={() => {
                setActiveBooking(myActiveJob);
                setCurrentProTab('active_job');
              }}
              className="min-h-[46px] px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Open Execution Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* REAL-TIME INCOMING REQUESTS FEED (verified partners only) */}
      {currentPro.isVerified && !myActiveJob && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full ${isAvailable ? 'bg-emerald-600 animate-pulse' : 'bg-slate-400'}`} />
              <h3 className="text-base font-extrabold text-slate-900">
                Real-Time Service Requests
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 tabular-nums">
              {pendingRequests.length} Waiting
            </span>
          </div>

          {pendingRequests.length === 0 ? (
            <div className="py-10 text-center text-slate-500 space-y-2">
              <Clock className="w-9 h-9 mx-auto text-slate-400" />
              <p className="text-base font-bold text-slate-800">
                {isAvailable ? 'Waiting for Real-Time Requests in Rendal City' : 'You are currently Offline'}
              </p>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                {isAvailable
                  ? 'New customer requests matching your skills will appear here in real time.'
                  : 'Switch your status to Online above to start receiving incoming jobs.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {pendingRequests.map((req) => (
                <div key={req.id} className="p-4 sm:p-5 bg-slate-50 rounded-2xl space-y-3 border border-slate-200 text-sm">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-slate-900">#{req.id} · {req.categoryName}</span>
                        <StatusBadge status={req.status} />
                      </div>
                      <p className="text-slate-600 mt-1 flex items-center gap-1.5 text-xs sm:text-sm">
                        <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{req.customerAddress} ({req.customerName})</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-base font-extrabold text-emerald-700 tabular-nums">₹{req.visitCharge}</span>
                      <p className="text-xs text-slate-500">visit fee</p>
                    </div>
                  </div>

                  <p className="text-slate-700 bg-white p-3 rounded-xl border border-slate-200 italic">
                    "{req.problemDescription}"
                  </p>

                  <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                    <button
                      onClick={() => repairoService.triggerAutoReassignment(req.id)}
                      className="min-h-[42px] px-4 py-2 border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 rounded-xl text-sm font-semibold cursor-pointer"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => {
                        repairoService.assignBookingToProfessional(req.id, currentPro);
                        const updated = repairoService.getBookingById(req.id);
                        setActiveBooking(updated || req);
                        setCurrentProTab('active_job');
                      }}
                      className="min-h-[42px] px-5 py-2 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                      Accept Job & Navigate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
