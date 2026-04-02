"use client";

import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { Interaction } from "@/types";

interface State {
  interactions: Interaction[];
  loading: boolean;
  error: string | null;
}

export function useInteractions(currentUid: string): State {
  const [state, setState] = useState<State>({
    interactions: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!currentUid) return;

    const q = query(
      collection(db, COLLECTIONS.INTERACTIONS),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const interactions = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Interaction))
          .filter(
            (i) => i.fromUser === currentUid || i.toProfile === currentUid
          );
        setState({ interactions, loading: false, error: null });
      },
      () => {
        setState((s) => ({
          ...s,
          loading: false,
          error: "Failed to load interactions",
        }));
      }
    );

    return unsubscribe;
  }, [currentUid]);

  return state;
}
