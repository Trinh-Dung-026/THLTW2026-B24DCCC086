export interface Club {
  id: string;
  avatar: string;
  name: string;
  foundedDate: string;
  description: string;
  president: string;
  isActive: boolean;
}

export type AppStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: 'Nam' | 'Nữ' | 'Khác';
  address: string;
  skills: string;
  clubId: string;
  reason: string;
  status: AppStatus;
  rejectReason?: string;
}

export interface ActionHistory {
  id: string;
  applicationId: string;
  action: 'Approved' | 'Rejected';
  timestamp: string;
  reason?: string;
  adminName: string;
}