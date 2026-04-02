"use client";

import { useState, useEffect } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { Interaction } from "@/types";

interface State {
  escalations: Interaction[];
  loading: boolean;
}

export function usePendingEscalations(currentUid: string): State {
  const [state, setState] = useState<State>({ escalations: [], loading: true });

  useEffect(() => {
    if (!currentUid) return;

    const q = query(
      collection(db, COLLECTIONS.INTERACTIONS),
      where("toProfile", "==", currentUid)
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const escalations = snap.docs
        .map((d) => ({ id: d.id, ...d.data() } as Interaction))
        .filter((i) => i.escalated && i.status === "escalated");
      setState({ escalations, loading: false });
    });

    return unsubscribe;
  }, [currentUid]);

  return state;
}
