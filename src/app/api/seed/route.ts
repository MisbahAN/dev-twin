import { NextResponse } from "next/server";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import type { UserRole } from "@/types";

interface SeedUser {
  id: string;
  displayName: string;
  role: UserRole;
  email: string;
}

const NEW_MEMBERS: SeedUser[] = [
  { id: "jordan_001", displayName: "Jordan", role: "senior", email: "jordan@devtwin.test" },
  { id: "priya_001", displayName: "Priya", role: "senior", email: "priya@devtwin.test" },
  { id: "diego_001", displayName: "Diego", role: "senior", email: "diego@devtwin.test" },
  { id: "noah_001", displayName: "Noah", role: "senior", email: "noah@devtwin.test" },
  { id: "elena_001", displayName: "Elena", role: "senior", email: "elena@devtwin.test" },
  { id: "omar_001", displayName: "Omar", role: "senior", email: "omar@devtwin.test" },
  { id: "riley_001", displayName: "Riley", role: "intern", email: "riley@devtwin.test" },
  { id: "mia_001", displayName: "Mia", role: "intern", email: "mia@devtwin.test" },
  { id: "ivan_001", displayName: "Ivan", role: "qa", email: "ivan@devtwin.test" },
  { id: "sofia_001", displayName: "Sofia", role: "qa", email: "sofia@devtwin.test" },
  { id: "taylor_001", displayName: "Taylor", role: "qa", email: "taylor@devtwin.test" },
];

export async function POST(): Promise<NextResponse> {
  try {
    const now = Timestamp.now();
    const results: string[] = [];

    for (const m of NEW_MEMBERS) {
      await setDoc(doc(db, COLLECTIONS.USERS, m.id), {
        role: m.role,
        displayName: m.displayName,
        email: m.email,
        createdAt: now,
      });
      await setDoc(doc(db, COLLECTIONS.DEVELOPER_PROFILES, m.id), {
        displayName: m.displayName,
        sources: [],
        contextChunks: [],
        lastUpdated: now,
      });
      results.push(m.displayName);
    }

    return NextResponse.json({ seeded: results });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Seed failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
