import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { 
  ShieldCheck, 
  Clock, 
  IndianRupee, 
  Search, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ChevronDown, 
  Zap, 
  Sparkles, 
  Wrench, 
  Headphones, 
  Cpu, 
  Users, 
  Award, 
  Phone, 
  MapPin, 
  Mail, 
  Instagram, 
  Globe,
  Plus,
  LayoutDashboard
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const RepairoLandingPage: React.FC = () => {
  const {
    loggedInRole,
    setRole,
    setCurrentCustomerTab,
    setSelectedSkillForBooking,
    setIsReportModalOpen,
    setIsLoginModalOpen,
    setCurrentView,
    user,
    reviews: liveReviews
  } = useApp();

  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);

  const handleBookService = (categoryId: string, skillId: string) => {
    setSelectedSkillForBooking({ categoryId, skillId });
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    if (loggedInRole === 'admin') {
      setRole('customer');
    }
    setCurrentView('portal');
    if (loggedInRole === 'customer' || loggedInRole === 'admin') {
      setIsReportModalOpen(true);
    }
  };

  const handleExploreServices = () => {
    const el = document.getElementById('services-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (!user) {
      setIsLoginModalOpen(true);
    } else {
      if (loggedInRole === 'customer' || loggedInRole === 'admin') {
        setCurrentCustomerTab('services');
      }
      setCurrentView('portal');
    }
  };

  const handleBecomePartner = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    if (loggedInRole === 'admin') {
      setRole('professional');
    }
    setCurrentView('portal');
  };

  const handleTeamSasAccess = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    if (loggedInRole === 'admin') {
      setRole('admin');
      setCurrentView('portal');
    }
  };

  const handleOpenPortal = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setCurrentView('portal');
  };

  const getPortalButtonLabel = () => {
    if (loggedInRole === 'professional') return 'Partner Panel';
    if (loggedInRole === 'admin') return 'Team SAS Panel';
    return 'Customer Panel';
  };

  // Animation variants
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: (custom: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay: custom * 0.12 }
    })
  };

  const scrollSection: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="w-full bg-[#0a0a0a] text-white font-sans selection:bg-[#00FF66] selection:text-black min-h-screen">
      {/* ============================================================ */}
      {/* 1. TOP NAVBAR (Sticky, Backdrop Blur) */}
      {/* ============================================================ */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-800/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.28)]">
            <Zap className="w-5 h-5 fill-emerald-400" />
          </div>
          <span className="text-2xl font-black tracking-tight text-emerald-400">
            Repairo
          </span>
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-200">
          <a href="#services-section" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Services</a>
          <a href="#how-it-works" className="hover:text-emerald-400 transition-colors whitespace-nowrap">How It Works</a>
          <a href="#why-choose-us" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Why Us</a>
          <a href="#reviews" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Reviews</a>
          <a href="#impact" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Impact</a>
          <a href="#contact" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Contact</a>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {(!user || loggedInRole === 'admin') && (
            <button
              onClick={handleTeamSasAccess}
              className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-full border border-zinc-700 hover:border-emerald-400/70 bg-zinc-900 text-xs font-semibold text-zinc-200 hover:text-white transition-all items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Team SAS</span>
            </button>
          )}

          {user ? (
            <button
              onClick={handleOpenPortal}
              className="min-h-[40px] px-4 py-2 rounded-full bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.3)] hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 stroke-[2.5]" />
              <span>{getPortalButtonLabel()}</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="min-h-[40px] px-5 py-2 rounded-full bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.3)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      {/* ============================================================ */}
      {/* 2. HERO SECTION */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Hero Content */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            initial="hidden"
            animate="visible"
          >
            {/* Headline */}
            <motion.h1 
              variants={fadeInUp} 
              custom={0}
              className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white text-balance"
            >
              <span className="text-emerald-400">Fast.</span> Reliable. Repairo.
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              variants={fadeInUp} 
              custom={1}
              className="text-base sm:text-lg text-zinc-300 font-normal max-w-xl leading-relaxed"
            >
              Book verified home service professionals instantly across Pune. From electrical fixes to deep cleaning, we deliver dependable repairs with upfront ₹99 visit pricing.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              variants={fadeInUp} 
              custom={2}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                onClick={handleExploreServices}
                className="min-h-[48px] px-7 py-3 rounded-full bg-emerald-500 text-zinc-950 font-extrabold text-base hover:bg-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.35)] hover:scale-[1.03] active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                onClick={handleBecomePartner}
                className="min-h-[48px] px-7 py-3 rounded-full border border-emerald-400/70 hover:border-emerald-400 bg-transparent text-white font-semibold text-base hover:bg-zinc-900 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
              >
                Become a Partner
              </button>
            </motion.div>

            {/* Trust Highlights Row (Clean, readable for all age groups) */}
            <motion.div 
              variants={fadeInUp} 
              custom={3}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-sm font-medium text-zinc-200"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Aadhaar-Verified Pros</span>
              </span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Sub-20 Min Dispatch</span>
              </span>
              <span className="text-zinc-600" aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Upfront ₹99 Visit Fee</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Right Hero Visual: Glowing 3D Neon Green Lightning Bolt */}
          <motion.div 
            className="lg:col-span-5 flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Ambient Background Glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#00FF66]/20 blur-[100px] pointer-events-none" />

            {/* SVG 3D Lightning Bolt */}
            <div className="relative w-64 h-80 sm:w-80 sm:h-96 flex items-center justify-center hover:scale-105 transition-transform duration-500">
              <svg 
                viewBox="0 0 300 400" 
                className="w-full h-full drop-shadow-[0_0_38px_rgba(0,255,102,0.7)] filter"
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Neon Glow Filters */}
                  <filter id="neon-glow-repairo" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  {/* Outer Bevel Gradient */}
                  <linearGradient id="bolt-body-repairo" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="35%" stopColor="#00FF66" />
                    <stop offset="70%" stopColor="#15803d" />
                    <stop offset="100%" stopColor="#00FF66" />
                  </linearGradient>
                  {/* Specular Highlight */}
                  <linearGradient id="bolt-specular-repairo" x1="20%" y1="0%" x2="80%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#86efac" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#166534" stopOpacity="0.8" />
                  </linearGradient>
                  {/* Internal Glow */}
                  <radialGradient id="bolt-core-repairo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                    <stop offset="40%" stopColor="#00FF66" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#052e16" stopOpacity="0.5" />
                  </radialGradient>
                </defs>

                {/* Back Extrusion / 3D Shadow Layer */}
                <path 
                  d="M195 25 L85 190 L160 190 L105 375 L235 175 L160 175 Z" 
                  fill="#064e3b" 
                  transform="translate(14, 14)"
                  opacity="0.75"
                />

                {/* Outer Beveled Frame */}
                <path 
                  d="M195 25 L85 190 L160 190 L105 375 L235 175 L160 175 Z" 
                  fill="url(#bolt-body-repairo)"
                  stroke="#86efac"
                  strokeWidth="5"
                  strokeLinejoin="round"
                  filter="url(#neon-glow-repairo)"
                />

                {/* Inner Core Tube */}
                <path 
                  d="M190 40 L98 185 L163 185 L118 350 L220 180 L163 180 Z" 
                  fill="url(#bolt-core-repairo)" 
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  opacity="0.9"
                />

                {/* Specular Highlight Rib */}
                <path 
                  d="M188 45 L106 182 L160 182 L128 320" 
                  stroke="url(#bolt-specular-repairo)" 
                  strokeWidth="6" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Stats Divider Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 py-5 px-6 rounded-2xl bg-zinc-900 border border-zinc-800 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-800 text-center gap-3 text-sm font-semibold shadow-lg"
        >
          <div className="py-1">
            <span className="text-white font-extrabold text-base sm:text-lg tabular-nums">10+ </span>
            <span className="text-zinc-300">Service Categories</span>
          </div>
          <div className="py-1">
            <span className="text-white font-extrabold text-base sm:text-lg tabular-nums">100+ </span>
            <span className="text-zinc-300">Verified Professionals</span>
          </div>
          <div className="py-1">
            <span className="text-emerald-400 font-extrabold text-base sm:text-lg">Pune&apos;s Trusted Home Platform</span>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* 3. SERVICES WE OFFER (Dark Cards with Neon Green Hover) */}
      {/* ============================================================ */}
      <motion.section 
        id="services-section" 
        className="py-16 sm:py-24 px-4 sm:px-8 border-y border-zinc-800/80 bg-zinc-950"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Services We Offer
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              From electrical fixes to deep cleaning — we've got it all covered.
            </p>
          </div>

          {/* 8 Dark Service Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Card 1: Electrician Service */}
            <div 
              onClick={() => handleBookService('electrical', 'fan_repair')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <polygon points="100,105 180,60 180,100 100,145" fill="#334155" />
                  <rect x="70" y="45" width="20" height="25" fill="#020617" stroke="#00FF66" strokeWidth="1.5" rx="2" />
                  <circle cx="76" cy="53" r="2" fill="#ef4444" />
                  <circle cx="84" cy="53" r="2" fill="#00FF66" />
                  <rect x="110" y="70" width="24" height="14" fill="#dc2626" rx="2" />
                  <rect x="54" y="48" width="12" height="24" fill="#00FF66" rx="4" />
                  <circle cx="60" cy="40" r="7" fill="#fbcfe8" />
                  <line x1="68" y1="48" x2="72" y2="52" stroke="#eab308" strokeWidth="2" />
                  <circle cx="73" cy="52" r="3" fill="#00FF66" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Electrician
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Wiring, Fan, Switches</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 2: House Cleaning Service */}
            <div 
              onClick={() => handleBookService('cleaning', 'deep_cleaning')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <polygon points="100,105 180,60 180,100 100,145" fill="#334155" />
                  <ellipse cx="60" cy="80" rx="14" ry="9" fill="#0284c7" />
                  <rect x="110" y="45" width="12" height="28" fill="#00FF66" rx="4" />
                  <circle cx="116" cy="38" r="7" fill="#fbcfe8" />
                  <line x1="112" y1="52" x2="128" y2="85" stroke="#94a3b8" strokeWidth="2" />
                  <circle cx="140" cy="72" r="3" fill="#38bdf8" opacity="0.6" />
                  <circle cx="146" cy="65" r="2" fill="#00FF66" opacity="0.8" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    House Cleaning
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Deep, Kitchen, Bath</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 3: Plumbing Service */}
            <div 
              onClick={() => handleBookService('plumbing', 'tap_leakage')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <polygon points="100,105 180,60 180,100 100,145" fill="#334155" />
                  <path d="M50 50 L50 72 L70 72" fill="none" stroke="#2563eb" strokeWidth="3" />
                  <rect x="88" y="55" width="14" height="22" fill="#00FF66" rx="4" />
                  <circle cx="95" cy="48" r="7" fill="#fbcfe8" />
                  <line x1="78" y1="65" x2="90" y2="60" stroke="#00FF66" strokeWidth="2.5" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Plumbing
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Taps, Leakage, Pipes</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 4: AC & Appliance Repairing */}
            <div 
              onClick={() => handleBookService('ac_service', 'ac_cooling')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <polygon points="100,105 180,60 180,100 100,145" fill="#334155" />
                  <rect x="45" y="45" width="28" height="42" fill="#0f172a" stroke="#00FF66" strokeWidth="1.5" rx="3" />
                  <circle cx="59" cy="68" r="9" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect x="98" y="48" width="12" height="26" fill="#00FF66" rx="4" />
                  <circle cx="104" cy="40" r="7" fill="#fbcfe8" />
                  <path d="M85 70 Q92 65 98 56" fill="none" stroke="#ef4444" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    AC & Appliance
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">AC, Fridge, Washing</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 5: Painting Service */}
            <div 
              onClick={() => handleBookService('painting', 'wall_painting')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <polygon points="40,75 80,95 80,125 40,105" fill="#00FF66" opacity="0.8" />
                  <rect x="85" y="48" width="12" height="26" fill="#00FF66" rx="4" />
                  <circle cx="91" cy="40" r="7" fill="#fbcfe8" />
                  <line x1="88" y1="52" x2="68" y2="72" stroke="#94a3b8" strokeWidth="2" />
                  <rect x="62" y="68" width="10" height="4" fill="#00FF66" rx="1" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Painting
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Interior, Water-proof</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 6: Pest Control */}
            <div 
              onClick={() => handleBookService('pest_control', 'cockroach_control')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="20,60 100,105 100,145 20,100" fill="#0f172a" />
                  <rect x="90" y="46" width="14" height="26" fill="#00FF66" rx="4" />
                  <circle cx="97" cy="38" r="7" fill="#fbcfe8" />
                  <rect x="104" y="48" width="8" height="18" fill="#eab308" rx="2" />
                  <line x1="88" y1="58" x2="65" y2="78" stroke="#94a3b8" strokeWidth="2" />
                  <circle cx="60" cy="80" r="3" fill="#00FF66" opacity="0.7" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Pest Control
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Termite, Cockroach</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 7: Carpenter Service */}
            <div 
              onClick={() => handleBookService('carpenter', 'furniture_assembly')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="50,65 100,85 100,92 50,72" fill="#b45309" />
                  <polygon points="100,85 130,70 130,77 100,92" fill="#78350f" />
                  <rect x="85" y="44" width="12" height="24" fill="#00FF66" rx="4" />
                  <circle cx="91" cy="36" r="7" fill="#fbcfe8" />
                  <line x1="75" y1="62" x2="88" y2="54" stroke="#00FF66" strokeWidth="2.5" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Carpenter
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Furniture, Locks, Wood</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Card 8: Car Wash Service */}
            <div 
              onClick={() => handleBookService('car_wash', 'doorstep_car_wash')}
              className="group p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-md"
            >
              <div className="aspect-4/3 w-full rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-center overflow-hidden p-3 relative group-hover:border-[#00FF66]/40 transition-colors">
                <svg viewBox="0 0 200 150" className="w-full h-full">
                  <polygon points="100,20 180,60 100,105 20,60" fill="#1e293b" />
                  <polygon points="65,65 115,85 145,72 95,52" fill="#0f172a" stroke="#00FF66" strokeWidth="1" />
                  <circle cx="80" cy="78" r="6" fill="#334155" />
                  <circle cx="132" cy="76" r="6" fill="#334155" />
                  <line x1="45" y1="55" x2="62" y2="68" stroke="#00FF66" strokeWidth="2" />
                  <circle cx="70" cy="65" r="3" fill="#00FF66" opacity="0.9" />
                  <circle cx="85" cy="68" r="4" fill="#ffffff" opacity="0.8" />
                </svg>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-white group-hover:text-[#00FF66] transition-colors">
                    Car Wash
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Doorstep Foam & Clean</p>
                </div>
                <div className="w-7 h-7 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 group-hover:text-black group-hover:bg-[#00FF66] group-hover:border-[#00FF66] transition-all">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 4. HOW IT WORKS (1 - 2 - 3 - 4) */}
      {/* ============================================================ */}
      <motion.section 
        id="how-it-works" 
        className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto text-center space-y-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            How Repairo Works
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            Getting your repairs done is as simple as 1–2–3–4.
          </p>
        </div>

        {/* 4 Connected Process Steps with Dotted Track */}
        <div className="relative">
          {/* Connecting Dotted Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-zinc-800 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shadow-lg">
                  <svg className="w-7 h-7 text-[#00FF66]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="9" y1="9" x2="9.01" />
                    <line x1="15" y1="9" x2="15.01" />
                    <line x1="9" y1="15" x2="15.01" />
                    <line x1="15" y1="15" x2="15.01" />
                  </svg>
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#00FF66] text-black font-black text-xs flex items-center justify-center shadow-[0_0_12px_rgba(0,255,102,0.6)]">
                  1
                </span>
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="font-extrabold text-sm text-white">Choose Service</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Select your specific issue or category in just a few taps.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shadow-lg">
                  <Search className="w-7 h-7 text-[#00FF66]" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#00FF66] text-black font-black text-xs flex items-center justify-center shadow-[0_0_12px_rgba(0,255,102,0.6)]">
                  2
                </span>
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="font-extrabold text-sm text-white">We Find Match</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Our algorithm matches you with the nearest certified pro.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shadow-lg">
                  <CheckCircle2 className="w-7 h-7 text-[#00FF66]" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#00FF66] text-black font-black text-xs flex items-center justify-center shadow-[0_0_12px_rgba(0,255,102,0.6)]">
                  3
                </span>
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="font-extrabold text-sm text-white">Pro Assigned</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Track technician ETA live with safety badge & OTP check.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-white shadow-lg">
                  <Star className="w-7 h-7 text-[#00FF66] fill-[#00FF66]" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#00FF66] text-black font-black text-xs flex items-center justify-center shadow-[0_0_12px_rgba(0,255,102,0.6)]">
                  4
                </span>
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="font-extrabold text-sm text-white">Service Delivered</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Digital job card, verified invoice, and 30-day warranty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 5. WHY CHOOSE US (Dark Cards Grid) */}
      {/* ============================================================ */}
      <motion.section 
        id="why-choose-us" 
        className="py-16 sm:py-24 px-4 sm:px-8 border-y border-zinc-800/80 bg-zinc-950"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Why Choose Repairo?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              We are setting a new standard for home services across Pune.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* 1 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                🛡️
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Verified Professionals
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Every technician undergoes Aadhaar verification, skill testing, and background screening.
                </p>
              </div>
            </div>

            {/* 2 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                ⚡
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Fast Allocation
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Instant smart dispatch pairs you with the closest technician in sub-20 minutes.
                </p>
              </div>
            </div>

            {/* 3 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                🔍
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Transparent Pricing
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Fixed ₹99 visit fee. Any additional parts or repairs require your explicit approval in-app.
                </p>
              </div>
            </div>

            {/* 4 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                📱
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Tech-Driven Operations
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Live location tracking, digital job cards, before/after proof, and digital warranty records.
                </p>
              </div>
            </div>

            {/* 5 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                🔒
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Guaranteed Safety
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Built-in hazard alerts, senior accessibility mode, and complete customer protection.
                </p>
              </div>
            </div>

            {/* 6 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 hover:border-[#00FF66] transition-all space-y-3.5 shadow-md group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-2xl group-hover:border-[#00FF66]/40 transition-colors">
                🎧
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-[#00FF66] transition-colors">
                  Team SAS Command Support
                </h3>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  Direct oversight by Team SAS dispatchers to resolve any query or complaint immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 6. IMPACT & FOUNDER NOTE */}
      {/* ============================================================ */}
      <motion.section 
        id="impact" 
        className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Impact Points */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 text-xs font-bold">
              ★ Pune Local Economy
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Driving Real Impact
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed">
              Repairo isn't just about booking services. It's an ecosystem built to empower the local economy and organize the skilled technician sector with fair earnings.
            </p>

            <div className="space-y-3.5 pt-2 text-xs sm:text-sm text-zinc-300">
              <div className="flex items-center gap-3">
                <span className="text-base">📈</span>
                <span>Creating sustainable earning opportunities (₹2,000+/day) for skilled workers.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-base">🏪</span>
                <span>Empowering local independent technicians with digital tools and fair dispatch.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-base">📦</span>
                <span>Certified skill matching for high-precision repairs and zero-waste parts.</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-base">👥</span>
                <span>Building a community based on trust, respect, and mutual growth.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Centered Premium Founder Quote Card */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl relative space-y-6">
              <div className="text-5xl text-[#00FF66] font-serif leading-none select-none opacity-80">
                “
              </div>

              <blockquote className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                "Every skilled person deserves an opportunity to work, earn, and grow with dignity."
              </blockquote>

              <p className="text-xs text-zinc-400 leading-relaxed">
                By bridging certified local talent with household repair needs in real time, Repairo turns every repair into an engine for local prosperity.
              </p>

              <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-[#00FF66] text-black font-black flex items-center justify-center text-sm shadow-[0_0_15px_rgba(0,255,102,0.4)]">
                  RP
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Repairo Leadership</h4>
                  <p className="text-xs text-zinc-500">Pune, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 7. CUSTOMER REVIEWS (Live Real-Time Synced) */}
      {/* ============================================================ */}
      <motion.section 
        id="reviews" 
        className="py-16 sm:py-24 px-4 sm:px-8 border-y border-zinc-800/80 bg-zinc-950"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 text-xs font-bold">
              ★ Customer Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              What Our Customers Say
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              Real experiences from verified households across Pune.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col justify-between space-y-4 shadow-md hover:border-[#00FF66]/60 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center text-amber-400 text-sm gap-1">
                  {'★★★★★'}
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                  "Technician arrived within 15 minutes for our main fuse trip. Replaced the MCB cleanly and the in-app invoice was instant."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                <div className="w-8 h-8 rounded-full bg-zinc-800 text-[#00FF66] font-bold text-xs flex items-center justify-center border border-zinc-700">
                  VK
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Verified Customer</h4>
                  <p className="text-[10px] text-zinc-500">Kothrud, Pune · Job #bkg-401</p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col justify-between space-y-4 shadow-md hover:border-[#00FF66]/60 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center text-amber-400 text-sm gap-1">
                  {'★★★★★'}
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                  "Booked deep bathroom cleaning. The technician carried all specialized equipment, wore safety gear, and the tiles look brand new."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                <div className="w-8 h-8 rounded-full bg-zinc-800 text-[#00FF66] font-bold text-xs flex items-center justify-center border border-zinc-700">
                  AN
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Verified Customer</h4>
                  <p className="text-[10px] text-zinc-500">Baner, Pune · Job #bkg-302</p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col justify-between space-y-4 shadow-md hover:border-[#00FF66]/60 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center text-amber-400 text-sm gap-1">
                  {'★★★★★'}
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                  "Transparent ₹99 visit fee and no surprise costs. The technician requested approval for the brass valve via the app before fixing."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                <div className="w-8 h-8 rounded-full bg-zinc-800 text-[#00FF66] font-bold text-xs flex items-center justify-center border border-zinc-700">
                  SS
                </div>
                <div>
                  <h4 className="font-bold text-xs text-white">Verified Customer</h4>
                  <p className="text-[10px] text-zinc-500">Viman Nagar, Pune · Job #bkg-205</p>
                </div>
              </div>
            </div>
          </div>

          {/* Any Real-Time Firestore Reviews */}
          {liveReviews.length > 0 && (
            <div className="pt-8 border-t border-zinc-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#00FF66]">
                  Live Synchronized Feedback from Firestore
                </h4>
                <span className="text-[11px] text-zinc-400 font-medium">
                  {liveReviews.length} real verified reviews
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {liveReviews.slice(0, 3).map((r) => (
                  <div key={r.id} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white">{r.customerName}</span>
                      <span className="text-amber-400 font-bold">{r.stars} ★</span>
                    </div>
                    <p className="text-zinc-300 italic">"{r.review}"</p>
                    <p className="text-[10px] text-zinc-500">{r.ratedAt} · Job #{r.bookingId}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      {/* ============================================================ */}
      <motion.section 
        className="py-20 sm:py-28 px-4 sm:px-8 max-w-4xl mx-auto space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 text-[#00FF66] border border-zinc-700 text-xs font-semibold">
            ? Got Questions?
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Everything you need to know about Repairo.
          </p>
        </div>

        {/* Accordion Items */}
        <div className="space-y-3 text-xs sm:text-sm">
          {/* FAQ 1 */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden transition-all">
            <button
              onClick={() => setFaqOpenIndex(faqOpenIndex === 0 ? null : 0)}
              className="w-full p-5 flex items-center justify-between text-left font-bold text-white hover:text-[#00FF66] transition-colors cursor-pointer"
            >
              <span>How does Repairo dispatch professionals?</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${faqOpenIndex === 0 ? 'rotate-180 text-[#00FF66]' : 'text-zinc-500'}`} />
            </button>
            {faqOpenIndex === 0 && (
              <div className="px-5 pb-5 text-zinc-400 text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                Repairo uses geolocation and certified skill-matching algorithms. When you book a service, our system pairs you with the closest technician who holds verified certification for your exact issue, arriving at your doorstep with live GPS tracking.
              </div>
            )}
          </div>

          {/* FAQ 2 */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden transition-all">
            <button
              onClick={() => setFaqOpenIndex(faqOpenIndex === 1 ? null : 1)}
              className="w-full p-5 flex items-center justify-between text-left font-bold text-white hover:text-[#00FF66] transition-colors cursor-pointer"
            >
              <span>How are service charges calculated?</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${faqOpenIndex === 1 ? 'rotate-180 text-[#00FF66]' : 'text-zinc-500'}`} />
            </button>
            {faqOpenIndex === 1 && (
              <div className="px-5 pb-5 text-zinc-400 text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                All basic diagnostic visits carry an upfront visit fee of ₹99. For spare parts or extensive repairs, your technician creates a digital extra work request itemizing parts and labor. Work starts only when you click "Approve" on your phone.
              </div>
            )}
          </div>

          {/* FAQ 3 */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden transition-all">
            <button
              onClick={() => setFaqOpenIndex(faqOpenIndex === 2 ? null : 2)}
              className="w-full p-5 flex items-center justify-between text-left font-bold text-white hover:text-[#00FF66] transition-colors cursor-pointer"
            >
              <span>Which localities does Repairo service in Pune?</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${faqOpenIndex === 2 ? 'rotate-180 text-[#00FF66]' : 'text-zinc-500'}`} />
            </button>
            {faqOpenIndex === 2 && (
              <div className="px-5 pb-5 text-zinc-400 text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                Repairo currently covers all key zones in Pune: Kothrud, Shivajinagar, Baner, Aundh, Viman Nagar, Hinjawadi, Hadapsar, Magarpatta, Camp, and surrounding neighborhoods with sub-20 minute dispatch.
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 9. JOIN THE REPAIRO ECOSYSTEM */}
      {/* ============================================================ */}
      <motion.section 
        className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Join the Repairo Ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
            Whether you need household repairs, want to offer professional skills, or manage platform dispatch.
          </p>
        </div>

        {/* 3 Persona Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1: For Customers */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between space-y-6 shadow-md hover:border-[#00FF66] transition-colors">
            <div className="space-y-3">
              <span className="text-2xl">🏠</span>
              <h3 className="text-lg font-bold text-white">For Customers</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Get access to verified professionals for electrical, plumbing, cleaning, appliances, and more with instant live tracking.
              </p>
            </div>
            <button
              onClick={handleExploreServices}
              className="w-full py-2.5 rounded-xl bg-[#00FF66] text-black font-extrabold text-xs hover:bg-[#00FF66]/90 transition-all shadow-md text-center cursor-pointer"
            >
              Explore Services
            </button>
          </div>

          {/* Card 2: For Professionals */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between space-y-6 shadow-md hover:border-[#00FF66] transition-colors">
            <div className="space-y-3">
              <span className="text-2xl">🔧</span>
              <h3 className="text-lg font-bold text-white">For Professionals</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Turn your skills into regular income. Earn ₹2,000+ daily with fair dispatches, digital payments, and reputation badges.
              </p>
            </div>
            <button
              onClick={handleBecomePartner}
              className="w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-[#00FF66] text-white hover:text-[#00FF66] font-bold text-xs transition-all text-center cursor-pointer"
            >
              Join as Professional
            </button>
          </div>

          {/* Card 3: For Team SAS */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between space-y-6 shadow-md hover:border-[#00FF66] transition-colors">
            <div className="space-y-3">
              <span className="text-2xl">🛡️</span>
              <h3 className="text-lg font-bold text-white">For Team SAS</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Command center for dispatchers, quality assurance, technician onboarding, and rapid resolution of customer complaints.
              </p>
            </div>
            <button
              onClick={handleTeamSasAccess}
              className="w-full py-2.5 rounded-xl bg-zinc-950 border border-zinc-700 hover:border-[#00FF66] text-white hover:text-[#00FF66] font-bold text-xs transition-all text-center cursor-pointer"
            >
              Access Team SAS Console
            </button>
          </div>
        </div>
      </motion.section>

      {/* ============================================================ */}
      {/* 10. FOOTER */}
      {/* ============================================================ */}
      <footer id="contact" className="border-t border-zinc-800/80 bg-black py-16 px-4 sm:px-8 text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 text-left">
          {/* Brand Info */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-[#00FF66]">
                <Zap className="w-4 h-4 fill-[#00FF66]" />
              </div>
              <span className="text-xl font-black text-[#00FF66]">Repairo</span>
            </div>
            <p className="text-zinc-500 font-medium">Fast. Reliable. Repairo.</p>
            <div className="flex items-center gap-3 text-zinc-500">
              <a href="#" className="hover:text-[#00FF66] transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-[#00FF66] transition-colors"><Globe className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#00FF66] transition-colors">Home</button></li>
              <li><a href="#services-section" className="hover:text-[#00FF66] transition-colors">Services</a></li>
              <li><a href="#how-it-works" className="hover:text-[#00FF66] transition-colors">How It Works</a></li>
              <li><a href="#why-choose-us" className="hover:text-[#00FF66] transition-colors">Why Us</a></li>
              <li><button onClick={handleTeamSasAccess} className="hover:text-[#00FF66] transition-colors">Team SAS Command</button></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">Services</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleBookService('electrical', 'fan_repair')} className="hover:text-white transition-colors text-left">Electrician Service</button></li>
              <li><button onClick={() => handleBookService('cleaning', 'deep_cleaning')} className="hover:text-white transition-colors text-left">House Cleaning Service</button></li>
              <li><button onClick={() => handleBookService('plumbing', 'tap_leakage')} className="hover:text-white transition-colors text-left">Plumbing Service</button></li>
              <li><button onClick={() => handleBookService('ac_service', 'ac_cooling')} className="hover:text-white transition-colors text-left">AC & Appliance Repair</button></li>
              <li><button onClick={() => handleBookService('painting', 'wall_painting')} className="hover:text-white transition-colors text-left">Painting Service</button></li>
              <li><button onClick={() => handleBookService('pest_control', 'cockroach_control')} className="hover:text-white transition-colors text-left">Pest Control Service</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">Legal & Safety</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund & Cancellation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customer Safety Shield</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">Contact Us</h4>
            <div className="space-y-1.5 text-zinc-400">
              <p>Bhandarkar Road, Pune, Maharashtra</p>
              <p><a href="mailto:support@repairo.in" className="hover:text-[#00FF66] transition-colors">support@repairo.in</a></p>
              <p><a href="tel:+919823045678" className="hover:text-[#00FF66] transition-colors">+91 98230 45678</a></p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-zinc-900 text-center text-[11px] text-zinc-600">
          © 2026 Repairo. Pune's Hyperlocal Home Service Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
