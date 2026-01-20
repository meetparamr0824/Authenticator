
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  collection,
  getDocs
} from "firebase/firestore";
import { UserProfile, UserRole, AccountStatus } from '../types';

const firebaseConfig = {
  apiKey: "AIzaSyCQd0bCsJgFjRLan4Ja2s6DlPd5FrnJbZA",
  authDomain: "authenticator-56017.firebaseapp.com",
  projectId: "authenticator-56017",
  storageBucket: "authenticator-56017.firebasestorage.app",
  messagingSenderId: "1068439697070",
  appId: "1:1068439697070:web:d297bd71063712cabddf3f"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export const authService = {
  signUp: async (fullName: string, email: string, password: string, role: UserRole): Promise<UserProfile> => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    const profile: UserProfile = {
      uid: firebaseUser.uid,
      fullName,
      email,
      role,
      accountStatus: AccountStatus.ACTIVE,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
    };

    await setDoc(doc(db, "users", firebaseUser.uid), profile);
    return profile;
  },

  signIn: async (email: string, password: string): Promise<UserProfile> => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
    if (!userDoc.exists()) {
      throw new Error("User profile not found in database.");
    }

    const profile = userDoc.data() as UserProfile;
    
    if (profile.accountStatus === AccountStatus.SUSPENDED) {
      await firebaseSignOut(auth);
      throw new Error("Account suspended. Please contact support.");
    }

    const lastLoginAt = new Date().toISOString();
    await updateDoc(doc(db, "users", firebaseUser.uid), { lastLoginAt });
    
    const updatedProfile = { ...profile, lastLoginAt };
    localStorage.setItem('rbac_simulated_session', JSON.stringify(updatedProfile));
    return updatedProfile;
  },

  signInWithGoogle: async (): Promise<UserProfile> => {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const firebaseUser = userCredential.user;
    
    const userDocRef = doc(db, "users", firebaseUser.uid);
    const userDoc = await getDoc(userDocRef);
    
    if (!userDoc.exists()) {
      // New Google User - default to USER role
      const profile: UserProfile = {
        uid: firebaseUser.uid,
        fullName: firebaseUser.displayName || "Google User",
        email: firebaseUser.email || "",
        role: UserRole.USER,
        accountStatus: AccountStatus.ACTIVE,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };
      await setDoc(userDocRef, profile);
      localStorage.setItem('rbac_simulated_session', JSON.stringify(profile));
      return profile;
    }

    const profile = userDoc.data() as UserProfile;
    if (profile.accountStatus === AccountStatus.SUSPENDED) {
      await firebaseSignOut(auth);
      throw new Error("Account suspended.");
    }

    const lastLoginAt = new Date().toISOString();
    await updateDoc(userDocRef, { lastLoginAt });
    
    const updatedProfile = { ...profile, lastLoginAt };
    localStorage.setItem('rbac_simulated_session', JSON.stringify(updatedProfile));
    return updatedProfile;
  },

  signOut: async () => {
    await firebaseSignOut(auth);
    localStorage.removeItem('rbac_simulated_session');
  },

  getCurrentUser: (): UserProfile | null => {
    const data = localStorage.getItem('rbac_simulated_session');
    return data ? JSON.parse(data) : null;
  },

  getUsers: async (): Promise<UserProfile[]> => {
    const querySnapshot = await getDocs(collection(db, "users"));
    return querySnapshot.docs.map(doc => doc.data() as UserProfile);
  }
};
