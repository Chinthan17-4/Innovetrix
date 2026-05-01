import { useNavigate } from "react-router-dom";
import { useApp, Gender } from "@/context/AppContext";
import { User, UserRound, Users, ArrowRight } from "lucide-react";
import { useState } from "react";

const options: { id: Gender; label: string; desc: string; Icon: any }[] = [
  { id: "female", label: "Female", desc: "Soft, warm aesthetic with lavender & rose accents.", Icon: UserRound },
  { id: "male", label: "Male", desc: "Crisp, high-tech aesthetic with cyan & emerald accents.", Icon: User },
  { id: "other", label: "Prefer not to say", desc: "A balanced, calming experience.", Icon: Users },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { setGender, user } = useApp();
  const [selected, setSelected] = useState<Gender | null>(null);

  const submit = () => {
    if (!selected) return;
    setGender(selected);
    setTimeout(() => navigate("/dashboard"), 200);
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6 py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-1/20 blur-3xl animate-pulse-soft" />

      <div className="relative w-full max-w-3xl animate-fade-in">
        <div className="mb-10 text-center">
          <span className="mb-4 inline-block rounded-full border border-border/70 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            Welcome{user ? `, ${user.name.split(" ")[0]}` : ""}
          </span>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Personalize your <span className="text-gradient">experience</span>
          </h1>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            We tailor visuals & tone to make Lumen feel like yours. You can change this anytime.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {options.map(({ id, label, desc, Icon }) => {
            const active = selected === id;
            return (
              <button
                key={id}
                onClick={() => setSelected(id)}
                className={`glass hover-lift group relative overflow-hidden p-5 text-left transition-all ${
                  active ? "glow-ring border-accent-1/60" : ""
                }`}
              >
                <div
                  className={`mb-4 grid h-11 w-11 place-items-center rounded-xl transition-all ${
                    active ? "bg-gradient-primary" : "bg-secondary"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? "text-primary-foreground" : "text-foreground"}`} />
                </div>
                <div className="text-base font-medium">{label}</div>
                <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
                {active && (
                  <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-accent-1 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            disabled={!selected}
            onClick={submit}
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default Onboarding;
