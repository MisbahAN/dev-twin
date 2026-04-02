import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";

export async function approveEscalation(id: string): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.INTERACTIONS, id), {
    status: "resolved",
  });
}

export async function overrideEscalation(
  id: string,
  humanOverride: string
): Promise<void> {
  await updateDoc(doc(db, COLLECTIONS.INTERACTIONS, id), {
    humanOverride,
    status: "overridden",
  });
}
