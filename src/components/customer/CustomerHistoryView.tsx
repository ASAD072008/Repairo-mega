import React, { useState } from 'react';
import {
  Search,
  RotateCcw,
  FileText,
  ShieldCheck,
  Star,
  Camera
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';
import { StatusBadge } from '../common/StatusBadge';
import { Booking } from '../../types';

export const CustomerHistoryView: React.FC = () => {
  const {
    preloadRepeatService,
    setActiveBooking,
    setIsJobCardModalOpen,
    setIsInvoiceModalOpen,
    setIsWarrantyModalOpen,
    setIsProofModalOpen,
    bookings,
    user,
    loggedInRole
  } = useApp();

  const [filter, setFilter] = useState<'all' | 'ongoing' | 'completed' | 'warranty' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allBookings =
    loggedInRole === 'customer' && user?.uid
      ? bookings.filter((b) => b.customerId === user.uid)
      : bookings;

  const filteredBookings = allBookings.filter((b) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      b.id.toLowerCase().includes(q) ||
      b.categoryName.toLowerCase().includes(q) ||
      b.skillName.toLowerCase().includes(q) ||
      (b.professional?.name && b.professional.name.toLowerCase().includes(q));

    if (!matchesSearch) return false;

    if (filter === 'all') return true;
    if (filter === 'ongoing') return !['completed', 'cancelled'].includes(b.status);
    if (filter === 'completed') return b.status === 'completed';
    if (filter === 'warranty') return b.warranty && b.warranty.isActive;
    if (filter === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const handleOpenJobCard = (booking: Booking) => {
    setActiveBooking(booking);
    setIsJobCardModalOpen(true);
  };

  const handleOpenInvoice = (booking: Booking) => {
    setActiveBooking(booking);
    setIsInvoiceModalOpen(true);
  };

  const handleOpenWarranty = (booking: Booking) => {
    setActiveBooking(booking);
    setIsWarrantyModalOpen(true);
  };

  const handleOpenProof = (booking: Booking) => {
    setActiveBooking(booking);
    setIsProofModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto text-slate-900">
      {/* Top Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Service History & Invoices</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Your digital job cards, tax invoices, and warranty certificates
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search service or technician..."
            className="w-full min-h-[42px] pl-10 pr-3.5 py-2 bg-white rounded-xl border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Segmented Filter Controls */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit overflow-x-auto max-w-full">
        {(['all', 'ongoing', 'completed', 'warranty', 'cancelled'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded-lg capitalize whitespace-nowrap transition-colors cursor-pointer ${
              filter === tab
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab === 'warranty' ? 'Active Warranty' : tab}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="p-10 text-center bg-white rounded-2xl border border-slate-200">
            <p className="text-base font-bold text-slate-800">No services found</p>
            <p className="text-sm text-slate-500 mt-1">Try clearing your search query or selecting another filter</p>
          </div>
        ) : (
          filteredBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 transition-colors space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                    #{b.id}
                  </span>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">
                      {b.categoryName} · {b.skillName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Booked on {new Date(b.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={b.status} />
                  {b.warranty?.isActive && (
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      Warranty Active
                    </span>
                  )}
                </div>
              </div>

              {/* Pro and price summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-slate-500 text-xs font-medium">Specialist</p>
                  <p className="font-bold text-slate-900 mt-0.5">
                    {b.professional?.name || 'Assigned Technician'}
                  </p>
                  <p className="text-xs text-slate-500 font-mono">{b.professional?.phone || 'Verified Partner'}</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-slate-500 text-xs font-medium">Total Paid</p>
                  <p className="font-extrabold text-emerald-700 mt-0.5 tabular-nums text-base">
                    ₹{b.jobCard?.totalAmount || b.estimatedCost}
                  </p>
                  <p className="text-xs text-slate-500">Via UPI / Digital</p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-slate-500 text-xs font-medium">Customer Rating</p>
                  {b.customerRating ? (
                    <div className="flex items-center gap-1 mt-0.5 font-bold text-slate-900">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{b.customerRating.stars}.0 / 5</span>
                    </div>
                  ) : (
                    <p className="text-slate-500 mt-0.5 text-xs">Not rated yet</p>
                  )}
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100">
                <div className="flex flex-wrap items-center gap-2">
                  {b.jobCard && (
                    <button
                      onClick={() => handleOpenJobCard(b)}
                      className="min-h-[40px] px-3.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span>Job Card</span>
                    </button>
                  )}

                  {b.invoice && (
                    <button
                      onClick={() => handleOpenInvoice(b)}
                      className="min-h-[40px] px-3.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-emerald-600" />
                      <span>Invoice</span>
                    </button>
                  )}

                  {b.warranty && (
                    <button
                      onClick={() => handleOpenWarranty(b)}
                      className="min-h-[40px] px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-100 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Warranty Card</span>
                    </button>
                  )}

                  {b.proof && (
                    <button
                      onClick={() => handleOpenProof(b)}
                      className="min-h-[40px] px-3.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Camera className="w-4 h-4 text-emerald-600" />
                      <span>Proof</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={() => preloadRepeatService(b)}
                  className="min-h-[40px] px-4 py-1.5 bg-emerald-600 text-white rounded-xl text-xs sm:text-sm font-bold hover:bg-emerald-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Book Again</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
