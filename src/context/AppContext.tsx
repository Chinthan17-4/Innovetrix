// ─────────────────────────────────────────────
// AppContext — Global state with real Firebase Auth
// ─────────────────────────────────────────────
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { onAuthStateChanged, signOut, User as FirebaseUser } from "firebase/auth";
import { auth } from "@/firebase/config";
import { saveMood, getMoods, seedMoods } from "@/firebase/moodService";

// ── Types ─────────────────────────────────────
export type Gender = "male" | "female" | "other";

// The shape of the logged-in user we store in context
export type User = {
  name: string;
  email: string;
  avatar: string;
  uid: string; // Firebase user ID — used as the Firestore document key
};

// A single mood check-in entry
export type MoodEntry = { date: string; mood: number; label: string };

// Everything the context exposes to the rest of the app
type AppState = {
  user: User | null;
  loading: boolean;  // true while Firebase resolves the auth session
  gender: Gender | null;
  moods: MoodEntry[];
  logout: () => Promise<void>;
  setGender: (g: Gender) => void;
  addMood: (m: MoodEntry) => Promise<void>;
};

// ── Create context ────────────────────────────
const AppCtx = createContext<AppState | null>(null);

// ── Provider ──────────────────────────────────
export const AppProvider = ({ children }: { children: ReactNode }) => {
  // null  = not yet resolved | User = logged in
  const [user, setUser] = useState<User | null>(null);

  // true while onAuthStateChanged hasn't fired yet
  const [loading, setLoading] = useState(true);

  // Gender preference stored in localStorage (safe — it's just a UI theme)
  const [gender, setGenderState] = useState<Gender | null>(() => {
    return (localStorage.getItem("mh_gender") as Gender) || null;
  });

  // Mood history pulled from Firestore
  const [moods, setMoods] = useState<MoodEntry[]>([]);

  // ── Apply gender theme to <html> ────────────
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("theme-male", "theme-female");
    if (gender === "male") root.classList.add("theme-male");
    else if (gender === "female") root.classList.add("theme-female");
    else if (gender === "other") root.classList.add("theme-female");
  }, [gender]);

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  // ── Listen for Firebase Auth state changes ───
  // onAuthStateChanged fires once immediately with the current user (or null),
  // then again whenever the user signs in / out.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        // Map Firebase user to our simpler User shape
        const appUser: User = {
          uid: firebaseUser.uid,
          name: firebaseUser.displayName ?? "User",
          email: firebaseUser.email ?? "",
          avatar:
            firebaseUser.photoURL ??
            `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
              firebaseUser.displayName ?? "U"
            )}&backgroundColor=6366f1`,
        };
        setUser(appUser);

        // Load this user's moods from Firestore
        try {
          let existing = await getMoods(firebaseUser.uid);

          // First-time user? Seed 14 days of sample data so the chart isn't empty
          if (existing.length === 0) {
            existing = await seedMoods(firebaseUser.uid);
          }

          setMoods(existing);
        } catch (err) {
          console.error("Failed to load moods from Firestore:", err);
        }
      } else {
        // User signed out — clear everything
        setUser(null);
        setMoods([]);
      }

      // Auth state is now known → stop showing the loading spinner
      setLoading(false);
    });

    // Cleanup: stop listening when the component unmounts
    return () => unsubscribe();
  }, []);

  // ── Actions ──────────────────────────────────

  // Sign out via Firebase (onAuthStateChanged will handle clearing state)
  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("mh_gender");
    setGenderState(null);
  };

  const setGender = (g: Gender) => {
    setGenderState(g);
    localStorage.setItem("mh_gender", g);
  };

  // Add a new mood: update local state immediately, then persist to Firestore
  const addMood = async (m: MoodEntry) => {
    setMoods((prev) => [...prev.slice(-29), m]);
    if (user) {
      try {
        await saveMood(user.uid, m);
      } catch (err) {
        console.error("Failed to save mood to Firestore:", err);
      }
    }
  };

  return (
    <AppCtx.Provider value={{ user, loading, gender, moods, logout, setGender, addMood }}>
      {children}
    </AppCtx.Provider>
  );
};

// ── Hook ──────────────────────────────────────
export const useApp = () => {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};
