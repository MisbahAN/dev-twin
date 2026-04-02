"use client";

import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { DeveloperProfile } from "@/types";

interface State {
  profile: DeveloperProfile | null;
  loading: boolean;
}

export function useDeveloperProfile(uid: string): State {
  const [state, setState] = useState<State>({ profile: null, loading: true });

  useEffect(() => {
    if (!uid) return;
    setState({ profile: null, loading: true });

    async function load(): Promise<void> {
      const snap = await getDoc(
        doc(db, COLLECTIONS.DEVELOPER_PROFILES, uid)
      );
      setState({
        profile: snap.exists() ? (snap.data() as DeveloperProfile) : null,
        loading: false,
      });
    }
    load();
  }, [uid]);

  return state;
}
