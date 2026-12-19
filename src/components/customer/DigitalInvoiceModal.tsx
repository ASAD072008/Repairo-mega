import React, { useState } from 'react';
import { X, Download, Share2, Shield, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DigitalInvoiceModal: React.FC = () => {
  const { isInvoiceModalOpen, setIsInvoiceModalOpen, activeBooking, setIsWarrantyModalOpen, user } = useApp();
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  if (!isInvoiceModalOpen || !activeBooking) return null;

  const invoice = activeBooking.invoice || {
    id: `INV-${activeBooking.id.replace('REP-', '')}`,
    jobId: activeBooking.id,
    invoiceNumber: `REP-INV-2026-${activeBooking.id.replace('REP-', '')}`,
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    customerName: activeBooking.customerName || user?.displayName || 'Customer',
    customerPhone: activeBooking.customerPhone || user?.phoneNumber || '+91 98230 00000',
    customerAddress: activeBooking.customerAddress || user?.address || 'Rendal City Doorstep Address',
    professionalName: activeBooking.professional?.name || 'Assigned Technician',
    professionalId: activeBooking.professionalId || 'unassigned',
    serviceTitle: `${activeBooking.categoryName} - ${activeBooking.skillName}`,
    categoryName: activeBooking.categoryName,
    skillName: activeBooking.skillName,
    inspectionFee: activeBooking.visitCharge || 99,
    laborFee: 200,
    partsList: [{ name: 'Heavy-Duty Run Capacitor (45μF)', cost: 250 }],
    additionalApprovedWorkFee: activeBooking.extraWork?.status === 'approved' ? activeBooking.extraWork.additionalCost : 0,
    discount: 0,
    tax: 0,
    totalAmount: (activeBooking.visitCharge || 99) + 200 + 250,
    paymentMethod: 'UPI' as const,
    paymentStatus: 'Paid' as const,
    warrantyRecordId: `WAR-${activeBooking.id.replace('REP-', '')}`
  };

  const handleDownload = () => {
    window.print();
    setActionNotice(`Tax Invoice #${invoice.invoiceNumber} opened for print / PDF save.`);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setActionNotice('Invoice link copied to clipboard for sharing via WhatsApp or Email.');
    setTimeout(() => setActionNotice(null), 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] text-slate-900">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-sm">
              R
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Tax Invoice</h3>
              <p className="text-xs text-slate-500 font-mono">#{invoice.invoiceNumber}</p>
            </div>
          </div>
          <button
            onClick={() => setIsInvoiceModalOpen(false)}
            className="w-9 h-9 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Invoice Paper Canvas */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm text-slate-700 bg-white">
          {actionNotice && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{actionNotice}</span>
            </div>
          )}

          {/* Top Invoice Metadata */}
          <div className="flex flex-wrap justify-between items-start gap-3 pb-4 border-b border-slate-200">
            <div>
              <p className="text-sm font-extrabold text-slate-900">Repairo Technologies Pvt. Ltd.</p>
              <p className="text-xs text-slate-600">Hyperlocal Home Services Platform</p>
              <p className="text-xs text-slate-500">Service Tax Invoice · Rendal City, Maharashtra (416203)</p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                PAID VIA {invoice.paymentMethod}
              </span>
              <p className="text-xs text-slate-500 mt-1">Date: {invoice.date}</p>
            </div>
          </div>

          {/* Billed To / Pro Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200">
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Billed To</p>
              <p className="font-bold text-slate-900 mt-1">{invoice.customerName}</p>
              <p className="text-slate-600 text-xs leading-relaxed">{invoice.customerAddress}</p>
              <p className="text-slate-500 text-xs font-mono mt-0.5">{invoice.customerPhone}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Service Partner</p>
              <p className="font-bold text-slate-900 mt-1">{invoice.professionalName}</p>
              <p className="text-slate-500 text-xs">Partner ID: {invoice.professionalId}</p>
              <p className="text-slate-600 text-xs">Category: {invoice.categoryName}</p>
            </div>
          </div>

          {/* Service & Items Table */}
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Itemized Charges</p>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs">
                  <th className="pb-2 font-semibold">Description</th>
                  <th className="pb-2 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 text-slate-800 font-medium">
                    Inspection & Diagnosis Fee ({invoice.skillName})
                  </td>
                  <td className="py-2.5 text-right tabular-nums font-semibold text-slate-900">
                    ₹{invoice.inspectionFee}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-slate-800 font-medium">
                    Standard Labor & Service Execution
                  </td>
                  <td className="py-2.5 text-right tabular-nums font-semibold text-slate-900">
                    ₹{invoice.laborFee}
                  </td>
                </tr>
                {invoice.partsList.map((part, i) => (
                  <tr key={i}>
                    <td className="py-2.5 text-slate-700">Component: {part.name}</td>
                    <td className="py-2.5 text-right tabular-nums font-semibold text-slate-900">
                      ₹{part.cost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total Box */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="flex justify-between text-xs text-slate-600">
              <span>Subtotal</span>
              <span className="tabular-nums font-semibold">₹{invoice.totalAmount}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Taxes & GST (Included)</span>
              <span className="tabular-nums font-semibold">₹0</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
              <span>Total Paid</span>
              <span className="tabular-nums text-emerald-700">₹{invoice.totalAmount}</span>
            </div>
          </div>

          {/* Warranty Attachment Card */}
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-emerald-950 text-xs sm:text-sm">90-Day Service Warranty Included</p>
                <p className="text-xs text-emerald-800">Parts & labor backed by Repairo Guarantee</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsInvoiceModalOpen(false);
                setIsWarrantyModalOpen(true);
              }}
              className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900 shrink-0 cursor-pointer"
            >
              View Warranty
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="min-h-[42px] px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Save PDF</span>
            </button>
            <button
              onClick={handleShare}
              className="min-h-[42px] px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
          <button
            onClick={() => setIsInvoiceModalOpen(false)}
            className="min-h-[42px] px-6 py-2 bg-emerald-600 text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
