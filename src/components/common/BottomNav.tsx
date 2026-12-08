import React from 'react';
import {
  Home,
  Grid,
  Clock,
  History,
  User,
  Briefcase,
  Layers,
  DollarSign,
  Award,
  LayoutDashboard,
  Users,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const {
    role,
    currentCustomerTab,
    setCurrentCustomerTab,
    currentProTab,
    setCurrentProTab,
    currentAdminTab,
    setCurrentAdminTab,
    activeBooking
  } = useApp();

  const btnClass = (isActive: boolean) =>
    `min-h-[48px] flex flex-col items-center justify-center transition-colors cursor-pointer ${
      isActive ? 'text-emerald-700 font-bold' : 'text-slate-500 hover:text-slate-800 font-medium'
    }`;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-sm">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-1">
        {role === 'customer' && (
          <>
            <button onClick={() => setCurrentCustomerTab('home')} className={btnClass(currentCustomerTab === 'home')}>
              <Home className="w-5 h-5" />
              <span className="text-[11px] mt-1">Home</span>
            </button>

            <button onClick={() => setCurrentCustomerTab('services')} className={btnClass(currentCustomerTab === 'services')}>
              <Grid className="w-5 h-5" />
              <span className="text-[11px] mt-1">Services</span>
            </button>

            <button onClick={() => setCurrentCustomerTab('bookings')} className={`relative ${btnClass(currentCustomerTab === 'bookings')}`}>
              <div className="relative">
                <Clock className="w-5 h-5" />
                {activeBooking && !['completed', 'cancelled'].includes(activeBooking.status) && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-2 ring-white animate-pulse" />
                )}
              </div>
              <span className="text-[11px] mt-1">Track</span>
            </button>

            <button onClick={() => setCurrentCustomerTab('history')} className={btnClass(currentCustomerTab === 'history')}>
              <History className="w-5 h-5" />
              <span className="text-[11px] mt-1">History</span>
            </button>

            <button onClick={() => setCurrentCustomerTab('profile')} className={btnClass(currentCustomerTab === 'profile')}>
              <User className="w-5 h-5" />
              <span className="text-[11px] mt-1">Profile</span>
            </button>
          </>
        )}

        {role === 'professional' && (
          <>
            <button onClick={() => setCurrentProTab('dashboard')} className={btnClass(currentProTab === 'dashboard')}>
              <Briefcase className="w-5 h-5" />
              <span className="text-[11px] mt-1">Home</span>
            </button>

            <button onClick={() => setCurrentProTab('requests')} className={btnClass(currentProTab === 'requests')}>
              <Layers className="w-5 h-5" />
              <span className="text-[11px] mt-1">Requests</span>
            </button>

            <button onClick={() => setCurrentProTab('active_job')} className={btnClass(currentProTab === 'active_job')}>
              <Clock className="w-5 h-5" />
              <span className="text-[11px] mt-1">Active Job</span>
            </button>

            <button onClick={() => setCurrentProTab('earnings')} className={btnClass(currentProTab === 'earnings')}>
              <DollarSign className="w-5 h-5" />
              <span className="text-[11px] mt-1">Earnings</span>
            </button>

            <button onClick={() => setCurrentProTab('reputation')} className={btnClass(currentProTab === 'reputation')}>
              <Award className="w-5 h-5" />
              <span className="text-[11px] mt-1">Badges</span>
            </button>
          </>
        )}

        {role === 'admin' && (
          <>
            <button onClick={() => setCurrentAdminTab('overview')} className={btnClass(currentAdminTab === 'overview')}>
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-[11px] mt-1">Overview</span>
            </button>

            <button onClick={() => setCurrentAdminTab('requests')} className={btnClass(currentAdminTab === 'requests')}>
              <Layers className="w-5 h-5" />
              <span className="text-[11px] mt-1">Requests</span>
            </button>

            <button onClick={() => setCurrentAdminTab('professionals')} className={btnClass(currentAdminTab === 'professionals')}>
              <Users className="w-5 h-5" />
              <span className="text-[11px] mt-1">Pros</span>
            </button>

            <button onClick={() => setCurrentAdminTab('complaints')} className={btnClass(currentAdminTab === 'complaints')}>
              <AlertCircle className="w-5 h-5" />
              <span className="text-[11px] mt-1">Disputes</span>
            </button>

            <button onClick={() => setCurrentAdminTab('analytics')} className={btnClass(currentAdminTab === 'analytics')}>
              <Award className="w-5 h-5" />
              <span className="text-[11px] mt-1">Stats</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
};
