export type UserRole = 'customer' | 'professional' | 'admin';

export type Language = 'en' | 'hi' | 'mr';

export type ServicePriority = 'emergency' | 'urgent' | 'normal' | 'scheduled';

export type JobStatus = 
  | 'requested'
  | 'searching'
  | 'accepted'
  | 'on_the_way'
  | 'arrived'
  | 'in_progress'
  | 'waiting_approval'
  | 'completed'
  | 'cancelled';

export interface Skill {
  id: string;
  name: string;
  categoryId: string;
  baseCharge: number;
  estimatedDuration: string;
  commonIssues: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  skills: Skill[];
  isPopular?: boolean;
}

export interface ProfessionalBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProfessionalProfile {
  id: string;
  userId?: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  isVerified: boolean;
  status: 'available' | 'busy' | 'offline';
  primaryCategory: string;
  specializedSkills: string[]; // specific skill IDs or names
  rating: number;
  totalReviews: number;
  jobsCompleted: number;
  onTimePercentage: number;
  repeatCustomers: number;
  responseRatePercentage: number;
  distanceKm: number;
  etaMinutes: number;
  visitCharge: number;
  experienceYears: number;
  bio: string;
  badges: ProfessionalBadge[];
  currentLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  liveLocation?: {
    lat: number;
    lng: number;
    address: string;
  };
  kycDocuments?: {
    type: string;
    status: string;
    documentNumber: string;
  }[];
  totalEarningsToday: number;
  totalEarningsMonth: number;
}

export interface ExtraWorkRequest {
  id: string;
  bookingId?: string;
  originalEstimate?: number;
  additionalCost?: number;
  reason?: string;
  partsNeeded?: string;
  partName?: string;
  partPrice?: number;
  laborCharge?: number;
  totalAmount?: number;
  description?: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
  respondedAt?: string;
}

export interface ServiceProof {
  beforePhotoUrl?: string | null;
  beforeTimestamp?: string;
  beforeNotes?: string | null;
  afterPhotoUrl?: string | null;
  afterTimestamp?: string;
  afterNotes?: string | null;
  beforePhoto?: string | null;
  afterPhoto?: string | null;
  recordedAt?: string;
}

export interface DigitalJobCard {
  id?: string;
  jobId: string;
  bookingId: string;
  problemSummary: string;
  categoryName: string;
  requiredSkillName: string;
  professionalName: string;
  professionalId: string;
  customerName: string;
  customerAddress: string;
  bookingTime: string;
  arrivalTime: string;
  completionTime?: string;
  inspectionCharge: number;
  repairCharge: number;
  partsUsed: string[];
  partsCost: number;
  approvedExtraCharge: number;
  totalAmount: number;
  status: JobStatus;
}

export interface WarrantyRecord {
  id: string;
  jobId: string;
  serviceName: string;
  categoryName: string;
  professionalName: string;
  serviceDate: string;
  partsCovered: string[];
  warrantyDurationDays: number;
  warrantyEndDate: string;
  terms: string;
  isActive: boolean;
}

export interface Invoice {
  id: string;
  jobId?: string;
  bookingId?: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  professionalName: string;
  professionalId: string;
  serviceTitle: string;
  categoryName: string;
  skillName: string;
  inspectionFee: number;
  laborFee: number;
  partsList: { name: string; cost: number }[];
  additionalApprovedWorkFee: number;
  discount: number;
  tax: number;
  totalAmount: number;
  grandTotal?: number;
  paymentMethod: 'Cash' | 'UPI' | 'Card';
  paymentStatus: 'Paid' | 'Pending';
  warrantyRecordId?: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  categoryId: string;
  categoryName: string;
  skillId: string;
  skillName: string;
  problemDescription: string;
  priority: ServicePriority;
  status: JobStatus;
  createdAt: string;
  scheduledTime?: string;
  professionalId: string | null;
  professional?: ProfessionalProfile;
  visitCharge: number;
  estimatedCost: number;
  reassignedFrom?: string | null;
  reassignmentReason?: string;
  extraWork?: ExtraWorkRequest;
  proof?: ServiceProof;
  jobCard?: DigitalJobCard;
  invoice?: Invoice;
  warranty?: WarrantyRecord;
  customerRating?: {
    stars: number;
    review: string;
    ratedAt: string;
  };
  safetyWarning?: {
    type: 'electrical' | 'gas' | 'sparking' | 'general';
    message: string;
  };
}

export interface Complaint {
  id: string;
  jobId: string;
  customerName: string;
  professionalName: string;
  complaintType: string;
  description: string;
  date: string;
  status: 'Open' | 'Under Review' | 'Resolved';
  priority: 'High' | 'Medium' | 'Low';
  resolutionNotes?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'alert';
}

export interface CustomerReview {
  id: string;
  bookingId: string;
  professionalId: string;
  professionalName: string;
  customerName: string;
  customerArea: string;
  stars: number;
  review: string;
  ratedAt: string;
}

export interface AuthUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  phoneNumber?: string | null;
  address?: string | null;
  providerId: string;
}

