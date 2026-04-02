"use client";

import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { Interaction } from "@/types";

interface InteractionsState {
  interactions: Interaction[];
  loading: boolean;
  error: string | null;
}

export function useInteractions(): InteractionsState {
  const [state, setState] = useState<InteractionsState>({
    interactions: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const q = query(
      collection(db, COLLECTIONS.INTERACTIONS),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const interactions = snap.docs.map(
          (d) => ({ id: d.id, ...d.data() } as Interaction)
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
  }, []);

  return state;
}
