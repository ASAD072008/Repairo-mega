import { 
  SERVICE_CATEGORIES, 
  SAFETY_HAZARD_DATABASE 
} from '../data/mockData';
import {
  Booking,
  ProfessionalProfile,
  ServiceCategory,
  JobStatus,
  ExtraWorkRequest,
  Complaint,
  NotificationItem,
  CustomerReview,
  DigitalJobCard,
  Invoice,
  WarrantyRecord,
  AuthUser
} from '../types';
import {
  listenToBookings,
  listenToProfessionals,
  listenToComplaints,
  listenToReviews,
  listenToNotifications,
  saveBookingToFirestore,
  updateBookingInFirestore,
  saveProfessionalToFirestore,
  updateProfessionalInFirestore,
  deleteProfessionalFromFirestore,
  deleteReviewFromFirestore,
  saveComplaintToFirestore,
  updateComplaintInFirestore,
  saveReviewToFirestore,
  saveNotificationToFirestore
} from '../firebase/firestoreService';

class RepairoService {
  private categories: ServiceCategory[] = [...SERVICE_CATEGORIES];
  private professionals: ProfessionalProfile[] = [];
  private bookings: Booking[] = [];
  private complaints: Complaint[] = [];
  private reviews: CustomerReview[] = [];
  private notifications: NotificationItem[] = [];
  private listeners: (() => void)[] = [];

  private isFakePro(p: any): boolean {
    if (!p) return true;
    if (typeof p.id === 'string' && (p.id.startsWith('pro-pune-') || p.id === 'pro-1' || p.id === 'pro-2' || p.id === 'pro-3')) return true;
    if (['Sachin Waghmare', 'Vikas Jadhav', 'Pravin Shinde'].includes(p.name)) return true;
    return false;
  }

  private isFakeReview(r: any): boolean {
    if (!r) return true;
    if (r.review && (r.review.includes('Very polite technician. Diagnosed capacitor failure') || r.review.includes('test') || r.review.includes('demo'))) return true;
    if (r.professionalId && (r.professionalId.startsWith('pro-pune-') || r.professionalId === 'pro-1')) return true;
    return false;
  }

  constructor() {
    // 1. Hydrate from persistent local storage cache if available, strictly filtering out any fake data
    try {
      const storedPros = localStorage.getItem('repairo_real_pros');
      if (storedPros) {
        const parsed = JSON.parse(storedPros);
        this.professionals = Array.isArray(parsed) ? parsed.filter((p: any) => !this.isFakePro(p)) : [];
      }

      const storedBookings = localStorage.getItem('repairo_real_bookings');
      if (storedBookings) this.bookings = JSON.parse(storedBookings);

      const storedComplaints = localStorage.getItem('repairo_real_complaints');
      if (storedComplaints) this.complaints = JSON.parse(storedComplaints);

      const storedReviews = localStorage.getItem('repairo_real_reviews');
      if (storedReviews) {
        const parsed = JSON.parse(storedReviews);
        this.reviews = Array.isArray(parsed) ? parsed.filter((r: any) => !this.isFakeReview(r)) : [];
      }

      const storedNotifs = localStorage.getItem('repairo_real_notifs');
      if (storedNotifs) this.notifications = JSON.parse(storedNotifs);
    } catch {}

    // 2. Attach Real-Time Firestore listeners
    if (typeof window !== 'undefined') {
      listenToProfessionals((livePros) => {
        // Automatically purge any fake records from Firestore if found
        const fakes = (livePros || []).filter((p) => this.isFakePro(p));
        fakes.forEach((f) => {
          deleteProfessionalFromFirestore(f.id).catch(() => {});
        });

        const clean = (livePros || []).filter((p) => !this.isFakePro(p));
        this.professionals = clean;
        this.persistLocal('repairo_real_pros', clean);
        this.notify();
      });

      listenToBookings((liveBookings) => {
        this.bookings = liveBookings || [];
        this.persistLocal('repairo_real_bookings', this.bookings);
        this.notify();
      });

      listenToComplaints((liveComplaints) => {
        this.complaints = liveComplaints || [];
        this.persistLocal('repairo_real_complaints', this.complaints);
        this.notify();
      });

      listenToReviews((liveReviews) => {
        const fakes = (liveReviews || []).filter((r) => this.isFakeReview(r));
        fakes.forEach((f) => {
          deleteReviewFromFirestore(f.id).catch(() => {});
        });

        const clean = (liveReviews || []).filter((r) => !this.isFakeReview(r));
        this.reviews = clean;
        this.persistLocal('repairo_real_reviews', clean);
        this.notify();
      });

      listenToNotifications((liveNotifs) => {
        this.notifications = liveNotifs || [];
        this.persistLocal('repairo_real_notifs', this.notifications);
        this.notify();
      });
    }
  }

