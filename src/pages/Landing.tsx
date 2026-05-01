import { Sparkles, Shield, Heart, Brain, ArrowRight, Chrome } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { auth, googleProvider } from "@/firebase/config";
import { signInWithPopup } from "firebase/auth";
import { useState } from "react";

const Landing = () => {
  const navigate = useNavigate();
  const { gender } = useApp();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogle = async () => {
    try {
      setSigningIn(true);
      setError(null);

      // Open the Google sign-in popup — Firebase handles everything
      await signInWithPopup(auth, googleProvider);

      // onAuthStateChanged in AppContext will set the user automatically.
      // We just need to navigate based on whether they've picked a gender yet.
      navigate(gender ? "/dashboard" : "/onboarding");
    } catch (err: unknown) {
      // User closed the popup or another error occurred
      const message =
        err instanceof Error ? err.message : "Sign-in failed. Please try again.";
      setError(message);
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent-1/20 blur-3xl animate-pulse-soft" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent-2/20 blur-3xl animate-pulse-soft" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary glow-ring">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Lumen</span>
        </div>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#safety" className="hover:text-foreground transition-colors">Safety</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
        </nav>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-10 md:grid-cols-2 md:pt-20">
        <div className="flex flex-col justify-center animate-fade-in">
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-1 animate-pulse" />
            AI for Good · Healthcare track
          </span>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Your private <span className="text-gradient">mental health</span> companion.
          </h1>
          <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
            Lumen listens, tracks how you feel, and guides you with grounding tools — built with empathy, available 24/7.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              id="google-signin-btn"
              onClick={handleGoogle}
              disabled={signingIn}
              className="group inline-flex items-center gap-3 rounded-2xl bg-foreground px-5 py-3 text-sm font-medium text-background shadow-elegant transition-all hover:scale-[1.02] hover:shadow-glow disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
            >
              <Chrome className="h-4 w-4" />
              {signingIn ? "Opening Google…" : "Continue with Google"}
              {!signingIn && (
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>
            <span className="text-xs text-muted-foreground">Free · No card · Anonymous</span>
          </div>

          {/* Error message */}
          {error && (
            <p className="mt-3 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { k: "98%", v: "feel heard" },
              { k: "24/7", v: "available" },
              { k: "100%", v: "private" },
            ].map((s) => (
              <div key={s.v} className="glass px-4 py-3">
                <div className="text-lg font-semibold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative animate-scale-in">
          <div className="glass-strong relative overflow-hidden p-6 glow-ring">
            <div className="absolute inset-0 bg-gradient-primary opacity-[0.06]" />
            <div className="relative flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="text-sm font-medium">Lumen</div>
                <div className="text-xs text-muted-foreground">Supportive peer · online</div>
              </div>
            </div>

            <div className="relative mt-6 space-y-3">
              {[
                { who: "you", t: "I've been feeling overwhelmed lately." },
                { who: "ai", t: "That sounds heavy. I'm here. Want to try a 1-minute breathing reset together?" },
                { who: "you", t: "Yes, please." },
              ].map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.who === "you"
                      ? "ml-auto bg-secondary text-secondary-foreground"
                      : "bg-gradient-primary text-primary-foreground"
                  }`}
                >
                  {m.t}
                </div>
              ))}
            </div>

            <div className="relative mt-8 grid grid-cols-3 gap-3">
              {[
                { Icon: Brain, label: "Mood AI" },
                { Icon: Heart, label: "Breathe" },
                { Icon: Shield, label: "SOS" },
              ].map(({ Icon, label }) => (
                <div key={label} className="glass flex flex-col items-center gap-1 py-3">
                  <Icon className="h-4 w-4 text-accent-1" />
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 hidden h-24 w-24 animate-float rounded-3xl bg-gradient-primary opacity-30 blur-2xl md:block" />
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { Icon: Brain, t: "Emotion detection", d: "Describe how you feel and get instant sentiment insight." },
            { Icon: Heart, t: "Guided breathing", d: "Calm your nervous system with the breath bubble." },
            { Icon: Shield, t: "Crisis ready", d: "One-tap access to verified helplines, anytime." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="glass hover-lift p-6">
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary">
                <Icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-medium">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        Lumen is a supportive companion, not a replacement for professional care.
      </footer>
    </main>
  );
};

export default Landing;
