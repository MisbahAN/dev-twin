"use client";

import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { User } from "@/types";

interface TeamMembersState {
  members: User[];
  loading: boolean;
  error: string | null;
}

export function useTeamMembers(currentUid: string): TeamMembersState {
  const [state, setState] = useState<TeamMembersState>({
    members: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!currentUid) return;

    async function fetch(): Promise<void> {
      try {
        const snap = await getDocs(collection(db, COLLECTIONS.USERS));
        const members = snap.docs
          .map((d) => ({ uid: d.id, ...d.data() } as User))
          .filter((u) => u.uid !== currentUid);
        setState({ members, loading: false, error: null });
      } catch {
        setState((s) => ({ ...s, loading: false, error: "Failed to load team" }));
      }
    }
    fetch();
  }, [currentUid]);

  return state;
}
