import { useState } from "react";
import { Icon } from "./components/Icon.jsx";
import LoginForm from "./components/LoginForm.jsx";

const VALID_USERNAME = "adminpos";
const VALID_PASSWORD = "4dm1nn";

export default function App() {
  const [error, setError] = useState("");

  const handleLogin = ({ username, password }) => {
    console.log("Login attempt:", { username });
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
      setError("");
      window.location.href = "http://localhost:5173";
    } else {
      setError("Username atau password salah");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      {/* Header */}
      <header className="fixed top-0 z-50 flex w-full items-center justify-between bg-surface px-gutter py-md">
        <div className="flex items-center gap-xs">
          <Icon name="terminal" className="text-headline-md text-primary" />
          <h1 className="font-headline-md text-headline-md font-bold text-primary">
            Precision Retail
          </h1>
        </div>
      </header>

      {/* Main */}
      <main className="flex flex-grow items-center justify-center px-gutter pb-12 pt-24">
        <LoginForm onLogin={handleLogin} error={error} />
      </main>

      {/* Bottom Decor */}
      <div className="pointer-events-none fixed bottom-0 left-0 flex w-full items-end justify-between p-lg">
        <div className="h-32 w-32 rounded-full bg-secondary-container/20 blur-3xl" />
        <div className="h-48 w-48 rounded-full bg-primary-container/10 blur-3xl" />
      </div>
    </div>
  );
}