  private persistLocal(key: string, data: any) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  // --- Category & Skill Queries ---
  public getCategories(): ServiceCategory[] {
    return this.categories;
  }

  public getCategoryById(id: string): ServiceCategory | undefined {
    return this.categories.find((c) => c.id === id);
  }

  public getSkillById(skillId: string) {
    for (const cat of this.categories) {
      const match = cat.skills.find((s) => s.id === skillId);
      if (match) return { skill: match, category: cat };
    }
    return null;
  }

  // --- Real-time Professionals Management ---
  public getAllProfessionals(): ProfessionalProfile[] {
    return [...this.professionals];
  }

  public getVerifiedProfessionals(): ProfessionalProfile[] {
    return this.professionals.filter((p) => p.isVerified === true);
  }

  public getProfessionalById(id: string): ProfessionalProfile | undefined {
    return this.professionals.find((p) => p.id === id);
  }

  public getProfessionalForUser(user: AuthUser | null): ProfessionalProfile | undefined {
    if (!user) return undefined;
    const normalizedEmail = user.email?.trim().toLowerCase();
    return this.professionals.find((p) => {
      if (p.userId && p.userId === user.uid) return true;
      if (normalizedEmail && p.email && p.email.trim().toLowerCase() === normalizedEmail) return true;
      return false;
    });
  }

  public getProfessionalsBySkill(skillId: string, categoryId?: string): ProfessionalProfile[] {
    return this.professionals.filter((pro) => {
      if (!pro.isVerified) return false;
      const hasSkill = Array.isArray(pro.specializedSkills) && pro.specializedSkills.includes(skillId);
      const categoryMatch = Boolean(categoryId && pro.primaryCategory === categoryId);
      return hasSkill || categoryMatch;
    });
  }

