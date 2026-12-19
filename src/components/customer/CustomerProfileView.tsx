import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Shield,
  Glasses,
  Globe,
  LogOut,
  CheckCircle2,
  Edit2,
  Save,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CustomerProfileView: React.FC = () => {
  const {
    seniorMode,
    setSeniorMode,
    language,
    setLanguage,
    loggedInRole,
    setRole,
    user,
    updateUserProfile,
    logout,
    setIsLoginModalOpen
  } = useApp();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.displayName || 'My Profile');
  const [editPhone, setEditPhone] = useState(user?.phoneNumber || '+91 98000 00000');
  const [editAddress, setEditAddress] = useState(user?.address || 'Rendal City, Maharashtra (416203)');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      displayName: editName.trim(),
      phoneNumber: editPhone.trim(),
      address: editAddress.trim()
    });
    setIsEditing(false);
  };

  const currentDisplayName = user?.displayName || editName || 'My Profile';
  const currentEmail = user?.email || (user ? 'Account Logged In' : 'Not signed in');
  const currentPhone = user?.phoneNumber || editPhone || '+91 98000 00000';
  const currentAddress = user?.address || editAddress || 'Rendal City, Maharashtra (416203)';

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-8 text-slate-900">
      {/* Profile Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={currentDisplayName}
              className="w-16 h-16 rounded-2xl object-cover border border-slate-200"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-800 font-extrabold text-2xl flex items-center justify-center shrink-0">
              {currentDisplayName.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900">
                {currentDisplayName}
              </h2>
              {user ? (
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Verified User
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-xs font-medium">
                  Guest
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-1">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{currentEmail}</span>
            </p>
            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-0.5">
              <Phone className="w-4 h-4 text-slate-400" />
              <span>{currentPhone}</span>
            </p>
            <p className="text-sm text-slate-600 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span>{currentAddress}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => {
              setEditName(currentDisplayName);
              setEditPhone(currentPhone);
              setEditAddress(currentAddress);
              setIsEditing(true);
            }}
            className="min-h-[40px] px-3.5 py-1.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit2 className="w-4 h-4 text-emerald-600" />
            <span>Edit</span>
          </button>

          {user ? (
            <button
              onClick={logout}
              className="min-h-[40px] px-3.5 py-1.5 border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="min-h-[40px] px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-700 text-sm font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>

      {/* Edit Profile Form */}
      {isEditing && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="font-bold text-slate-900 text-base">Update Contact & Service Address</h3>
            <button
              onClick={() => setIsEditing(false)}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">Your Full Name</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">Phone Number</label>
              <input
                type="tel"
                required
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-800 mb-1.5">Service Address (Rendal City)</label>
              <input
                type="text"
                required
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="min-h-[42px] px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 bg-emerald-600 text-white hover:bg-emerald-700 font-bold rounded-xl text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Preferences Section */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
        {/* Senior Mode Setting */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
              <Glasses className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm sm:text-base">Senior Citizens Mode</p>
              <p className="text-slate-600 text-xs sm:text-sm">Enlarges text, simplifies menus, and activates voice help</p>
            </div>
          </div>
          <button
            onClick={() => setSeniorMode(!seniorMode)}
            className={`min-h-[40px] px-4 py-1.5 rounded-xl font-bold text-xs sm:text-sm transition-colors cursor-pointer shrink-0 ${
              seniorMode
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : 'bg-slate-100 border border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {seniorMode ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        {/* Language Selection */}
        <div className="p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm sm:text-base">App Language</p>
              <p className="text-slate-600 text-xs sm:text-sm">English, हिन्दी, and मराठी available</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(['en', 'hi', 'mr'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                  language === l ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Safety & Trust Policy */}
        <div className="p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm sm:text-base">Repairo Trust & Security Guarantee</p>
              <p className="text-slate-600 text-xs sm:text-sm">All professionals are background & police verified</p>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 shrink-0">
            Active
          </span>
        </div>
      </div>

      {/* Switch Account / Partner info */}
      {loggedInRole === 'admin' ? (
        <div className="p-5 bg-white rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-bold text-slate-900 text-sm sm:text-base">Team SAS Preview Mode</p>
            <p className="text-slate-600 text-xs sm:text-sm">Switch to Professional Partner Console</p>
          </div>
          <button
            onClick={() => setRole('professional')}
            className="min-h-[42px] px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl text-sm hover:bg-emerald-700 transition-colors cursor-pointer shrink-0"
          >
            Partner Console
          </button>
        </div>
      ) : (
        <div className="p-5 bg-white rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-bold text-slate-900 text-sm sm:text-base">Want to sign in with a different role?</p>
            <p className="text-slate-600 text-xs sm:text-sm">Sign out to log in as a Professional Partner or another account</p>
          </div>
          <button
            onClick={logout}
            className="min-h-[42px] px-4 py-2 bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300 font-bold rounded-xl text-sm transition-colors cursor-pointer shrink-0"
          >
            Sign Out & Switch
          </button>
        </div>
      )}
    </div>
  );
};
