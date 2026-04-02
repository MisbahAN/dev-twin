"use client";

import { useState, useEffect } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { UserRole } from "@/types";

interface AuthState {
  firebaseUser: FirebaseUser | null;
  role: UserRole | null;
  displayName: string | null;
  loading: boolean;
}

export function useAuth(): AuthState {
  const [state, setState] = useState<AuthState>({
    firebaseUser: null,
    role: null,
    displayName: null,
    loading: true,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setState({ firebaseUser: null, role: null, displayName: null, loading: false });
        return;
      }

      try {
        const snap = await getDoc(doc(db, COLLECTIONS.USERS, firebaseUser.uid));
        const role = snap.exists() ? (snap.data().role as UserRole) : null;
        const displayName = snap.exists()
          ? (snap.data().displayName as string)
          : null;
        setState({ firebaseUser, role, displayName, loading: false });
      } catch {
        setState({ firebaseUser, role: null, displayName: null, loading: false });
      }
    });

    return unsubscribe;
  }, []);

  return state;
}
