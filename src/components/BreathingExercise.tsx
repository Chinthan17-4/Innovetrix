import { useEffect, useRef, useState } from "react";
import { Wind, Play, Pause } from "lucide-react";

type Phase = "Inhale" | "Hold" | "Exhale";

const BreathingExercise = () => {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>("Inhale");
  const [cycles, setCycles] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const sequence: { p: Phase; ms: number }[] = [
      { p: "Inhale", ms: 4000 },
      { p: "Hold", ms: 2000 },
      { p: "Exhale", ms: 4000 },
    ];
    let idx = 0;
    setPhase(sequence[0].p);
    const tick = () => {
      idx = (idx + 1) % sequence.length;
      setPhase(sequence[idx].p);
      if (idx === 0) setCycles((c) => c + 1);
      timer.current = window.setTimeout(tick, sequence[idx].ms);
    };
    timer.current = window.setTimeout(tick, sequence[0].ms);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [running]);

  const scale = phase === "Inhale" ? "scale-110" : phase === "Hold" ? "scale-110" : "scale-75";

  return (
    <div className="glass flex flex-col items-center p-6">
      <div className="mb-2 flex w-full items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary">
          <Wind className="h-4 w-4 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="text-base font-medium">Breath bubble</h3>
          <p className="text-xs text-muted-foreground">4 · 2 · 4 · box-breath rhythm</p>
        </div>
        <span className="text-xs text-muted-foreground">{cycles} cycles</span>
      </div>

      <div className="relative my-6 grid h-56 w-56 place-items-center">
        <div className="absolute inset-0 rounded-full bg-accent-1/10 blur-3xl" />
        <div
          className={`relative grid h-44 w-44 place-items-center rounded-full bg-gradient-primary transition-transform duration-[4000ms] ease-in-out ${
            running ? scale : "scale-90"
          }`}
          style={{ boxShadow: "0 0 80px -10px hsl(var(--glow) / 0.7)" }}
        >
          <div className="grid h-36 w-36 place-items-center rounded-full bg-background/40 backdrop-blur">
            <span className="text-lg font-medium tracking-wide text-foreground">{running ? phase : "Ready"}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => setRunning((r) => !r)}
        className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-secondary/70"
      >
        {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {running ? "Pause" : "Begin"}
      </button>
    </div>
  );
};

export default BreathingExercise;
