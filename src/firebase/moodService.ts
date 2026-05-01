// ─────────────────────────────────────────────
// Firestore mood service
// Two simple functions to save & retrieve moods
// ─────────────────────────────────────────────
import {
  collection,   // reference a Firestore collection
  addDoc,        // add a new document
  getDocs,       // read all documents
  query,         // build a query
  orderBy,       // sort results
  writeBatch,    // write many documents at once (for seeding)
  doc,
} from "firebase/firestore";
import { db } from "./config";
import type { MoodEntry } from "@/context/AppContext";

// Helper: returns the path to a user's moods sub-collection
//   e.g. "users/abc123/moods"
const moodsCol = (uid: string) => collection(db, "users", uid, "moods");

// ──────────────────────────────────────────────
// saveMood
// Saves a single mood entry for the given user.
// ──────────────────────────────────────────────
export async function saveMood(uid: string, entry: MoodEntry): Promise<void> {
  // addDoc creates a new document with an auto-generated ID
  await addDoc(moodsCol(uid), {
    date: entry.date,
    mood: entry.mood,
    label: entry.label,
    // Store a timestamp so we can sort correctly
    createdAt: new Date().toISOString(),
  });
}

// ──────────────────────────────────────────────
// getMoods
// Fetches all mood entries for the given user,
// sorted oldest → newest.
// ──────────────────────────────────────────────
export async function getMoods(uid: string): Promise<MoodEntry[]> {
  // Build a query: get all docs in the moods collection, sorted by createdAt
  const q = query(moodsCol(uid), orderBy("createdAt", "asc"));

  // Execute the query
  const snapshot = await getDocs(q);

  // Convert each Firestore document into a MoodEntry object
  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      date: data.date as string,
      mood: data.mood as number,
      label: data.label as string,
    };
  });
}

// ──────────────────────────────────────────────
// seedMoods
// Called once for brand-new users to pre-populate
// 14 days of realistic sample mood data so the
// chart isn't empty on first login.
// ──────────────────────────────────────────────
export async function seedMoods(uid: string): Promise<MoodEntry[]> {
  const labels = ["Low", "Down", "Okay", "Calm", "Good", "Great"];
  const today = new Date();

  // Generate 14 days of sample data
  const entries: MoodEntry[] = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (13 - i));
    const raw = Math.round(3 + Math.sin(i / 2) * 1.5 + Math.random() * 1);
    const mood = Math.max(1, Math.min(6, raw));
    return {
      date: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      mood,
      label: labels[mood - 1],
    };
  });

  // Use a Firestore batch write to add all 14 documents in one network call
  const batch = writeBatch(db);
  const baseTime = new Date(today);
  baseTime.setDate(today.getDate() - 14);

  entries.forEach((entry, i) => {
    const ref = doc(moodsCol(uid)); // auto-generated ID
    const createdAt = new Date(baseTime);
    createdAt.setDate(baseTime.getDate() + i);
    batch.set(ref, { ...entry, createdAt: createdAt.toISOString() });
  });

  await batch.commit();
  return entries;
}
