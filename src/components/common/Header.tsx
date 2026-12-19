import React, { useState } from 'react';
import {
  Bell,
  Glasses,
  Globe,
  UserCheck,
  Briefcase,
  ShieldCheck,
  ChevronDown,
  LogOut,
  User,
  Zap,
  AlertTriangle,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';

export const Header: React.FC = () => {
  const {
    role,
    loggedInRole,
    setRole,
    language,
    setLanguage,
    seniorMode,
    setSeniorMode,
    user,
    logout,
    setIsLoginModalOpen,
    setCurrentCustomerTab,
    setCurrentView,
    notifications,
    syncError,
    clearSyncError
  } = useApp();

  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const isTeamSas = loggedInRole === 'admin';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setCurrentView('landing')}
            className="flex items-center gap-2.5 text-left group focus-visible:outline-hidden cursor-pointer whitespace-nowrap"
            title="View Repairo Landing Page"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-extrabold text-lg shadow-xs group-hover:bg-emerald-700 transition-colors shrink-0">
              <Zap className="w-5 h-5 fill-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 block leading-tight">
                Repairo<span className="text-emerald-600">.</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Rendal City Home Services
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Landing Page Link + Role Indicator (Team SAS gets View Switcher; Customers & Pros are locked) */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentView('landing')}
            className="hidden md:inline-flex min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/50 transition-colors items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            title="Return to Landing Page"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>Landing Page</span>
          </button>

          {isTeamSas ? (
            /* Team SAS Only: Panel Switcher to inspect Customer, Professional, or Team SAS */
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setRole('customer')}
                className={`min-h-[34px] px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  role === 'customer'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Customer</span>
              </button>
              <button
                onClick={() => setRole('professional')}
                className={`min-h-[34px] px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  role === 'professional'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Professional</span>
              </button>
              <button
                onClick={() => setRole('admin')}
                className={`min-h-[34px] px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  role === 'admin'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Team SAS</span>
              </button>
            </div>
          ) : (
            /* Locked Role Indicator for Customer & Professional */
            <div className="inline-flex items-center gap-2 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold whitespace-nowrap">
              {role === 'professional' ? (
                <>
                  <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Partner Console</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Customer Portal</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Actions (Senior Mode for Customer, Language, Notifications, Profile) */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Senior Mode Toggle (Customer Panel Only) */}
          {role === 'customer' && (
            <button
              onClick={() => setSeniorMode(!seniorMode)}
              aria-label="Toggle Senior Accessibility Mode"
              title="Senior Mode: Larger text & simplified buttons"
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                seniorMode
                  ? 'bg-amber-50 border-amber-400 text-amber-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <Glasses className={`w-4 h-4 ${seniorMode ? 'text-amber-700' : 'text-slate-500'}`} />
              <span className="hidden sm:inline">
                {seniorMode ? 'Senior: ON' : 'Senior Mode'}
              </span>
            </button>
          )}

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="min-h-[40px] px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span className="uppercase font-bold">{language}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {isLangDropdownOpen && (
              <div
                className="absolute right-0 mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-slate-200 p-1.5 z-50 text-xs"
                onMouseLeave={() => setIsLangDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    setLanguage('en');
                    setIsLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer ${
                    language === 'en' ? 'bg-emerald-50 font-bold text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>English</span>
                  <span className="text-[11px] text-slate-400">EN</span>
                </button>
                <button
                  onClick={() => {
                    setLanguage('hi');
                    setIsLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer ${
                    language === 'hi' ? 'bg-emerald-50 font-bold text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>हिन्दी</span>
                  <span className="text-[11px] text-slate-400">HI</span>
                </button>
                <button
                  onClick={() => {
                    setLanguage('mr');
                    setIsLangDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer ${
                    language === 'mr' ? 'bg-emerald-50 font-bold text-emerald-800' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>मराठी</span>
                  <span className="text-[11px] text-slate-400">MR</span>
                </button>
              </div>
            )}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => {
                setIsNotifDropdownOpen(!isNotifDropdownOpen);
                if (!isNotifDropdownOpen) {
                  repairoService.markNotificationsRead();
                }
              }}
              className="min-h-[40px] min-w-[40px] flex items-center justify-center p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors relative cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-600 rounded-full ring-2 ring-white" />
              )}
            </button>

            {isNotifDropdownOpen && (
              <div
                className="absolute right-0 mt-1.5 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 text-xs"
                onMouseLeave={() => setIsNotifDropdownOpen(false)}
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 mb-2">
                  <span className="font-bold text-sm text-slate-900">Notifications</span>
                  <span className="text-xs text-slate-500">{notifications.length} updates</span>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-center py-4 text-slate-500">No new notifications</p>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-3 rounded-xl border text-left transition-colors ${
                          item.type === 'warning'
                            ? 'bg-amber-50 border-amber-200 text-amber-900'
                            : item.type === 'success'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold gap-2">
                          <span>{item.title}</span>
                          <span className="text-[11px] text-slate-500 font-normal shrink-0">{item.timestamp}</span>
                        </div>
                        <p className="text-xs mt-1 text-slate-600 leading-relaxed">
                          {item.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Sign In Button */}
          {!user ? (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="min-h-[40px] px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-colors shadow-xs cursor-pointer whitespace-nowrap"
              aria-label="Sign in"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              <span>Sign In</span>
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="min-h-[40px] px-2.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
                aria-label="User Account Menu"
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'User'}
                    className="w-6 h-6 rounded-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center border border-emerald-200">
                    {(user.displayName || 'U')[0].toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-bold text-slate-800 max-w-[110px] truncate hidden sm:inline">
                  {user.displayName || 'Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isUserMenuOpen && (
                <div
                  className="absolute right-0 mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 text-xs"
                  onMouseLeave={() => setIsUserMenuOpen(false)}
                >
                  <div className="p-3 bg-slate-50 rounded-xl mb-1.5 border border-slate-200">
                    <p className="font-bold text-sm text-slate-900 truncate">
                      {user.displayName || 'Repairo User'}
                    </p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {user.email || 'Verified Account'}
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Verified Session</span>
                    </div>
                  </div>

                  {role === 'customer' && (
                    <button
                      onClick={() => {
                        setCurrentCustomerTab('profile');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 hover:bg-slate-50 rounded-lg flex items-center gap-2 text-slate-700 font-medium transition-colors cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      <span>Profile & Safety</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 hover:bg-rose-50 text-rose-700 rounded-lg flex items-center gap-2 transition-colors font-semibold cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-rose-600" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Dismissible Firebase Sync Error Alert (shown only when a read/write fails) */}
      {syncError && (
        <div className="bg-rose-50 border-t border-rose-200 px-4 py-2.5 text-xs sm:text-sm text-rose-900">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="font-medium">{syncError}</span>
            </div>
            <button
              onClick={clearSyncError}
              className="p-1 rounded-lg hover:bg-rose-100 text-rose-700 cursor-pointer shrink-0"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
