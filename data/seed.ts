/**
 * Firestore seed script
 *
 * Usage:
 *   1. Replace uid placeholders with real Firebase Auth UIDs
 *   2. Run: npx ts-node data/seed.ts
 *
 * Prerequisites:
 *   - Firebase Auth accounts already created for each user
 *   - GOOGLE_APPLICATION_CREDENTIALS or Firebase Admin SDK configured
 */

import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import seedData from "./seed.json";

initializeApp({
  credential: cert("./serviceAccountKey.json"),
});

const db = getFirestore();

// TODO: replace these with actual UIDs from Firebase Auth
const UID_MAP: Record<string, string> = {
  intern_uid_placeholder: "REPLACE_WITH_INTERN_UID",
  senior_uid_placeholder: "REPLACE_WITH_SENIOR_UID",
  jordan_uid_placeholder: "REPLACE_WITH_JORDAN_UID",
  priya_uid_placeholder: "REPLACE_WITH_PRIYA_UID",
  diego_uid_placeholder: "REPLACE_WITH_DIEGO_UID",
  noah_uid_placeholder: "REPLACE_WITH_NOAH_UID",
  elena_uid_placeholder: "REPLACE_WITH_ELENA_UID",
  omar_uid_placeholder: "REPLACE_WITH_OMAR_UID",
  riley_uid_placeholder: "REPLACE_WITH_RILEY_UID",
  mia_uid_placeholder: "REPLACE_WITH_MIA_UID",
  ivan_uid_placeholder: "REPLACE_WITH_IVAN_UID",
  sofia_uid_placeholder: "REPLACE_WITH_SOFIA_UID",
  taylor_uid_placeholder: "REPLACE_WITH_TAYLOR_UID",
};

type UserEntry = { displayName: string; role: string; email: string; createdAt: string };
type ProfileEntry = { displayName: string; sources: string[]; contextChunks: unknown[]; lastUpdated: string };

async function seed(): Promise<void> {
  console.log("Seeding Firestore...\n");

  const users = seedData.users as Record<string, UserEntry>;
  const profiles = seedData.developerProfiles as Record<string, ProfileEntry>;

  console.log("Seeding users...");
  for (const [placeholder, uid] of Object.entries(UID_MAP)) {
    const user = users[placeholder];
    if (!user) continue;
    await db.collection("users").doc(uid).set({
      ...user,
      createdAt: new Date(user.createdAt),
    });
    console.log(`  ${user.displayName} (${user.role})`);
  }

  console.log("\nSeeding developer profiles...");
  for (const [placeholder, uid] of Object.entries(UID_MAP)) {
    const profile = profiles[placeholder];
    if (!profile) continue;
    await db.collection("developerProfiles").doc(uid).set({
      ...profile,
      lastUpdated: new Date(profile.lastUpdated),
    });
    console.log(`  ${profile.displayName} (${profile.contextChunks.length} chunks)`);
  }

  console.log("\nDone! Seeded all users and profiles.");
}

seed().catch(console.error);
