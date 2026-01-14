import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem("session") || "null");
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);

  useEffect(() => {
    localStorage.setItem("session", JSON.stringify(session));
  }, [session]);

  const isAuthed = !!session?.email;

  function login(email) {
    const e = String(email || "").trim().toLowerCase();
    if (!e) return;
    setSession({ email: e, ts: Date.now() });
  }

  function logout() {
    setSession(null);
    try {
      localStorage.removeItem("session");
    } catch {
      // ignore
    }
  }

  const value = useMemo(() => ({ session, isAuthed, login, logout }), [session, isAuthed]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
