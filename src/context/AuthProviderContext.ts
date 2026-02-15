import { createContext } from 'react';
import type { User } from 'firebase/auth';

export interface Membership {
  accessType?: 'subscription' | 'lifetime';
  accessEnd?: Date | null;
  status?: string;
  planType?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  membershipLoading: boolean;
  hasAccess: boolean;
  membership: Membership | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
