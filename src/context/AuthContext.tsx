import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { STORE_ID } from '../constants';
import { AuthContext, type Membership } from './AuthProviderContext';

interface MembershipDocument {
  accessType?: 'subscription' | 'lifetime';
  accessEnd?: Timestamp | null;
  status?: string;
  planType?: string;
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [membershipLoading, setMembershipLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser) {
        setMembership(null);
        setHasAccess(false);
        setMembershipLoading(false);
        return;
      }
      setMembershipLoading(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const membershipRef = doc(db, 'stores', STORE_ID, 'memberships', user.uid);
    const unsubscribe = onSnapshot(
      membershipRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          setMembership(null);
          setHasAccess(false);
          setMembershipLoading(false);
          return;
        }
        const data = snapshot.data() as MembershipDocument;
        const accessEndDate = data.accessEnd ? data.accessEnd.toDate() : null;
        const accessType = data.accessType;
        const active = accessType === 'lifetime' || (!!accessEndDate && accessEndDate.getTime() > Date.now());
        setMembership({
          accessType,
          accessEnd: accessEndDate,
          status: data.status,
          planType: data.planType
        });
        setHasAccess(active);
        setMembershipLoading(false);
      },
      () => {
        setMembership(null);
        setHasAccess(false);
        setMembershipLoading(false);
      }
    );
    return () => unsubscribe();
  }, [user]);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, membershipLoading, hasAccess, membership, login, signup, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
