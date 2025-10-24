import { useState } from "react";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [currentView, setCurrentView] = useState<"landing" | "login">("landing");

  const handleLoginClick = () => {
    setCurrentView("login");
  };

  const handleBackToLanding = () => {
    setCurrentView("landing");
  };

  const handleLogin = (user: { email: string; name: string; role: string; verified: boolean }) => {
    // Redirect to external URL after login
    window.location.href = "http://170.187.238.9:3000/";
  };

  return (
    <>
      {currentView === "landing" && <LandingPage onLoginClick={handleLoginClick} />}
      {currentView === "login" && (
        <LoginPage onLogin={handleLogin} onBack={handleBackToLanding} />
      )}
      <Toaster />
    </>
  );
}