  public registerProfessional(
    proData: Partial<ProfessionalProfile> & { name: string; primaryCategory: string; phone: string }
  ): ProfessionalProfile {
    const normalizedEmail = proData.email?.trim().toLowerCase();
    const existing = this.professionals.find(
      (p) =>
        (proData.userId && p.userId === proData.userId) ||
        (normalizedEmail && p.email && p.email.trim().toLowerCase() === normalizedEmail)
    );

    const id = existing?.id || proData.id || `pro-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const verifiedFlag = proData.isVerified !== undefined ? proData.isVerified : (existing?.isVerified ?? false);

    const newPro: ProfessionalProfile = {
      avatar: '',
      email: proData.email?.trim() || `${proData.name.toLowerCase().replace(/\s+/g, '.')}@repairo.in`,
      status: 'available',
      specializedSkills: [],
      distanceKm: 1.5,
      etaMinutes: 15,
      visitCharge: 99,
      experienceYears: 5,
      bio: 'Technician based in Rendal City.',
      rating: 5.0,
      totalReviews: 0,
      jobsCompleted: 0,
      onTimePercentage: 100,
      repeatCustomers: 0,
      responseRatePercentage: 100,
      totalEarningsToday: 0,
      totalEarningsMonth: 0,
      ...existing,
      ...proData,
      id,
      isVerified: verifiedFlag,
      badges: proData.badges || existing?.badges || [
        {
          id: `${id}-badge-verified`,
          title: verifiedFlag ? 'Verified Partner' : 'Pending KYC Review',
          description: verifiedFlag ? 'Identity and skill verified by Team SAS' : 'Awaiting Team SAS KYC approval',
          icon: 'ShieldCheck'
        }
      ]
    };

    if (existing) {
      this.professionals = this.professionals.map((p) => (p.id === id ? newPro : p));
    } else {
      this.professionals = [newPro, ...this.professionals];
    }

    this.persistLocal('repairo_real_pros', this.professionals);
    saveProfessionalToFirestore(newPro);

    if (!verifiedFlag && !existing) {
      this.addNotification({
        title: 'New Partner Awaiting Verification',
        message: `${newPro.name} registered for ${newPro.primaryCategory}. Review in Team SAS to verify.`,
        type: 'warning'
      });
    }

    this.notify();
    return newPro;
  }

  public updateProfessionalProfile(proId: string, updates: Partial<ProfessionalProfile>) {
    const pro = this.professionals.find((p) => p.id === proId);
    if (!pro) return;
    const updated: ProfessionalProfile = { ...pro, ...updates };
    this.professionals = this.professionals.map((p) => (p.id === proId ? updated : p));
    this.persistLocal('repairo_real_pros', this.professionals);
    updateProfessionalInFirestore(proId, updates);
    this.notify();
  }

  public setProfessionalAvailability(id: string, status: 'available' | 'busy' | 'offline') {
    const pro = this.professionals.find((p) => p.id === id);
    if (pro) {
      pro.status = status;
      this.persistLocal('repairo_real_pros', this.professionals);
      updateProfessionalInFirestore(id, { status });
      this.notify();
    }
  }

  public verifyProfessional(proId: string, isVerified: boolean) {
    const pro = this.professionals.find((p) => p.id === proId);
    if (pro) {
      pro.isVerified = isVerified;
      const updatedBadges = [
        {
          id: `${pro.id}-badge-verified`,
          title: isVerified ? 'Verified Partner' : 'Pending KYC Review',
          description: isVerified ? 'Identity and skill verified by Team SAS' : 'Awaiting Team SAS KYC approval',
          icon: 'ShieldCheck'
        }
      ];
      pro.badges = updatedBadges;
      this.persistLocal('repairo_real_pros', this.professionals);
      updateProfessionalInFirestore(proId, { isVerified, badges: updatedBadges });
      this.addNotification({
        title: isVerified ? 'Partner Verified & Live' : 'Partner Verification Revoked',
        message: isVerified
          ? `${pro.name} is now verified and visible to Customers.`
          : `${pro.name} has been moved back to Pending Verification.`,
        type: isVerified ? 'success' : 'warning'
      });
      this.notify();
    }
  }

  public toggleProSuspend(proId: string) {
    const pro = this.professionals.find((p) => p.id === proId);
    if (pro) {
      pro.status = pro.status === 'offline' ? 'available' : 'offline';
      this.persistLocal('repairo_real_pros', this.professionals);
      updateProfessionalInFirestore(proId, { status: pro.status });
      this.notify();
    }
  }

  public async deleteProfessional(id: string) {
    this.professionals = this.professionals.filter((p) => p.id !== id);
    this.persistLocal('repairo_real_pros', this.professionals);
    await deleteProfessionalFromFirestore(id);
    this.notify();
  }

  public async deleteReview(id: string) {
    this.reviews = this.reviews.filter((r) => r.id !== id);
    this.persistLocal('repairo_real_reviews', this.reviews);
    await deleteReviewFromFirestore(id);
    this.notify();
  }

  // --- Real-time Booking Operations ---
  public getBookings(): Booking[] {
    return [...this.bookings];
  }

  public getBookingById(id: string): Booking | undefined {
    return this.bookings.find((b) => b.id === id);
  }

  public getActiveCustomerBooking(customerId: string): Booking | undefined {
    return this.bookings.find(
      (b) => b.customerId === customerId && !['completed', 'cancelled'].includes(b.status)
    );
  }

  public getActiveProfessionalBooking(proId: string): Booking | undefined {
    return this.bookings.find(
      (b) => b.professionalId === proId && !['completed', 'cancelled'].includes(b.status)
    );
  }

  public createBooking(params: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    customerAddress: string;
    categoryId: string;
    skillId: string;
    problemDescription: string;
    priority: 'emergency' | 'urgent' | 'normal' | 'scheduled';
    selectedProfessionalId?: string;
  }): Booking {
    const skillData = this.getSkillById(params.skillId);
    const category = skillData?.category || this.getCategoryById(params.categoryId);
    const skill = skillData?.skill;

    // Pick verified registered professional: explicit selection or best matching verified pro
    let professional: ProfessionalProfile | undefined;
    if (params.selectedProfessionalId) {
      const explicit = this.getProfessionalById(params.selectedProfessionalId);
      if (explicit?.isVerified) {
        professional = explicit;
      }
    }
    if (!professional) {
      const matching = this.getProfessionalsBySkill(params.skillId, params.categoryId);
      const verifiedAll = this.getVerifiedProfessionals();
      professional =
        matching.find((p) => p.status === 'available') ||
        matching[0] ||
        verifiedAll.find((p) => p.status === 'available') ||
        verifiedAll[0];
    }

    const newId = `REP-${Math.floor(1000 + Math.random() * 9000)}`;
    const hazard = SAFETY_HAZARD_DATABASE[params.skillId];

    const newBooking: Booking = {
      id: newId,
      customerId: params.customerId,
      customerName: params.customerName,
      customerPhone: params.customerPhone,
      customerAddress: params.customerAddress,
      categoryId: params.categoryId,
      categoryName: category ? category.name : 'Home Service',
      skillId: params.skillId,
      skillName: skill ? skill.name : 'General Repair',
      problemDescription: params.problemDescription,
      priority: params.priority,
      status: professional ? 'accepted' : 'requested',
      createdAt: new Date().toISOString(),
      professionalId: professional?.id || null,
      ...(professional ? { professional } : {}),
      visitCharge: professional?.visitCharge || skill?.baseCharge || 99,
      estimatedCost: skill?.baseCharge || 99,
      ...(hazard ? { safetyWarning: { type: hazard.type, message: hazard.message } } : {})
    };

    this.bookings = [newBooking, ...this.bookings];
    this.persistLocal('repairo_real_bookings', this.bookings);
    saveBookingToFirestore(newBooking);

    this.addNotification({
      title: 'Real-time Service Booked',
      message: professional
        ? `Request #${newId} registered for ${newBooking.skillName}. ${professional.name} assigned.`
        : `Request #${newId} registered for ${newBooking.skillName}. Searching nearest verified partner.`,
      type: 'info'
    });

    this.notify();
    return newBooking;
  }

  public updateBookingStatus(bookingId: string, newStatus: JobStatus) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    booking.status = newStatus;
    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { status: newStatus });

    this.addNotification({
      title: `Booking #${bookingId} Updated`,
      message: `Job status is now ${newStatus.replace('_', ' ').toUpperCase()}`,
      type: newStatus === 'completed' ? 'success' : 'info'
    });

    this.notify();
  }

  public assignBookingToProfessional(bookingId: string, professional: ProfessionalProfile) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    booking.professionalId = professional.id;
    booking.professional = professional;
    booking.status = 'accepted';
    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, {
      professionalId: professional.id,
      professional: professional,
      status: 'accepted'
    });

    this.addNotification({
      title: 'Technician Dispatched',
      message: `${professional.name} accepted request #${bookingId}`,
      type: 'info'
    });

    this.notify();
  }

  // --- Real-time Extra Work Approval ---
  public requestExtraWork(
    bookingId: string, 
    costOrPartName: number | string, 
    reasonOrPrice?: string | number, 
    partNameOrLabor?: string | number, 
    description?: string
  ) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    let partName = 'Replacement Part';
    let partPrice = 350;
    let laborCharge = 150;
    let desc = 'Additional repair required';

    if (typeof costOrPartName === 'number') {
      partPrice = costOrPartName;
      desc = (reasonOrPrice as string) || desc;
      partName = (partNameOrLabor as string) || partName;
      laborCharge = 100;
    } else {
      partName = costOrPartName;
      partPrice = (reasonOrPrice as number) || 350;
      laborCharge = (partNameOrLabor as number) || 150;
      desc = description || desc;
    }

    const extra: ExtraWorkRequest = {
      id: `ext-${Date.now()}`,
      description: desc,
      partName,
      partPrice,
      laborCharge,
      totalAmount: partPrice + laborCharge,
      status: 'pending',
      requestedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    booking.extraWork = extra;
    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { extraWork: extra });

    this.addNotification({
      title: 'Extra Work Estimate Added',
      message: `Technician requested ₹${extra.totalAmount} for ${partName}. Customer approval required.`,
      type: 'warning'
    });

    this.notify();
  }

  public respondToExtraWork(bookingId: string, decision: 'approved' | 'rejected') {
    const booking = this.getBookingById(bookingId);
    if (!booking || !booking.extraWork) return;

    booking.extraWork.status = decision;
    if (decision === 'approved') {
      booking.estimatedCost += (booking.extraWork.totalAmount || 0);
    }

    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { 
      extraWork: booking.extraWork,
      estimatedCost: booking.estimatedCost 
    });

    this.addNotification({
      title: decision === 'approved' ? 'Extra Work Approved' : 'Extra Work Rejected',
      message: `Customer decided: ${decision.toUpperCase()} for ${booking.extraWork.partName}`,
      type: decision === 'approved' ? 'success' : 'alert'
    });

    this.notify();
  }

  // --- Real-time Service Proof ---
  public uploadServiceProof(bookingId: string, type: 'before' | 'after', photoUrl: string, notes: string) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    if (!booking.proof) {
      booking.proof = {
        beforePhoto: '',
        beforePhotoUrl: '',
        afterPhoto: '',
        afterPhotoUrl: '',
        beforeNotes: '',
        afterNotes: '',
        recordedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      };
    }

    if (type === 'before') {
      booking.proof.beforePhoto = photoUrl;
      booking.proof.beforePhotoUrl = photoUrl;
      booking.proof.beforeNotes = notes;
    } else {
      booking.proof.afterPhoto = photoUrl;
      booking.proof.afterPhotoUrl = photoUrl;
      booking.proof.afterNotes = notes;
    }

    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { proof: booking.proof });
    this.notify();
  }

  // --- Real-time Job Completion & Invoice ---
  public completeJob(bookingId: string, partsUsed: string[], partsCost: number, customerSignatureName: string) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    const extraApproved: number = (booking.extraWork && booking.extraWork.status === 'approved' && booking.extraWork.totalAmount) ? booking.extraWork.totalAmount : 0;
    const total: number = booking.visitCharge + partsCost + extraApproved;

    const jobCard: DigitalJobCard = {
      id: `JC-${booking.id.replace('REP-', '')}`,
      jobId: booking.id,
      bookingId: booking.id,
      problemSummary: booking.problemDescription || booking.skillName,
      categoryName: booking.categoryName,
      requiredSkillName: booking.skillName,
      professionalName: booking.professional?.name || 'Assigned Technician',
      professionalId: booking.professionalId || 'unassigned',
      customerName: customerSignatureName || booking.customerName,
      customerAddress: booking.customerAddress,
      bookingTime: '08:30 AM',
      arrivalTime: '09:05 AM',
      inspectionCharge: booking.visitCharge,
      repairCharge: extraApproved,
      partsUsed,
      partsCost,
      approvedExtraCharge: extraApproved,
      totalAmount: total,
      status: 'completed'
    };

    const invoice: Invoice = {
      id: `INV-${booking.id}`,
      jobId: booking.id,
      bookingId: booking.id,
      invoiceNumber: `INV-${booking.id}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      customerName: booking.customerName,
      customerPhone: booking.customerPhone,
      customerAddress: booking.customerAddress,
      professionalName: booking.professional?.name || 'Assigned Technician',
      professionalId: booking.professionalId || 'unassigned',
      serviceTitle: `${booking.categoryName} - ${booking.skillName}`,
      categoryName: booking.categoryName,
      skillName: booking.skillName,
      inspectionFee: booking.visitCharge,
      laborFee: extraApproved,
      partsList: partsUsed.map(name => ({ name, cost: partsCost })),
      additionalApprovedWorkFee: extraApproved,
      discount: 0,
      tax: Math.round(total * 0.18),
      totalAmount: total + Math.round(total * 0.18),
      grandTotal: total + Math.round(total * 0.18),
      paymentMethod: 'UPI',
      paymentStatus: 'Paid'
    };

    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 90);
    const warranty: WarrantyRecord = {
      id: `WAR-${booking.id.replace('REP-', '')}`,
      jobId: booking.id,
      serviceName: `${booking.categoryName} Repair`,
      categoryName: booking.categoryName,
      professionalName: booking.professional?.name || 'Assigned Technician',
      serviceDate: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      partsCovered: partsUsed,
      warrantyDurationDays: 90,
      warrantyEndDate: expiry.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      terms: '90-day peace of mind guarantee. Free re-inspection if issue recurs.',
      isActive: true
    };

    booking.jobCard = jobCard;
    booking.invoice = invoice;
    booking.warranty = warranty;
    booking.status = 'completed';

    if (booking.professional) {
      booking.professional.jobsCompleted += 1;
      booking.professional.totalEarningsToday += total;
      updateProfessionalInFirestore(booking.professional.id, {
        jobsCompleted: booking.professional.jobsCompleted,
        totalEarningsToday: booking.professional.totalEarningsToday
      });
    }

    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, {
      jobCard,
      invoice,
      warranty,
      status: 'completed'
    });

    this.addNotification({
      title: 'Job Completed',
      message: `Invoice #${invoice.invoiceNumber} & 90-day warranty card ready.`,
      type: 'success'
    });

    this.notify();
  }

  public completeService(bookingId: string) {
    this.completeJob(bookingId, [], 0, '');
  }

  public uploadProof(bookingId: string, proofData: { beforePhotoUrl?: string; beforeNotes?: string; afterPhotoUrl?: string; afterNotes?: string; beforeTimestamp?: string; afterTimestamp?: string }) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;
    booking.proof = {
      beforePhoto: proofData.beforePhotoUrl || '',
      beforePhotoUrl: proofData.beforePhotoUrl || '',
      afterPhoto: proofData.afterPhotoUrl || '',
      afterPhotoUrl: proofData.afterPhotoUrl || '',
      beforeNotes: proofData.beforeNotes || '',
      afterNotes: proofData.afterNotes || '',
      beforeTimestamp: proofData.beforeTimestamp || '',
      afterTimestamp: proofData.afterTimestamp || '',
      recordedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };
    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { proof: booking.proof });
    this.notify();
  }

  public triggerAutoReassignment(bookingId: string) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    // Find another verified available pro
    const altPro = this.professionals.find(
      (p) => p.isVerified && p.id !== booking.professionalId && p.status === 'available'
    );
    if (altPro) {
      booking.reassignedFrom = booking.professional?.name || 'Previous Technician';
      booking.reassignmentReason = 'Technician was busy or declined request';
      booking.professionalId = altPro.id;
      booking.professional = altPro;
      booking.status = 'accepted';
    } else {
      booking.reassignedFrom = booking.professional?.name || 'Previous Technician';
      booking.reassignmentReason = 'Searching next verified technician nearby';
      booking.professionalId = null;
      booking.professional = undefined;
      booking.status = 'searching';
    }

    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, {
      professionalId: booking.professionalId,
      ...(booking.professional ? { professional: booking.professional } : {}),
      status: booking.status,
      reassignedFrom: booking.reassignedFrom,
      reassignmentReason: booking.reassignmentReason
    });
    this.notify();
  }

  // --- Real-time Verified Reviews & Feedbacks ---
  public submitRating(bookingId: string, stars: number, reviewText: string) {
    const booking = this.getBookingById(bookingId);
    if (!booking) return;

    const ratedAt = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    booking.customerRating = {
      stars,
      review: reviewText,
      ratedAt
    };

    const realReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      bookingId,
      professionalId: booking.professionalId || 'unassigned',
      professionalName: booking.professional?.name || 'Assigned Technician',
      customerName: booking.customerName,
      customerArea: booking.customerAddress.split(',').pop()?.trim() || 'Rendal City',
      stars,
      review: reviewText,
      ratedAt
    };

    this.reviews.unshift(realReview);
    this.persistLocal('repairo_real_reviews', this.reviews);
    saveReviewToFirestore(realReview);

    if (booking.professional) {
      const prevTotal = booking.professional.totalReviews || 0;
      const prevRating = booking.professional.rating || 5.0;
      const newTotal = prevTotal + 1;
      const newRating = Number(((prevRating * prevTotal + stars) / newTotal).toFixed(1));

      booking.professional.totalReviews = newTotal;
      booking.professional.rating = newRating;
      updateProfessionalInFirestore(booking.professional.id, {
        totalReviews: newTotal,
        rating: newRating
      });
    }

    this.persistLocal('repairo_real_bookings', this.bookings);
    updateBookingInFirestore(bookingId, { customerRating: booking.customerRating });

    this.notify();
  }

  public getAllReviews(): CustomerReview[] {
    return [...this.reviews];
  }

  public getReviewsForProfessional(proId: string): CustomerReview[] {
    return this.reviews.filter((r) => r.professionalId === proId);
  }

  // --- Real-time Complaints ---
  public getComplaints(): Complaint[] {
    return [...this.complaints];
  }

  public createComplaint(data: Omit<Complaint, 'id' | 'date' | 'status'>) {
    const newComplaint: Complaint = {
      id: `CMP-${Date.now().toString().slice(-4)}`,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Open',
      ...data
    };
    this.complaints = [newComplaint, ...this.complaints];
    this.persistLocal('repairo_real_complaints', this.complaints);
    saveComplaintToFirestore(newComplaint);
    this.notify();
  }

  public resolveComplaint(complaintId: string, notes: string) {
    const cmp = this.complaints.find((c) => c.id === complaintId);
    if (cmp) {
      cmp.status = 'Resolved';
      cmp.resolutionNotes = notes;
      this.persistLocal('repairo_real_complaints', this.complaints);
      updateComplaintInFirestore(complaintId, { status: 'Resolved', resolutionNotes: notes });
      this.notify();
    }
  }

  // --- Real-time Notifications ---
  public getNotifications(): NotificationItem[] {
    return [...this.notifications];
  }

  public addNotification(item: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) {
    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      ...item,
      timestamp: 'Just now',
      read: false
    };
    this.notifications.unshift(notif);
    this.persistLocal('repairo_real_notifs', this.notifications);
    saveNotificationToFirestore(notif);
    this.notify();
  }

  public markNotificationsRead() {
    this.notifications.forEach((n) => (n.read = true));
    this.persistLocal('repairo_real_notifs', this.notifications);
    this.notify();
  }
}

export const repairoService = new RepairoService();
