import { useApp } from "@/context/AppContext";
import { Navigate } from "react-router-dom";
import Landing from "./Landing";

const Index = () => {
  const { user, gender } = useApp();
  if (user && gender) return <Navigate to="/dashboard" replace />;
  if (user && !gender) return <Navigate to="/onboarding" replace />;
  return <Landing />;
};

export default Index;
