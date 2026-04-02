const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const seedData = require("./seed.json");

initializeApp({
  credential: cert("./data/serviceAccountKey.json"),
});

const db = getFirestore();

const INTERN_UID = "REPLACE_WITH_INTERN_UID";
const SENIOR_UID = "REPLACE_WITH_SENIOR_UID";

async function seed() {
  console.log("Seeding Firestore...\n");

  // seed users
  console.log("Seeding users...");
  const internUser = seedData.users.intern_uid_placeholder;
  await db.collection("users").doc(INTERN_UID).set({
    ...internUser,
    createdAt: new Date(internUser.createdAt),
  });
  console.log("  Created user: " + internUser.displayName + " (intern)");

  const seniorUser = seedData.users.senior_uid_placeholder;
  await db.collection("users").doc(SENIOR_UID).set({
    ...seniorUser,
    createdAt: new Date(seniorUser.createdAt),
  });
  console.log("  Created user: " + seniorUser.displayName + " (senior)");

  // seed developer profiles
  console.log("\nSeeding developer profiles...");

  const seniorProfile = seedData.developerProfiles.senior_uid_placeholder;
  await db.collection("developerProfiles").doc(SENIOR_UID).set({
    ...seniorProfile,
    lastUpdated: new Date(seniorProfile.lastUpdated),
  });
  console.log(
    "  Created profile: " +
      seniorProfile.displayName +
      " (" +
      seniorProfile.contextChunks.length +
      " context chunks)"
  );

  const internProfile = seedData.developerProfiles.intern_uid_placeholder;
  await db.collection("developerProfiles").doc(INTERN_UID).set({
    ...internProfile,
    lastUpdated: new Date(internProfile.lastUpdated),
  });
  console.log(
    "  Created profile: " +
      internProfile.displayName +
      " (" +
      internProfile.contextChunks.length +
      " context chunks)"
  );

  console.log("\nDone! Firestore seeded successfully.");
  console.log("  Intern UID: " + INTERN_UID);
  console.log("  Senior UID: " + SENIOR_UID);
}

seed().catch(console.error);
