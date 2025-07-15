
export interface Organization {
  id: number;
  name: string;
  email: string;
  branches: number;
  activeTerminals: number;
  plan: string;
  status: 'active' | 'expired' | 'blocked' | 'expiring';
  lastLogin: string;
  revenue: number;
  location: string;
  phone?: string;
  website?: string;
  industry?: string;
  establishedDate?: string;
  contactPerson?: string;
  description?: string;
}
