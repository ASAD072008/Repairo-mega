import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Language,
  Booking,
  ProfessionalProfile,
  AuthUser,
  Complaint,
  CustomerReview,
  NotificationItem
} from '../types';
import { repairoService } from '../services/repairoService';
import { loginWithGooglePopup, logoutUser, onAuthUserChanged } from '../firebase/authService';
import { subscribeFirestoreErrors } from '../firebase/firestoreService';

interface AppContextType {
  currentView: 'landing' | 'portal';
  setCurrentView: (view: 'landing' | 'portal') => void;
  role: UserRole;
  loggedInRole: UserRole | null;
  setRole: (role: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  seniorMode: boolean;
  setSeniorMode: (enabled: boolean) => void;
  user: AuthUser | null;
  loginWithGoogle: (targetRole?: UserRole) => Promise<{ success: boolean; error?: string; isUnauthorizedDomain?: boolean; domain?: string }>;
  loginWithAccount: (email: string, displayName?: string, phoneNumber?: string, address?: string, targetRole?: UserRole) => void;
  updateUserProfile: (updates: { displayName?: string; phoneNumber?: string; address?: string }) => void;
  logout: () => Promise<void>;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  currentCustomerTab: 'home' | 'services' | 'bookings' | 'history' | 'profile';
  setCurrentCustomerTab: (tab: 'home' | 'services' | 'bookings' | 'history' | 'profile') => void;
  currentProTab: 'dashboard' | 'requests' | 'active_job' | 'earnings' | 'reputation';
  setCurrentProTab: (tab: 'dashboard' | 'requests' | 'active_job' | 'earnings' | 'reputation') => void;
  currentAdminTab: 'overview' | 'requests' | 'professionals' | 'complaints' | 'categories' | 'analytics';
  setCurrentAdminTab: (tab: 'overview' | 'requests' | 'professionals' | 'complaints' | 'categories' | 'analytics') => void;
  activeBooking: Booking | null;
  setActiveBooking: (b: Booking | null) => void;
  selectedSkillForBooking: { skillId: string; categoryId: string } | null;
  setSelectedSkillForBooking: (val: { skillId: string; categoryId: string } | null) => void;
  t: (key: string) => string;
  // Modal controllers
  isReportModalOpen: boolean;
  setIsReportModalOpen: (open: boolean) => void;
  isApprovalModalOpen: boolean;
  setIsApprovalModalOpen: (open: boolean) => void;
  isProofModalOpen: boolean;
  setIsProofModalOpen: (open: boolean) => void;
  isJobCardModalOpen: boolean;
  setIsJobCardModalOpen: (open: boolean) => void;
  isInvoiceModalOpen: boolean;
  setIsInvoiceModalOpen: (open: boolean) => void;
  isWarrantyModalOpen: boolean;
  setIsWarrantyModalOpen: (open: boolean) => void;
  isRatingModalOpen: boolean;
  setIsRatingModalOpen: (open: boolean) => void;
  isSafetyWarningOpen: boolean;
  setIsSafetyWarningOpen: (open: boolean) => void;
  safetyWarningContent: { title: string; message: string; type: string } | null;
  setSafetyWarningContent: (data: { title: string; message: string; type: string } | null) => void;
  // Live real-time synced Firestore collections
  professionals: ProfessionalProfile[];
  verifiedProfessionals: ProfessionalProfile[];
  bookings: Booking[];
  complaints: Complaint[];
  reviews: CustomerReview[];
  notifications: NotificationItem[];
  syncError: string | null;
  clearSyncError: () => void;
  // Repeat service preload
  preloadRepeatService: (booking: Booking) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    brand: 'Repairo',
    tagline: 'Hyperlocal Verified Home Services',
    customer: 'Customer',
    professional: 'Professional',
    admin: 'Admin',
    switchRole: 'Switch Role',
    seniorMode: 'Senior Mode',
    language: 'Language',
    emergencyService: 'Emergency Service',
    whatHelpNeeded: 'What do you need help with?',
    searchPlaceholder: 'Search problem e.g. fan speed, tap leak, AC cooling...',
    activeService: 'Active Service Request',
    recentServices: 'Recent Services',
    bookAgain: 'Book Again',
    nearbyPros: 'Verified Nearby Professionals',
    skillMatching: 'Skill-Level Matching',
    matchingSkillDesc: 'Professionals certified for your exact repair requirement',
    verifiedBadge: 'Verified',
    jobsCompleted: 'jobs completed',
    onTimeArrival: 'on-time arrivals',
    repeatCustomers: 'repeat customers',
    visitCharge: 'Visit Charge',
    eta: 'ETA',
    bookNow: 'Book Now',
    viewProfile: 'View Profile',
    originalEstimate: 'Original Estimate',
    additionalWork: 'Additional Work',
    approvalRequired: 'Customer approval required before adding extra work',
    approve: 'Approve',
    reject: 'Reject',
    beforeAfterProof: 'Before / After Service Proof',
    digitalJobCard: 'Digital Job Card',
    digitalInvoice: 'Digital Invoice',
    warrantyRecord: 'Warranty Record',
    autoReassigning: 'Your previous professional became unavailable. Repairo is finding the next suitable professional nearby.',
    findingPro: 'Searching nearest verified technician...',
    cancelRequest: 'Cancel Request',
    liveTracking: 'Live Tracking',
    statusBooked: 'Booked',
    statusAccepted: 'Accepted',
    statusOnWay: 'On the Way',
    statusArrived: 'Arrived',
    statusInProgress: 'Service in Progress',
    statusCompleted: 'Completed',
    statusCancelled: 'Cancelled',
    statusWaitingApproval: 'Waiting for Approval',
    safetyNotice: 'Safety Alert: Hazard Precaution',
    iUnderstand: 'I Understand & Will Maintain Distance',
    reportProblem: 'Report a Problem',
    selectCategory: 'Select Service Category',
    selectSkill: 'Select Specific Skill',
    describeIssue: 'Describe the Problem',
    selectPriority: 'Service Priority',
    emergency: 'Emergency (15 min response)',
    urgent: 'Urgent (Within 1 hour)',
    normal: 'Normal (Today)',
    scheduled: 'Scheduled for Later',
    earningsToday: 'Today\'s Earnings',
    available: 'Available for Jobs',
    offline: 'Offline / On Break',
    acceptJob: 'Accept Job',
    declineJob: 'Decline',
    updateStatus: 'Update Job Status',
    uploadProof: 'Upload Service Proof',
    completeService: 'Complete & Generate Job Card',
    requestExtraWork: 'Request Extra Work Approval',
    adminOverview: 'Admin Control Center',
    totalActiveRequests: 'Active Requests',
    availableTechnicians: 'Available Pros',
    totalCompleted: 'Completed Today',
    complaintCenter: 'Complaint Resolution',
    verifyPro: 'Verify Professional'
  },
  hi: {
    brand: 'Repairo',
    tagline: 'विश्वसनीय घरेलू सेवा मंच',
    customer: 'ग्राहक',
    professional: 'कारीगर (प्रो)',
    admin: 'प्रशासक',
    switchRole: 'भूमिका बदलें',
    seniorMode: 'वरिष्ठ नागरिक मोड',
    language: 'भाषा',
    emergencyService: 'आपातकालीन सेवा',
    whatHelpNeeded: 'आपको किस सेवा की आवश्यकता है?',
    searchPlaceholder: 'समस्या खोजें जैसे: पंखा, नल रिसाव, एसी कूलिंग...',
    activeService: 'सक्रिय सेवा अनुरोध',
    recentServices: 'हालिया सेवाएँ',
    bookAgain: 'दोबारा बुक करें',
    nearbyPros: 'नजदीकी सत्यापित पेशेवर',
    skillMatching: 'कौशल-आधारित मिलान',
    matchingSkillDesc: 'आपकी सटीक आवश्यकता के लिए कुशल व सत्यापित पेशेवर',
    verifiedBadge: 'सत्यापित',
    jobsCompleted: 'काम पूरे किए',
    onTimeArrival: 'समय पर आगमन',
    repeatCustomers: 'बार-बार बुलाने वाले ग्राहक',
    visitCharge: 'विजिट शुल्क',
    eta: 'पहुंचने का समय',
    bookNow: 'बुक करें',
    viewProfile: 'प्रोफ़ाइल देखें',
    originalEstimate: 'मूल अनुमान',
    additionalWork: 'अतिरिक्त कार्य',
    approvalRequired: 'अतिरिक्त काम जोड़ने से पहले ग्राहक की मंजूरी अनिवार्य है',
    approve: 'मंजूर करें',
    reject: 'अस्वीकार करें',
    beforeAfterProof: 'काम से पहले / बाद का प्रमाण',
    digitalJobCard: 'डिजिटल जॉब कार्ड',
    digitalInvoice: 'डिजिटल बिल (इनवॉइस)',
    warrantyRecord: 'वारंटी रिकॉर्ड',
    autoReassigning: 'आपका पूर्व पेशेवर अनुपलब्ध हो गया है। रिपैरो तुरंत नजदीकी दूसरा कुशल पेशेवर खोज रहा है।',
    findingPro: 'निकटतम सत्यापित पेशेवर की खोज जारी है...',
    cancelRequest: 'अनुरोध रद्द करें',
    liveTracking: 'लाइव ट्रैकिंग',
    statusBooked: 'बुक किया गया',
    statusAccepted: 'स्वीकार किया',
    statusOnWay: 'रास्ते में हैं',
    statusArrived: 'पहुंच गए',
    statusInProgress: 'काम चालू है',
    statusCompleted: 'पूरा हुआ',
    statusCancelled: 'रद्द किया',
    statusWaitingApproval: 'मंजूरी की प्रतीक्षा',
    safetyNotice: 'सुरक्षा चेतावनी: सावधानी बरतें',
    iUnderstand: 'मैं समझ गया, सुरक्षित दूरी रखूँगा',
    reportProblem: 'समस्या दर्ज करें',
    selectCategory: 'श्रेणी चुनें',
    selectSkill: 'सटीक कौशल चुनें',
    describeIssue: 'समस्या का विवरण दें',
    selectPriority: 'प्राथमिकता चुनें',
    emergency: 'आपातकालीन (15 मिनट)',
    urgent: 'अति आवश्यक (1 घंटे में)',
    normal: 'सामान्य (आज)',
    scheduled: 'बाद के लिए निर्धारित',
    earningsToday: 'आज की कमाई',
    available: 'काम के लिए उपलब्ध',
    offline: 'ऑफ़लाइन',
    acceptJob: 'काम स्वीकार करें',
    declineJob: 'अस्वीकार',
    updateStatus: 'स्थिति अपडेट करें',
    uploadProof: 'कार्य प्रमाण अपलोड करें',
    completeService: 'काम पूरा करें व बिल बनाएं',
    requestExtraWork: 'अतिरिक्त काम की मंजूरी मांगें',
    adminOverview: 'प्रशासन नियंत्रण केंद्र',
    totalActiveRequests: 'सक्रिय अनुरोध',
    availableTechnicians: 'उपलब्ध पेशेवर',
    totalCompleted: 'आज पूर्ण हुए',
    complaintCenter: 'शिकायत निवारण',
    verifyPro: 'पेशेवर सत्यापित करें'
  },
  mr: {
    brand: 'Repairo',
    tagline: 'घरोघरी तत्पर व विश्वासार्ह सेवा',
    customer: 'ग्राहक',
    professional: 'तंत्रज्ञ (प्रो)',
    admin: 'प्रशासक',
    switchRole: 'भूमिका बदला',
    seniorMode: 'ज्येष्ठ नागरिक मोड',
    language: 'भाषा',
    emergencyService: 'तातडीची सेवा',
    whatHelpNeeded: 'आपल्याला कशासाठी मदत हवी आहे?',
    searchPlaceholder: 'समस्या शोधा उदा. पंखा, नळ गळती, एसी कूलिंग...',
    activeService: 'सक्रिय सेवा विनंती',
    recentServices: 'मागील सेवा',
    bookAgain: 'पुन्हा बुक करा',
    nearbyPros: 'जवळपासचे पडताळलेले तंत्रज्ञ',
    skillMatching: 'कौशल्यानुसार निवड',
    matchingSkillDesc: 'आपल्या दुरुस्तीसाठी खास प्रशिक्षित तंत्रज्ञ',
    verifiedBadge: 'प्रमाणित',
    jobsCompleted: 'कामे पूर्ण',
    onTimeArrival: 'वेळेवर पोहोचणे',
    repeatCustomers: 'पुन्हा संपर्क करणारे ग्राहक',
    visitCharge: 'भेट शुल्क',
    eta: 'अंदाजे वेळ',
    bookNow: 'आता बुक करा',
    viewProfile: 'माहिती पहा',
    originalEstimate: 'मूळ अंदाज',
    additionalWork: 'अतिरिक्त काम',
    approvalRequired: 'अतिरिक्त कामासाठी ग्राहकाची पूर्वपरवानगी आवश्यक आहे',
    approve: 'मंजूर करा',
    reject: 'नाकारा',
    beforeAfterProof: 'कामापूर्वी / कामानंतरचा पुरावा',
    digitalJobCard: 'डिजिटल जॉब कार्ड',
    digitalInvoice: 'डिजिटल पावती',
    warrantyRecord: 'वॉरंटी नोंदी',
    autoReassigning: 'आपले पूर्वीचे तंत्रज्ञ अनुपलब्ध झाले आहेत. रिपॅरो तत्काळ जवळचा दुसरा तंत्रज्ञ शोधत आहे.',
    findingPro: 'जवळपासच्या तंत्रज्ञाचा शोध सुरू आहे...',
    cancelRequest: 'विनंती रद्द करा',
    liveTracking: 'थेट मागोवा',
    statusBooked: 'नोंदणी झाली',
    statusAccepted: 'स्वीकारले',
    statusOnWay: 'मार्गावर आहेत',
    statusArrived: 'पोहोचले',
    statusInProgress: 'काम सुरू आहे',
    statusCompleted: 'पूर्ण झाले',
    statusCancelled: 'रद्द झाले',
    statusWaitingApproval: 'मंजुरीची प्रतीक्षा',
    safetyNotice: 'सुरक्षा सूचना: खबरदारी घ्या',
    iUnderstand: 'मला समजले, सुरक्षित अंतर ठेवेन',
    reportProblem: 'समस्या नोंदवा',
    selectCategory: 'प्रवर्ग निवडा',
    selectSkill: 'विशिष्ट कौशल्य निवडा',
    describeIssue: 'समस्येचे वर्णन करा',
    selectPriority: 'प्राधान्य निवडा',
    emergency: 'तातडीचे (१५ मिनिटे)',
    urgent: 'महत्त्वाचे (१ तासात)',
    normal: 'नेहमीचे (आज)',
    scheduled: 'नंतरच्या वेळेसाठी',
    earningsToday: 'आजची कमाई',
    available: 'कामासाठी उपलब्ध',
    offline: 'ऑफलाईन',
    acceptJob: 'काम स्वीकारा',
    declineJob: 'नाकारा',
    updateStatus: 'स्थिती बदला',
    uploadProof: 'कामाचा पुरावा जोडा',
    completeService: 'काम पूर्ण करून बिल द्या',
    requestExtraWork: 'अतिरिक्त कामाची परवानगी मागा',
    adminOverview: 'प्रशासक नियंत्रण कक्ष',
    totalActiveRequests: 'सक्रिय विनंत्या',
    availableTechnicians: 'उपलब्ध तंत्रज्ञ',
    totalCompleted: 'आज पूर्ण झालेली कामे',
    complaintCenter: 'तक्रार निवारण',
    verifyPro: 'तंत्रज्ञ प्रमाणित करा'
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<'landing' | 'portal'>('landing');

  // Persisted authenticated role (customer | professional | admin)
  const [loggedInRole, setLoggedInRole] = useState<UserRole | null>(() => {
    try {
      const savedUser = localStorage.getItem('repairo_user');
      const savedRole = localStorage.getItem('repairo_role') as UserRole | null;
      if (savedUser && (savedRole === 'customer' || savedRole === 'professional' || savedRole === 'admin')) {
        return savedRole;
      }
      return savedUser ? 'customer' : null;
    } catch {
      return null;
    }
  });

  const [role, setRoleState] = useState<UserRole>(() => {
    try {
      const savedUser = localStorage.getItem('repairo_user');
      const savedRole = localStorage.getItem('repairo_role') as UserRole | null;
      if (savedUser && (savedRole === 'customer' || savedRole === 'professional' || savedRole === 'admin')) {
        return savedRole;
      }
      return 'customer';
    } catch {
      return 'customer';
    }
  });

  // Strict Role Lock (Option 3): Only Team SAS ('admin') can inspect other panels
  const setRole = (nextRole: UserRole) => {
    if (loggedInRole === 'admin') {
      setRoleState(nextRole);
    } else if (loggedInRole) {
      setRoleState(loggedInRole);
    }
  };

  const [language, setLanguage] = useState<Language>('en');
  const [seniorMode, setSeniorMode] = useState<boolean>(false);

  const [currentCustomerTab, setCurrentCustomerTab] = useState<'home' | 'services' | 'bookings' | 'history' | 'profile'>('home');
  const [currentProTab, setCurrentProTab] = useState<'dashboard' | 'requests' | 'active_job' | 'earnings' | 'reputation'>('dashboard');
  const [currentAdminTab, setCurrentAdminTab] = useState<'overview' | 'requests' | 'professionals' | 'complaints' | 'categories' | 'analytics'>('overview');

  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [selectedSkillForBooking, setSelectedSkillForBooking] = useState<{ skillId: string; categoryId: string } | null>(null);

  // Authentication State
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem('repairo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  // Login must be shown when opening if not logged in
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('repairo_user');
      return !saved;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const unsubscribe = onAuthUserChanged((firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          localStorage.setItem('repairo_user', JSON.stringify(firebaseUser));
        } catch {}
      }
    });
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async (targetRole: UserRole = 'customer') => {
    const result = await loginWithGooglePopup();
    if (result.user) {
      setUser(result.user);
      setLoggedInRole(targetRole);
      setRoleState(targetRole);
      if (targetRole !== 'customer') setSeniorMode(false);
      setCurrentView('portal');
      try {
        localStorage.setItem('repairo_user', JSON.stringify(result.user));
        localStorage.setItem('repairo_role', targetRole);
      } catch {}
      setIsLoginModalOpen(false);
      return { success: true };
    }
    return { 
      success: false, 
      error: result.error, 
      isUnauthorizedDomain: result.isUnauthorizedDomain,
      domain: result.domain 
    };
  };

