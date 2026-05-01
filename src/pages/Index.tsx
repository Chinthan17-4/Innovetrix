import { useApp } from "@/context/AppContext";
import { Navigate } from "react-router-dom";
import Landing from "./Landing";
import { Sparkles } from "lucide-react";

const Index = () => {
  const { user, gender, loading } = useApp();

  // While Firebase is resolving the session, show a full-screen spinner
  // This prevents a flash redirect to Landing before auth is confirmed
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary glow-ring animate-pulse">
          <Sparkles className="h-7 w-7 text-primary-foreground" />
        </div>
        <p className="text-sm text-muted-foreground animate-pulse">Loading Lumen…</p>
      </div>
    );
  }

  // Already fully signed in → go straight to dashboard
  if (user && gender) return <Navigate to="/dashboard" replace />;

  // Signed in but hasn't picked a theme yet → go to onboarding
  if (user && !gender) return <Navigate to="/onboarding" replace />;

  // Not signed in → show the landing / login page
  return <Landing />;
};

export default Index;
