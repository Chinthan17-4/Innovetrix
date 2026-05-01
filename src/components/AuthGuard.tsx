// ─────────────────────────────────────────────
// AuthGuard
// Protects routes that require a logged-in user.
// Shows a spinner while Firebase resolves the
// auth state, then redirects to "/" if no user.
// ─────────────────────────────────────────────
import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Sparkles } from "lucide-react";

const AuthGuard = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useApp();

  // While Firebase is still resolving the session, show a centered spinner
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        {/* Animated logo */}
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary glow-ring animate-pulse">
          <Sparkles className="h-7 w-7 text-primary-foreground" />
        </div>
        <p className="text-sm text-muted-foreground animate-pulse">
          Signing you in…
        </p>
      </div>
    );
  }

  // No user → redirect to the landing / login page
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // User is authenticated → render the protected page
  return <>{children}</>;
};

export default AuthGuard;
