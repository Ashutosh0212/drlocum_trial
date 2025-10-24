import { LandingPage } from "./components/LandingPage";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const handleLoginClick = () => {
    window.location.href = "http://170.187.238.9:3000/";
  };

  return (
    <>
      <LandingPage onLoginClick={handleLoginClick} />
      <Toaster />
    </>
  );
}
