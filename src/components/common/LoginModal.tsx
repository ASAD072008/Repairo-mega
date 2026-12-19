import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Mail,
  User as UserIcon,
  Phone as PhoneIcon,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Zap,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export const LoginModal: React.FC = () => {
  const { isLoginModalOpen, setIsLoginModalOpen, loginWithGoogle, loginWithAccount, user } = useApp();

  // Step 1: Must explicitly choose role (null until chosen)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isUnauthorizedDomain, setIsUnauthorizedDomain] = useState(false);
  const [currentDomain, setCurrentDomain] = useState<string>(() => {
    return typeof window !== 'undefined' ? window.location.hostname : '';
  });
  const [copied, setCopied] = useState(false);

  // Clean empty inputs - NO prefilled values or account suggestions
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [addressInput, setAddressInput] = useState('');
  const [emailSubmitting, setEmailSubmitting] = useState(false);

  // Always reset to Step 1 (Role Selection) and empty fields when modal opens while logged out
  useEffect(() => {
    if (isLoginModalOpen && !user) {
      setSelectedRole(null);
      setErrorMessage(null);
      setIsUnauthorizedDomain(false);
      setEmailInput('');
      setNameInput('');
      setPhoneInput('');
      setAddressInput('');
    }
  }, [isLoginModalOpen, user]);

  if (!isLoginModalOpen) return null;

  const handleGoogleLogin = async () => {
    if (!selectedRole) return;
    setLoading(true);
    setErrorMessage(null);
    setIsUnauthorizedDomain(false);
    try {
      const res = await loginWithGoogle(selectedRole);
      if (!res.success) {
        if (res.isUnauthorizedDomain) {
          setIsUnauthorizedDomain(true);
          setCurrentDomain(res.domain || window.location.hostname);
          setErrorMessage(
            `Domain "${res.domain || window.location.hostname}" is not authorized in Firebase. You can add it in your Firebase Console or continue below using your email.`
          );
        } else if (res.error) {
          setErrorMessage(res.error);
        }
      }
    } catch (err: any) {
      const msg = err?.message || 'Google sign-in was interrupted.';
      setErrorMessage(msg);
      if (err?.code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        setIsUnauthorizedDomain(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(currentDomain);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole || !emailInput.trim()) return;
    setEmailSubmitting(true);
    try {
      loginWithAccount(
        emailInput.trim(),
        nameInput.trim() || undefined,
        phoneInput.trim() || undefined,
        addressInput.trim() || undefined,
        selectedRole
      );
    } finally {
      setEmailSubmitting(false);
    }
  };

  const getRoleDisplayName = (r: UserRole) => {
    if (r === 'customer') return 'Customer';
    if (r === 'professional') return 'Professional';
    return 'Team SAS';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden text-slate-900 my-8"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-xs shrink-0">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900 flex flex-wrap items-center gap-2">
                <span>{selectedRole ? `Sign in as ${getRoleDisplayName(selectedRole)}` : 'Welcome to Repairo'}</span>
                <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {selectedRole ? 'Step 2 of 2' : 'Step 1 of 2'}
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {selectedRole
                  ? `You will be taken directly to the ${getRoleDisplayName(selectedRole)} panel`
                  : 'First, select your role to open your dedicated panel'}
              </p>
            </div>
          </div>

          {/* Only allow closing modal if user is already signed in */}
          {user && (
            <button
              onClick={() => setIsLoginModalOpen(false)}
              className="w-9 h-9 rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
          {/* STEP 1: MANDATORY ROLE SELECTION */}
          {!selectedRole ? (
            <div className="space-y-4">
              <p className="text-sm font-bold text-slate-800">
                Who are you logging in as?
              </p>

              <div className="space-y-3">
                {/* Role 1: Customer */}
                <button
                  type="button"
                  onClick={() => setSelectedRole('customer')}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 bg-white text-left flex items-center justify-between gap-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800">
                        Customer
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Book verified home services, track technicians live, and view invoices
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </button>

                {/* Role 2: Professionals */}
                <button
                  type="button"
                  onClick={() => setSelectedRole('professional')}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 bg-white text-left flex items-center justify-between gap-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800">
                        Professionals (Partners)
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Accept nearby Rendal City jobs, manage active work, and track daily payouts
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </button>

                {/* Role 3: Team SAS */}
                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/40 bg-white text-left flex items-center justify-between gap-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-800">
                        Team SAS (Admin)
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                        Manage live dispatches, verify technicians, and oversee all panels
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                </button>
              </div>

              <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-700">
                <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Each role opens its own dedicated workspace for clarity and security</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Upfront ₹99 visit fee, verified Rendal City partners, and live tracking</span>
                </div>
              </div>
            </div>
          ) : (
            /* STEP 2: SIGN-IN FORM FOR SELECTED ROLE */
            <div className="space-y-5">
              {/* Selected Role Header + Change Role Button */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {selectedRole === 'customer' && <UserCheck className="w-5 h-5 text-emerald-700 shrink-0" />}
                  {selectedRole === 'professional' && <Briefcase className="w-5 h-5 text-emerald-700 shrink-0" />}
                  {selectedRole === 'admin' && <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />}
                  <div>
                    <p className="text-sm font-extrabold text-emerald-950">
                      {getRoleDisplayName(selectedRole)} Login
                    </p>
                    <p className="text-xs text-emerald-800">
                      {selectedRole === 'customer' && 'Opens Customer Panel only'}
                      {selectedRole === 'professional' && 'Opens Professional Partner Panel only'}
                      {selectedRole === 'admin' && 'Opens Team SAS Command Center'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole(null);
                    setErrorMessage(null);
                    setIsUnauthorizedDomain(false);
                  }}
                  className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Change Role</span>
                </button>
              </div>

              {/* Firebase Unauthorized Domain Notice */}
              {isUnauthorizedDomain && (
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 text-xs text-amber-900 space-y-2.5">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-amber-900">Google Sign-In Domain Notice</p>
                      <p className="text-amber-800 mt-0.5 leading-relaxed">
                        Google Popup Sign-In requires this domain in Firebase Console. You can add it or sign in immediately using the email form below.
                      </p>
                    </div>
                  </div>

                  <div className="p-2.5 bg-white rounded-xl border border-amber-200 flex items-center justify-between gap-2">
                    <div className="truncate font-mono text-xs text-slate-800 select-all font-semibold">
                      {currentDomain}
                    </div>
                    <button
                      onClick={handleCopyDomain}
                      className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold text-xs flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1 text-xs text-amber-800">
                    <span>Add under Firebase &gt; Auth &gt; Settings &gt; Authorized domains</span>
                    <a
                      href="https://console.firebase.google.com/project/repairo-g30/authentication/settings"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-800 underline shrink-0"
                    >
                      <span>Firebase Console</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* General Error Notice */}
              {errorMessage && !isUnauthorizedDomain && (
                <div className="p-3.5 bg-rose-50 rounded-xl border border-rose-200 flex items-start gap-2.5 text-xs sm:text-sm text-rose-800">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-rose-900">Sign-In Notice</p>
                    <p className="mt-0.5">{errorMessage}</p>
                  </div>
                </div>
              )}

              {/* Google Sign-in Section */}
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full min-h-[48px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm flex items-center justify-center gap-3 transition-colors shadow-xs disabled:opacity-60 cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.87c2.27-2.09 3.675-5.17 3.675-9.15z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.05c-1.08.72-2.45 1.16-4.06 1.16-3.13 0-5.78-2.11-6.73-4.96H1.26v3.15C3.25 21.36 7.35 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.24c-.25-.74-.39-1.53-.39-2.24s.14-1.5.39-2.24V6.61H1.26C.46 8.21 0 10.04 0 12s.46 3.79 1.26 5.39l4.01-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.25 2.64 1.26 6.61l4.01 3.15c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span>{loading ? 'Connecting with Google...' : `Continue with Google as ${getRoleDisplayName(selectedRole)}`}</span>
              </button>

              {/* Divider */}
              <div className="relative flex items-center justify-center">
                <div className="border-t border-slate-200 w-full" />
                <span className="bg-white px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0">
                  Or sign in with email
                </span>
                <div className="border-t border-slate-200 w-full" />
              </div>

              {/* Direct Account Form - STRICTLY EMPTY FIELDS */}
              <form onSubmit={handleEmailSubmit} autoComplete="off" className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Email Address <span className="text-emerald-600">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck="false"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all font-medium text-slate-900 bg-white placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck="false"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all font-medium text-slate-900 bg-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <PhoneIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck="false"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all font-medium text-slate-900 bg-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    Location / Address (Rendal City)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck="false"
                      data-lpignore="true"
                      data-1p-ignore="true"
                      value={addressInput}
                      onChange={(e) => setAddressInput(e.target.value)}
                      placeholder="Enter your area or ward in Rendal City"
                      className="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 outline-none transition-all font-medium text-slate-900 bg-white placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={emailSubmitting || !emailInput.trim()}
                  className="w-full min-h-[48px] px-4 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 shadow-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <span>Enter {getRoleDisplayName(selectedRole)} Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
          Secured by Repairo Live Sync
        </div>
      </div>
    </div>
  );
};
