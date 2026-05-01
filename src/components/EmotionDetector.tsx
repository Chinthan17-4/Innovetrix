import { useState } from "react";
import { Sparkles, TrendingUp } from "lucide-react";
import { useApp } from "@/context/AppContext";

type Result = { score: number; label: string; tone: string; tip: string };

const POS = ["happy","calm","good","great","grateful","proud","excited","love","peace","hopeful","relaxed","content","joy"];
const NEG = ["sad","tired","anxious","angry","upset","stressed","lonely","afraid","worried","overwhelmed","hopeless","cry","numb","panic"];

const analyze = (text: string): Result => {
  const words = text.toLowerCase().split(/\W+/);
  let score = 0;
  words.forEach((w) => {
    if (POS.includes(w)) score += 1;
    if (NEG.includes(w)) score -= 1;
  });
  const norm = Math.max(-5, Math.min(5, score));
  const pct = Math.round(((norm + 5) / 10) * 100);
  if (pct >= 70) return { score: pct, label: "Positive", tone: "You sound uplifted today.", tip: "Anchor this feeling — note one thing that contributed to it." };
  if (pct >= 45) return { score: pct, label: "Neutral", tone: "You sound steady, with mixed signals.", tip: "A short walk or 5 deep breaths can sharpen this clarity." };
  return { score: pct, label: "Heavy", tone: "There's some weight in your words. That's okay.", tip: "Try the breathing exercise, or talk to Lumen — you're not alone." };
};

const EmotionDetector = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const { addMood } = useApp();

  const submit = () => {
    if (!text.trim()) return;
    const r = analyze(text);
    setResult(r);
    const moodVal = Math.round((r.score / 100) * 5) + 1;
    const labels = ["Low", "Down", "Okay", "Calm", "Good", "Great"];
    addMood({
      date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      mood: moodVal,
      label: labels[Math.max(0, Math.min(5, moodVal - 1))],
    });
  };

  return (
    <div className="glass p-6">
      <div className="mb-4 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="text-base font-medium">How are you feeling?</h3>
          <p className="text-xs text-muted-foreground">A few honest words help me understand.</p>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. I'm feeling anxious about exams but hopeful…"
        rows={4}
        className="w-full resize-none rounded-2xl border border-border bg-secondary/40 p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent-1 focus:outline-none focus:ring-2 focus:ring-accent-1/30"
      />

      <button
        onClick={submit}
        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
      >
        Analyze
        <TrendingUp className="h-4 w-4" />
      </button>

      {result && (
        <div className="mt-5 animate-fade-in rounded-2xl border border-border/60 bg-secondary/30 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Sentiment</span>
            <span className="text-xs font-medium text-accent-1">{result.label} · {result.score}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-primary transition-all duration-700"
              style={{ width: `${result.score}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-foreground">{result.tone}</p>
          <p className="mt-1 text-xs text-muted-foreground">{result.tip}</p>
        </div>
      )}
    </div>
  );
};

export default EmotionDetector;
