import { useState } from "react";
import { login, logout } from "./api";
import DashboardPage from "./DashboardPage";
import LoginScreen from "./LoginScreen";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("hugis-token"));
  const [accountEmail, setAccountEmail] = useState(() => localStorage.getItem("hugis-email") ?? "admin@hugis.local");

  async function handleLogin(email: string, password: string) {
    const session = await login(email, password);
    localStorage.setItem("hugis-token", session.token);
    localStorage.setItem("hugis-email", session.email);
    setToken(session.token);
    setAccountEmail(session.email);
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // The local session is still cleared if the API is already offline.
    }
    localStorage.removeItem("hugis-token");
    localStorage.removeItem("hugis-email");
    setToken(null);
  }

  if (!token) return <LoginScreen onLogin={handleLogin} />;
  return <DashboardPage accountEmail={accountEmail} onLogout={handleLogout} />;
}