  const loginWithAccount = (email: string, displayName?: string, phoneNumber?: string, address?: string, targetRole: UserRole = 'customer') => {
    const cleanEmail = email.trim();
    const formattedName = displayName?.trim() || (cleanEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()));
    const accountUser: AuthUser = {
      uid: `usr_${Date.now()}`,
      displayName: formattedName || 'Repairo User',
      email: cleanEmail,
      photoURL: null,
      phoneNumber: phoneNumber?.trim() || null,
      address: address?.trim() || 'Rendal City, Maharashtra (416203)',
      providerId: cleanEmail.endsWith('@gmail.com') ? 'google.com' : 'password'
    };
    setUser(accountUser);
    setLoggedInRole(targetRole);
    setRoleState(targetRole);
    if (targetRole !== 'customer') setSeniorMode(false);
    setCurrentView('portal');
    try {
      localStorage.setItem('repairo_user', JSON.stringify(accountUser));
      localStorage.setItem('repairo_role', targetRole);
    } catch {}
    setIsLoginModalOpen(false);
  };

  const updateUserProfile = (updates: { displayName?: string; phoneNumber?: string; address?: string }) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated: AuthUser = {
        ...prev,
        displayName: updates.displayName !== undefined ? updates.displayName : prev.displayName,
        phoneNumber: updates.phoneNumber !== undefined ? updates.phoneNumber : prev.phoneNumber,
        address: updates.address !== undefined ? updates.address : prev.address
      };
      try {
        localStorage.setItem('repairo_user', JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
    setLoggedInRole(null);
    setRoleState('customer');
    setSeniorMode(false);
    setCurrentView('landing');
    setIsLoginModalOpen(true);
    try {
      localStorage.removeItem('repairo_user');
      localStorage.removeItem('repairo_role');
    } catch {}
  };

  // Modals
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [isProofModalOpen, setIsProofModalOpen] = useState(false);
  const [isJobCardModalOpen, setIsJobCardModalOpen] = useState(false);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isWarrantyModalOpen, setIsWarrantyModalOpen] = useState(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isSafetyWarningOpen, setIsSafetyWarningOpen] = useState(false);
  const [safetyWarningContent, setSafetyWarningContent] = useState<{ title: string; message: string; type: string } | null>(null);

  // Live real-time Firestore synced collections
  const [professionals, setProfessionals] = useState<ProfessionalProfile[]>(() => repairoService.getAllProfessionals());
  const [bookings, setBookings] = useState<Booking[]>(() => repairoService.getBookings());
  const [complaints, setComplaints] = useState<Complaint[]>(() => repairoService.getComplaints());
  const [reviews, setReviews] = useState<CustomerReview[]>(() => repairoService.getAllReviews());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => repairoService.getNotifications());
  const [syncError, setSyncError] = useState<string | null>(null);
  const clearSyncError = () => setSyncError(null);

  const verifiedProfessionals = professionals.filter((p) => p.isVerified === true);

  // Subscribe to Firestore errors so blocked reads/writes are never silent
  useEffect(() => {
    return subscribeFirestoreErrors((info) => {
      if (info.error.toLowerCase().includes('permission') || info.error.toLowerCase().includes('missing or insufficient')) {
        setSyncError(`Firebase Firestore permission blocked (${info.operationType} on ${info.path || 'database'}). Check Firestore Rules in your repairo-g30 project.`);
      } else if (info.error.toLowerCase().includes('offline') || info.error.toLowerCase().includes('unavailable')) {
        setSyncError('Unable to reach Firebase Firestore right now. Changes are saved locally and will retry automatically.');
      } else {
        setSyncError(`Firebase sync issue (${info.path || 'database'}): ${info.error}`);
      }
    });
  }, []);

  // Sync all live collections + active booking in real time
  useEffect(() => {
    const syncLiveState = () => {
      const livePros = repairoService.getAllProfessionals();
      const liveBookings = repairoService.getBookings();
      setProfessionals(livePros);
      setBookings(liveBookings);
      setComplaints(repairoService.getComplaints());
      setReviews(repairoService.getAllReviews());
      setNotifications(repairoService.getNotifications());

      let nextActive: Booking | undefined;
      if (role === 'professional') {
        const myPro = repairoService.getProfessionalForUser(user);
        if (myPro) {
          nextActive = repairoService.getActiveProfessionalBooking(myPro.id);
        }
      } else if (role === 'customer') {
        if (user?.uid) {
          nextActive = repairoService.getActiveCustomerBooking(user.uid);
        }
        if (!nextActive && user?.displayName) {
          nextActive = liveBookings.find(
            (b) =>
              b.customerName.toLowerCase() === user.displayName?.toLowerCase() &&
              !['completed', 'cancelled'].includes(b.status)
          );
        }
      } else {
        nextActive = liveBookings.find((b) => !['completed', 'cancelled'].includes(b.status)) || liveBookings[0];
      }

      setActiveBooking((prev) => {
        if (nextActive) return { ...nextActive };
        if (prev) {
          const refreshedPrev = liveBookings.find((b) => b.id === prev.id);
          if (refreshedPrev) return { ...refreshedPrev };
        }
        return null;
      });
    };

    syncLiveState();
    return repairoService.subscribe(syncLiveState);
  }, [role, user?.uid, user?.email, user?.displayName]);

  const t = (key: string): string => {
    return TRANSLATIONS[language]?.[key] || TRANSLATIONS.en[key] || key;
  };

  const preloadRepeatService = (booking: Booking) => {
    setSelectedSkillForBooking({
      skillId: booking.skillId,
      categoryId: booking.categoryId
    });
    setIsReportModalOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        role,
        loggedInRole,
        setRole,
        language,
        setLanguage,
        seniorMode,
        setSeniorMode,
        user,
        loginWithGoogle,
        loginWithAccount,
        updateUserProfile,
        logout,
        isLoginModalOpen,
        setIsLoginModalOpen,
        currentCustomerTab,
        setCurrentCustomerTab,
        currentProTab,
        setCurrentProTab,
        currentAdminTab,
        setCurrentAdminTab,
        activeBooking,
        setActiveBooking,
        selectedSkillForBooking,
        setSelectedSkillForBooking,
        t,
        isReportModalOpen,
        setIsReportModalOpen,
        isApprovalModalOpen,
        setIsApprovalModalOpen,
        isProofModalOpen,
        setIsProofModalOpen,
        isJobCardModalOpen,
        setIsJobCardModalOpen,
        isInvoiceModalOpen,
        setIsInvoiceModalOpen,
        isWarrantyModalOpen,
        setIsWarrantyModalOpen,
        isRatingModalOpen,
        setIsRatingModalOpen,
        isSafetyWarningOpen,
        setIsSafetyWarningOpen,
        safetyWarningContent,
        setSafetyWarningContent,
        professionals,
        verifiedProfessionals,
        bookings,
        complaints,
        reviews,
        notifications,
        syncError,
        clearSyncError,
        preloadRepeatService
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
