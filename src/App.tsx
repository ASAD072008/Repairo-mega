/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { BottomNav } from './components/common/BottomNav';
import { SafetyAlertModal } from './components/common/SafetyAlertModal';
import { LoginModal } from './components/common/LoginModal';
import { RepairoLandingPage } from './components/landing/RepairoLandingPage';

// Customer Components
import { CustomerHome } from './components/customer/CustomerHome';
import { AllServicesView } from './components/customer/AllServicesView';
import { LiveTrackingView } from './components/customer/LiveTrackingView';
import { CustomerHistoryView } from './components/customer/CustomerHistoryView';
import { CustomerProfileView } from './components/customer/CustomerProfileView';
import { ReportProblemFlow } from './components/customer/ReportProblemFlow';
import { ExtraWorkApprovalModal } from './components/customer/ExtraWorkApprovalModal';
import { ServiceProofModal } from './components/customer/ServiceProofModal';
import { DigitalJobCardModal } from './components/customer/DigitalJobCardModal';
import { DigitalInvoiceModal } from './components/customer/DigitalInvoiceModal';
import { WarrantyRecordModal } from './components/customer/WarrantyRecordModal';
import { RatingModal } from './components/customer/RatingModal';

// Professional Components
import { ProfessionalDashboard } from './components/professional/ProfessionalDashboard';
import { ProfessionalActiveJob } from './components/professional/ProfessionalActiveJob';
import { ProfessionalEarnings } from './components/professional/ProfessionalEarnings';
import { ProfessionalReputation } from './components/professional/ProfessionalReputation';

// Admin Components
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { role, currentCustomerTab, currentProTab } = useApp();

  return (
    <main className="flex-1 min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto pb-24 lg:pb-8">
      {/* Role 1: Customer View */}
      {role === 'customer' && (
        <>
          {currentCustomerTab === 'home' && <CustomerHome />}
          {currentCustomerTab === 'services' && <AllServicesView />}
          {currentCustomerTab === 'bookings' && <LiveTrackingView />}
          {currentCustomerTab === 'history' && <CustomerHistoryView />}
          {currentCustomerTab === 'profile' && <CustomerProfileView />}
        </>
      )}

      {/* Role 2: Professional Partner View */}
      {role === 'professional' && (
        <>
          {currentProTab === 'dashboard' && <ProfessionalDashboard />}
          {currentProTab === 'requests' && <ProfessionalDashboard />}
          {currentProTab === 'active_job' && <ProfessionalActiveJob />}
          {currentProTab === 'earnings' && <ProfessionalEarnings />}
          {currentProTab === 'reputation' && <ProfessionalReputation />}
        </>
      )}

      {/* Role 3: Admin Command View */}
      {role === 'admin' && <AdminDashboard />}
    </main>
  );
};

const AppContainer: React.FC = () => {
  const { currentView } = useApp();

  return (
    <div
      className={`min-h-screen flex flex-col font-sans ${
        currentView === 'landing'
          ? 'bg-[#0a0a0a] text-white selection:bg-emerald-400 selection:text-black'
          : 'bg-slate-50 text-slate-900 selection:bg-emerald-600 selection:text-white'
      }`}
    >
      {/* View 1: Modern Dark High-Contrast Repairo Landing Page */}
      {currentView === 'landing' ? (
        <RepairoLandingPage />
      ) : (
        /* View 2: Daylight-First Trustworthy Light Portal (Customer, Professional, or Team SAS) */
        <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
          <Header />

          <div className="flex-1 flex w-full">
            {/* Desktop Left Sidebar */}
            <Sidebar />

            {/* Main Work Area */}
            <MainContent />
          </div>

          {/* Mobile Bottom Navigation */}
          <BottomNav />
        </div>
      )}

      {/* Global Action Modals */}
      <LoginModal />
      <ReportProblemFlow />
      <ExtraWorkApprovalModal />
      <ServiceProofModal />
      <DigitalJobCardModal />
      <DigitalInvoiceModal />
      <WarrantyRecordModal />
      <RatingModal />
      <SafetyAlertModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContainer />
    </AppProvider>
  );
}
