import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ShieldCheck, 
  Clock, 
  IndianRupee, 
  Search, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  ChevronDown, 
  ChevronRight,
  Zap, 
  Sparkles, 
  Wrench, 
  Wind,
  Disc,
  Snowflake,
  Flame,
  Droplets,
  Hammer,
  Cpu, 
  Instagram, 
  Globe,
  LayoutDashboard,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { repairoService } from '../../services/repairoService';

const VERIFIED_CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
  Wind: <Wind className="w-5 h-5" />,
  Disc: <Disc className="w-5 h-5" />,
  Snowflake: <Snowflake className="w-5 h-5" />,
  Flame: <Flame className="w-5 h-5" />,
  Droplets: <Droplets className="w-5 h-5" />,
  Hammer: <Hammer className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />
};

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
    reviews: liveReviews,
    verifiedProfessionals
  } = useApp();

  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [serviceQuery, setServiceQuery] = useState<string>('');
  const subSkillsPanelRef = useRef<HTMLDivElement | null>(null);

  const verifiedCategories = useMemo(() => repairoService.getCategories(), []);

  const activeCategory = useMemo(
    () => verifiedCategories.find((c) => c.id === selectedCategoryId) || null,
    [verifiedCategories, selectedCategoryId]
  );

  const searchResults = useMemo(() => {
    const q = serviceQuery.trim().toLowerCase();
    if (!q) return [];
    return verifiedCategories.flatMap((category) =>
      category.skills
        .filter(
          (skill) =>
            skill.name.toLowerCase().includes(q) ||
            category.name.toLowerCase().includes(q) ||
            skill.commonIssues.some((issue) => issue.toLowerCase().includes(q))
        )
        .map((skill) => ({ category, skill }))
    );
  }, [serviceQuery, verifiedCategories]);

  const handleSelectVerifiedCategory = (categoryId: string, shouldScroll = false) => {
    setServiceQuery('');
    setSelectedCategoryId((prev) => (prev === categoryId && !shouldScroll ? null : categoryId));
    if (shouldScroll) {
      const section = document.getElementById('services-section');
      section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      subSkillsPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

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
          <a href="#services-section" className="hover:text-emerald-400 transition-colors whitespace-nowrap">Verified Services</a>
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
              Book verified home service professionals instantly across Rendal City. From electrical fixes to deep cleaning, we deliver dependable repairs with upfront ₹99 visit pricing.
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
            <span className="text-emerald-400 font-extrabold text-base sm:text-lg">Rendal City&apos;s Trusted Home Platform</span>
          </div>
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* 3. VERIFIED SERVICES & INTERACTIVE SUB-SKILLS PANEL */}
      {/* ============================================================ */}
      <motion.section 
        id="services-section" 
        className="py-16 sm:py-24 px-4 sm:px-8 border-y border-zinc-800/80 bg-zinc-950"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={scrollSection}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header + Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 text-left max-w-2xl">
              <p className="text-xs font-semibold text-emerald-400 tracking-wide">
                Rendal City (416203) · Aadhaar-Verified Specialists
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white text-balance">
                Verified Services
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Select any service below to explore its exact sub-skills, upfront visit charges, and verified technician availability.
              </p>
            </div>

            {/* Search across services and sub-skills */}
            <div className="relative w-full lg:w-88 shrink-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={serviceQuery}
                onChange={(e) => setServiceQuery(e.target.value)}
                placeholder="Search repair (e.g. fan, tap leak, AC, RO)..."
                aria-label="Search verified services and sub-skills"
                className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-emerald-400 focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors"
              />
              {serviceQuery && (
                <button
                  type="button"
                  onClick={() => setServiceQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Verified Service Categories Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4" role="tablist" aria-label="Verified service categories">
            {verifiedCategories.map((category) => {
              const isSelected = selectedCategoryId === category.id && !serviceQuery.trim();
              const startingFee = Math.min(...category.skills.map((s) => s.baseCharge));
              const categoryProsCount = verifiedProfessionals.filter(
                (pro) =>
                  pro.primaryCategory === category.id ||
                  (Array.isArray(pro.specializedSkills) &&
                    category.skills.some((s) => pro.specializedSkills.includes(s.id)))
              ).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectVerifiedCategory(category.id)}
                  className={`group text-left min-h-[116px] p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isSelected
                      ? 'bg-emerald-500/12 border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.16)]'
                      : 'bg-zinc-900 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'bg-emerald-500 text-zinc-950 border-emerald-400'
                          : 'bg-zinc-950 text-emerald-400 border-zinc-800 group-hover:border-emerald-400/50'
                      }`}
                    >
                      {VERIFIED_CATEGORY_ICONS[category.iconName] || <Wrench className="w-5 h-5" />}
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                        isSelected
                          ? 'text-emerald-400 rotate-90'
                          : 'text-zinc-500 group-hover:text-zinc-300 group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>

                  <div>
                    <h3
                      className={`text-sm sm:text-base font-bold leading-snug transition-colors ${
                        isSelected ? 'text-emerald-300' : 'text-white group-hover:text-emerald-300'
                      }`}
                    >
                      {category.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-zinc-400 tabular-nums">
                      <span>{category.skills.length} sub-skills</span>
                      <span aria-hidden="true">·</span>
                      <span>From ₹{startingFee}</span>
                      {categoryProsCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-400 font-medium">{categoryProsCount} live</span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Inline Sub-Skills Panel (Revealed on click or search) */}
          <div ref={subSkillsPanelRef} className="scroll-mt-24">
            <AnimatePresence mode="wait">
              {serviceQuery.trim() ? (
                <motion.div
                  key="search-subskills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 sm:p-7 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        Matching Sub-Skills for &ldquo;{serviceQuery.trim()}&rdquo;
                      </h3>
                      <p className="text-sm text-zinc-400 mt-0.5 tabular-nums">
                        {searchResults.length} verified repair option{searchResults.length === 1 ? '' : 's'} found in Rendal City
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setServiceQuery('')}
                      className="text-sm font-semibold text-zinc-300 hover:text-emerald-400 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
                    >
                      Clear search
                    </button>
                  </div>

                  {searchResults.length === 0 ? (
                    <div className="py-10 text-center space-y-2">
                      <p className="text-base font-semibold text-zinc-200">
                        No matching sub-skills found
                      </p>
                      <p className="text-sm text-zinc-400">
                        Try searching for fan, wiring, tap leak, AC cooling, washing machine, fridge, or RO filter.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {searchResults.map(({ category, skill }) => {
                        const matchedPros = verifiedProfessionals.filter(
                          (pro) =>
                            (Array.isArray(pro.specializedSkills) && pro.specializedSkills.includes(skill.id)) ||
                            pro.primaryCategory === category.id
                        );
                        return (
                          <div
                            key={`${category.id}-${skill.id}`}
                            className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-400/70 transition-colors flex flex-col justify-between gap-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <p className="text-xs font-medium text-emerald-400 mb-1">
                                    {category.name}
                                  </p>
                                  <h4 className="text-base font-bold text-white leading-snug">
                                    {skill.name}
                                  </h4>
                                </div>
                                <div className="text-right shrink-0">
                                  <p className="text-lg font-extrabold text-emerald-400 tabular-nums leading-none">
                                    ₹{skill.baseCharge}
                                  </p>
                                  <p className="text-xs text-zinc-400 mt-1">visit fee</p>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 tabular-nums">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                  {skill.estimatedDuration}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {matchedPros.length > 0
                                    ? `${matchedPros.length} verified Rendal specialist${matchedPros.length > 1 ? 's' : ''}`
                                    : 'Verified Rendal dispatch on demand'}
                                </span>
                              </div>

                              <ul className="space-y-1.5 text-sm text-zinc-300 pt-1">
                                {skill.commonIssues.slice(0, 3).map((issue, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400/80 shrink-0 mt-0.5" />
                                    <span>{issue}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                              <span className="text-xs text-zinc-400">
                                Upfront estimate · 30-day warranty
                              </span>
                              <button
                                type="button"
                                onClick={() => handleBookService(category.id, skill.id)}
                                className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 active:scale-95 transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>Book Service</span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              ) : activeCategory ? (
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  role="tabpanel"
                  aria-label={`${activeCategory.name} sub-skills`}
                  className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 sm:p-7 space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-800">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shrink-0">
                        {VERIFIED_CATEGORY_ICONS[activeCategory.iconName] || <Wrench className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                          {activeCategory.name} Sub-Skills
                        </h3>
                        <p className="text-sm text-zinc-300 mt-0.5">
                          {activeCategory.description}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 tabular-nums">
                          <span>{activeCategory.skills.length} specialized services</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {(() => {
                              const count = verifiedProfessionals.filter(
                                (pro) =>
                                  pro.primaryCategory === activeCategory.id ||
                                  (Array.isArray(pro.specializedSkills) &&
                                    activeCategory.skills.some((s) => pro.specializedSkills.includes(s.id)))
                              ).length;
                              return count > 0
                                ? `${count} Aadhaar-verified technician${count > 1 ? 's' : ''} active in Rendal City`
                                : 'On-demand verified dispatch across Rendal City';
                            })()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCategoryId(null)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-zinc-700 hover:border-zinc-500 text-xs font-semibold text-zinc-300 hover:text-white transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Close</span>
                    </button>
                  </div>

                  {/* Sub-Skills Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeCategory.skills.map((skill) => {
                      const matchedPros = verifiedProfessionals.filter(
                        (pro) =>
                          (Array.isArray(pro.specializedSkills) && pro.specializedSkills.includes(skill.id)) ||
                          pro.primaryCategory === activeCategory.id
                      );

                      return (
                        <div
                          key={skill.id}
                          className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-emerald-400/70 transition-colors flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-4">
                              <h4 className="text-base font-bold text-white leading-snug">
                                {skill.name}
                              </h4>
                              <div className="text-right shrink-0">
                                <p className="text-lg font-extrabold text-emerald-400 tabular-nums leading-none">
                                  ₹{skill.baseCharge}
                                </p>
                                <p className="text-xs text-zinc-400 mt-1">visit fee</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400 tabular-nums">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                Est. {skill.estimatedDuration}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className={matchedPros.length > 0 ? 'text-emerald-400 font-medium' : 'text-zinc-400'}>
                                {matchedPros.length > 0
                                  ? `${matchedPros.length} verified specialist${matchedPros.length > 1 ? 's' : ''} in Rendal`
                                  : 'Verified dispatch on demand'}
                              </span>
                            </div>

                            <div className="pt-1">
                              <p className="text-xs font-semibold text-zinc-400 mb-2">
                                Common issues solved
                              </p>
                              <ul className="space-y-1.5 text-sm text-zinc-300">
                                {skill.commonIssues.slice(0, 3).map((issue, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400/80 shrink-0 mt-0.5" />
                                    <span>{issue}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-3.5 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                            <span className="text-xs text-zinc-400">
                              OTP safety check · 30-day warranty
                            </span>
                            <button
                              type="button"
                              onClick={() => handleBookService(activeCategory.id, skill.id)}
                              className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 active:scale-95 transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>Book Service</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="prompt-select-service"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-7 text-center space-y-1.5"
                >
                  <p className="text-sm sm:text-base font-semibold text-zinc-200">
                    Click any verified service above to view its sub-skills
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Compare upfront ₹ visit charges, repair durations, and book an Aadhaar-verified Rendal City technician directly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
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
              We are setting a new standard for home services exclusively across Rendal City.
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
              ★ Rendal Local Economy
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
                  <p className="text-xs text-zinc-500">Rendal City, Maharashtra (416203)</p>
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
              Real experiences from verified households across Rendal City.
            </p>
          </div>

          {/* Live Verified Rendal Reviews Only */}
          {liveReviews.length === 0 ? (
            <div className="p-10 rounded-3xl border border-zinc-800 bg-zinc-900/70 text-center max-w-2xl mx-auto space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Be the First to Review Repairo in Rendal City</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Every review shown here comes exclusively from verified completed bookings in Rendal City. Book a verified local specialist to share your real experience.
              </p>
              <div className="pt-2">
                <button
                  onClick={handleExploreServices}
                  className="min-h-[42px] px-6 py-2 rounded-full bg-emerald-500 text-zinc-950 font-bold text-xs sm:text-sm hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  Book a Rendal Specialist
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveReviews.slice(0, 6).map((r) => (
                <div
                  key={r.id}
                  className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900 flex flex-col justify-between space-y-4 shadow-md hover:border-[#00FF66]/60 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center text-amber-400 text-sm gap-1">
                      {'★'.repeat(Math.max(1, Math.min(5, Math.round(r.stars))))}
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed">
                      "{r.review}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-zinc-800">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 text-[#00FF66] font-bold text-xs flex items-center justify-center border border-zinc-700">
                      {(r.customerName || 'RC').slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-white">{r.customerName}</h4>
                      <p className="text-[10px] text-zinc-500">
                        {r.customerArea || 'Rendal City'} · {r.ratedAt} · Job #{r.bookingId}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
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
              <span>Which areas does Repairo service in Rendal City?</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${faqOpenIndex === 2 ? 'rotate-180 text-[#00FF66]' : 'text-zinc-500'}`} />
            </button>
            {faqOpenIndex === 2 && (
              <div className="px-5 pb-5 text-zinc-400 text-xs leading-relaxed border-t border-zinc-800/80 pt-3">
                Repairo is built exclusively for Rendal City (PIN 416203) — covering Bazar Peth, Shivaji Chowk, ST Stand Area, Hupari Road, Ichalkaranji Road, Hanuman Nagar, Powerloom Area, and all surrounding wards in Rendal with rapid doorstep dispatch.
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
              <li><a href="#services-section" className="hover:text-[#00FF66] transition-colors">Verified Services</a></li>
              <li><a href="#how-it-works" className="hover:text-[#00FF66] transition-colors">How It Works</a></li>
              <li><a href="#why-choose-us" className="hover:text-[#00FF66] transition-colors">Why Us</a></li>
              <li><button onClick={handleTeamSasAccess} className="hover:text-[#00FF66] transition-colors">Team SAS Command</button></li>
            </ul>
          </div>

          {/* Verified Services */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-xs">Verified Services</h4>
            <ul className="space-y-2">
              {verifiedCategories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectVerifiedCategory(cat.id, true)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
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
              <p>Main Road, Bazar Peth, Rendal City, Maharashtra 416203</p>
              <p><a href="mailto:support@repairo.in" className="hover:text-[#00FF66] transition-colors">support@repairo.in</a></p>
              <p><a href="tel:+919823045678" className="hover:text-[#00FF66] transition-colors">+91 98230 45678</a></p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-zinc-900 text-center text-[11px] text-zinc-600">
          © 2026 Repairo. Rendal City&apos;s Hyperlocal Home Service Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
