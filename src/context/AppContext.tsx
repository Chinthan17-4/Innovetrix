import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Gender = "male" | "female" | "other";
export type User = { name: string; email: string; avatar: string };
export type MoodEntry = { date: string; mood: number; label: string };

type AppState = {
  user: User | null;
  gender: Gender | null;
  moods: MoodEntry[];
  login: (user: User) => void;
  logout: () => void;
  setGender: (g: Gender) => void;
  addMood: (m: MoodEntry) => void;
};

const AppCtx = createContext<AppState | null>(null);

const seedMoods = (): MoodEntry[] => {
  const labels = ["Low", "Down", "Okay", "Calm", "Good", "Great"];
  const today = new Date();
  return Array.from({ length: 14 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (13 - i));
    const mood = Math.round(3 + Math.sin(i / 2) * 1.5 + Math.random() * 1);
    const clamped = Math.max(1, Math.min(6, mood));
    return {
      date: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      mood: clamped,
      label: labels[clamped - 1],
    };
  });
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("mh_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [gender, setGenderState] = useState<Gender | null>(() => {
    return (localStorage.getItem("mh_gender") as Gender) || null;
  });
  const [moods, setMoods] = useState<MoodEntry[]>(() => {
    const raw = localStorage.getItem("mh_moods");
    return raw ? JSON.parse(raw) : seedMoods();
  });

  useEffect(() => {
    // Apply gender theme to root
    const root = document.documentElement;
    root.classList.remove("theme-male", "theme-female");
    if (gender === "male") root.classList.add("theme-male");
    else if (gender === "female") root.classList.add("theme-female");
    else if (gender === "other") root.classList.add("theme-female"); // soft default
  }, [gender]);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => { localStorage.setItem("mh_moods", JSON.stringify(moods)); }, [moods]);

  const login = (u: User) => {
    setUser(u);
    localStorage.setItem("mh_user", JSON.stringify(u));
  };
  const logout = () => {
    setUser(null);
    setGenderState(null);
    localStorage.removeItem("mh_user");
    localStorage.removeItem("mh_gender");
  };
  const setGender = (g: Gender) => {
    setGenderState(g);
    localStorage.setItem("mh_gender", g);
  };
  const addMood = (m: MoodEntry) => setMoods((prev) => [...prev.slice(-29), m]);

  return (
    <AppCtx.Provider value={{ user, gender, moods, login, logout, setGender, addMood }}>
      {children}
    </AppCtx.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
};
