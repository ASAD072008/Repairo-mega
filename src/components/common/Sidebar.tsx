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
  AlertCircle,
  FolderTree,
  BarChart3
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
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

  const itemClass = (isActive: boolean) =>
    `w-full min-h-[42px] flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
      isActive
        ? 'bg-emerald-600 text-white shadow-xs'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col justify-between p-4 sticky top-16 h-[calc(100vh-4rem)] text-slate-900 shrink-0">
      {/* Navigation Links */}
      <div className="space-y-6">
        <div>
          <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
            {role === 'customer' ? 'Customer Portal' : role === 'professional' ? 'Partner Console' : 'Team SAS Control'}
          </p>

          <nav className="space-y-1">
            {/* Customer Navigation */}
            {role === 'customer' && (
              <>
                <button
                  onClick={() => setCurrentCustomerTab('home')}
                  className={itemClass(currentCustomerTab === 'home')}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Home</span>
                </button>

                <button
                  onClick={() => setCurrentCustomerTab('services')}
                  className={itemClass(currentCustomerTab === 'services')}
                >
                  <Grid className="w-4 h-4 shrink-0" />
                  <span>All Services</span>
                </button>

                <button
                  onClick={() => setCurrentCustomerTab('bookings')}
                  className={`w-full min-h-[42px] flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    currentCustomerTab === 'bookings'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>Live Tracking</span>
                  </div>
                  {activeBooking && !['completed', 'cancelled'].includes(activeBooking.status) && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                        currentCustomerTab === 'bookings' ? 'bg-white' : 'bg-emerald-600'
                      }`}
                    />
                  )}
                </button>

                <button
                  onClick={() => setCurrentCustomerTab('history')}
                  className={itemClass(currentCustomerTab === 'history')}
                >
                  <History className="w-4 h-4 shrink-0" />
                  <span>Service History</span>
                </button>

                <button
                  onClick={() => setCurrentCustomerTab('profile')}
                  className={itemClass(currentCustomerTab === 'profile')}
                >
                  <User className="w-4 h-4 shrink-0" />
                  <span>Profile & Safety</span>
                </button>
              </>
            )}

            {/* Professional Navigation */}
            {role === 'professional' && (
              <>
                <button
                  onClick={() => setCurrentProTab('dashboard')}
                  className={itemClass(currentProTab === 'dashboard')}
                >
                  <Briefcase className="w-4 h-4 shrink-0" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => setCurrentProTab('requests')}
                  className={itemClass(currentProTab === 'requests')}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Job Requests</span>
                </button>

                <button
                  onClick={() => setCurrentProTab('active_job')}
                  className={itemClass(currentProTab === 'active_job')}
                >
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Active Job</span>
                </button>

                <button
                  onClick={() => setCurrentProTab('earnings')}
                  className={itemClass(currentProTab === 'earnings')}
                >
                  <DollarSign className="w-4 h-4 shrink-0" />
                  <span>Earnings & Payout</span>
                </button>

                <button
                  onClick={() => setCurrentProTab('reputation')}
                  className={itemClass(currentProTab === 'reputation')}
                >
                  <Award className="w-4 h-4 shrink-0" />
                  <span>Reputation & Badges</span>
                </button>
              </>
            )}

            {/* Admin Navigation */}
            {role === 'admin' && (
              <>
                <button
                  onClick={() => setCurrentAdminTab('overview')}
                  className={itemClass(currentAdminTab === 'overview')}
                >
                  <LayoutDashboard className="w-4 h-4 shrink-0" />
                  <span>Overview & KPIs</span>
                </button>

                <button
                  onClick={() => setCurrentAdminTab('requests')}
                  className={itemClass(currentAdminTab === 'requests')}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Live Requests</span>
                </button>

                <button
                  onClick={() => setCurrentAdminTab('professionals')}
                  className={itemClass(currentAdminTab === 'professionals')}
                >
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Pros & Verification</span>
                </button>

                <button
                  onClick={() => setCurrentAdminTab('complaints')}
                  className={itemClass(currentAdminTab === 'complaints')}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Complaints Desk</span>
                </button>

                <button
                  onClick={() => setCurrentAdminTab('categories')}
                  className={itemClass(currentAdminTab === 'categories')}
                >
                  <FolderTree className="w-4 h-4 shrink-0" />
                  <span>Categories & Skills</span>
                </button>

                <button
                  onClick={() => setCurrentAdminTab('analytics')}
                  className={itemClass(currentAdminTab === 'analytics')}
                >
                  <BarChart3 className="w-4 h-4 shrink-0" />
                  <span>Demand Analytics</span>
                </button>
              </>
            )}
          </nav>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold text-slate-700">Repairo Rendal City</span>
        <span className="font-mono text-slate-400">416203</span>
      </div>
    </aside>
  );
};
