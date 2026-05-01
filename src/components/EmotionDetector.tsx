import { useState } from "react";
import { Sparkles, TrendingUp, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

// ── Types ──────────────────────────────────────────────────
type Result = {
  emotion: string;  // e.g. "Happy", "Stressed", "Anxious"
  score: number;    // 0–100 (0 = very negative, 100 = very positive)
  tone: string;     // empathetic sentence
  tip: string;      // practical suggestion
};

// ── Backend URL ────────────────────────────────────────────
// Uses a relative path — Vite proxies /api/* → Flask on port 5000
const API_URL = "/api/emotion";

// ── Emoji map for each emotion label ──────────────────────
const EMOTION_EMOJI: Record<string, string> = {
  Happy: "😊", Calm: "😌", Neutral: "😐",
  Sad: "😔", Stressed: "😤", Anxious: "😰",
  Angry: "😠", Overwhelmed: "😵",
};

// ── Fallback (client-side) if backend is offline ───────────
const analyzeFallback = (text: string): Result => {
  const words = text.toLowerCase().split(/\W+/);
  const POS = ["happy","calm","good","great","grateful","proud","excited","love","peace","hopeful","relaxed","content","joy"];
  const NEG = ["sad","tired","anxious","angry","upset","stressed","lonely","afraid","worried","overwhelmed","hopeless","cry","numb","panic"];
  let score = 0;
  words.forEach((w) => {
    if (POS.includes(w)) score += 1;
    if (NEG.includes(w)) score -= 1;
  });
  const norm = Math.max(-5, Math.min(5, score));
  const pct = Math.round(((norm + 5) / 10) * 100);
  if (pct >= 70) return { emotion: "Happy", score: pct, tone: "You sound uplifted today.", tip: "Anchor this feeling — note one thing that contributed to it." };
  if (pct >= 45) return { emotion: "Neutral", score: pct, tone: "You sound steady, with mixed signals.", tip: "A short walk or 5 deep breaths can sharpen this clarity." };
  return { emotion: "Stressed", score: pct, tone: "There's some weight in your words. That's okay.", tip: "Try the breathing exercise, or talk to Lumen — you're not alone." };
};

// ── Component ──────────────────────────────────────────────
const EmotionDetector = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const { addMood } = useApp();

  const submit = async () => {
    if (!text.trim() || loading) return;
    setLoading(true);
    setResult(null);

    let r: Result;

    try {
      // 1. Call the Flask /api/emotion endpoint
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error(`Server ${res.status}`);

      r = await res.json();
      setUsingFallback(false);

    } catch {
      // 2. Fallback to client-side keyword detection if backend is offline
      r = analyzeFallback(text);
      setUsingFallback(true);
    }

    setResult(r);

    // 3. Save to mood tracker
    const moodVal = Math.round((r.score / 100) * 5) + 1;
    const labels = ["Low", "Down", "Okay", "Calm", "Good", "Great"];
    addMood({
      date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      mood: moodVal,
      label: labels[Math.max(0, Math.min(5, moodVal - 1))],
    });

    setLoading(false);
  };

  // Score → colour class for the progress bar
  const barColor =
    (result?.score ?? 50) >= 65
      ? "bg-gradient-to-r from-emerald-500 to-teal-400"
      : (result?.score ?? 50) >= 40
      ? "bg-gradient-primary"
      : "bg-gradient-to-r from-rose-500 to-pink-400";

  return (
    <div className="glass p-6">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="text-base font-medium">How are you feeling?</h3>
          <p className="text-xs text-muted-foreground">A few honest words help me understand.</p>
        </div>
      </div>

      {/* Text input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. I'm feeling anxious about exams but hopeful…"
        rows={4}
        className="w-full resize-none rounded-2xl border border-border bg-secondary/40 p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/30"
      />

      {/* Analyze button */}
      <button
        onClick={submit}
        disabled={loading || !text.trim()}
        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:scale-100"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Analysing…
          </>
        ) : (
          <>
            Analyze
            <TrendingUp className="h-4 w-4" />
          </>
        )}
      </button>

      {/* Result card */}
      {result && (
        <div className="mt-5 animate-fade-in rounded-2xl border border-border/60 bg-secondary/30 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Sentiment</span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-accent-1">
              {EMOTION_EMOJI[result.emotion] ?? "🧠"} {result.emotion} · {result.score}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={`h-full rounded-full transition-all duration-700 ${barColor}`}
              style={{ width: `${result.score}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-foreground">{result.tone}</p>
          <p className="mt-1 text-xs text-muted-foreground">{result.tip}</p>

          {usingFallback && (
            <p className="mt-2 text-[10px] text-amber-400/70">
              ⚡ Using offline mode — start the backend for AI-powered analysis
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default EmotionDetector;
