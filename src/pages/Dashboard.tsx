import { useApp } from "@/context/AppContext";
import { useNavigate } from "react-router-dom";
import { LogOut, Sparkles, Settings } from "lucide-react";
import MoodChart from "@/components/MoodChart";
import EmotionDetector from "@/components/EmotionDetector";
import Chatbot from "@/components/Chatbot";
import BreathingExercise from "@/components/BreathingExercise";
import EmergencyResources from "@/components/EmergencyResources";

const StatCard = ({ label, value, hint }: { label: string; value: string; hint: string }) => (
  <div className="glass p-4">
    <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    <div className="mt-1 text-2xl font-semibold text-gradient">{value}</div>
    <div className="text-xs text-muted-foreground">{hint}</div>
  </div>
);

const Dashboard = () => {
  const { user, gender, moods, logout } = useApp();
  const navigate = useNavigate();

  if (!user) {
    navigate("/");
    return null;
  }
  if (!gender) {
    navigate("/onboarding");
    return null;
  }

  const recent = moods.slice(-7);
  const avg = (recent.reduce((s, m) => s + m.mood, 0) / Math.max(1, recent.length)).toFixed(1);
  const trend = recent.length > 1 ? recent[recent.length - 1].mood - recent[0].mood : 0;

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  })();

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <main className="relative min-h-screen pb-12">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent-1/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-accent-2/10 blur-3xl" />

      {/* Top nav */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary glow-ring">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold">Lumen</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/onboarding")}
            className="hidden rounded-xl border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground transition hover:text-foreground sm:inline-flex"
            title="Change theme"
          >
            <Settings className="mr-1.5 h-3.5 w-3.5" /> Theme
          </button>
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-secondary/40 px-2 py-1.5">
            <img src={user.avatar} alt={user.name} className="h-7 w-7 rounded-full" />
            <div className="hidden text-xs sm:block">
              <div className="font-medium leading-tight">{user.name}</div>
              <div className="text-muted-foreground leading-tight">{user.email}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition hover:text-destructive"
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mb-6 animate-fade-in">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {greeting}, <span className="text-gradient">{user.name.split(" ")[0]}</span>.
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here's a quiet space, just for you. Take a breath — let's check in.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <StatCard label="7-day avg mood" value={`${avg}/6`} hint={trend >= 0 ? "↑ trending up" : "↓ needs care"} />
          <StatCard label="Check-ins" value={`${moods.length}`} hint="lifetime entries" />
          <StatCard label="Streak" value="5 days" hint="keep showing up 💛" />
        </div>

        {/* Main grid */}
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <div className="glass p-6">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-medium">Mood trends</h3>
                  <p className="text-xs text-muted-foreground">Your emotional landscape over time</p>
                </div>
                <span className="rounded-full border border-border/60 bg-secondary/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                  Last 14 days
                </span>
              </div>
              <MoodChart />
            </div>

            <EmotionDetector />

            <BreathingExercise />
          </div>

          <div className="space-y-5">
            <Chatbot />
            <EmergencyResources />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
