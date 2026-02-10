"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Role, UserSession } from "@/lib/types";
import { clearSession, getSession, setSession, updateRole } from "@/lib/session";

type AuthCtx = {
  session: UserSession | null;
  isReady: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setRole: (role: Role) => void;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [sessionState, setSessionState] = useState<UserSession | null>(null);
  const [isReady, setReady] = useState(false);

  useEffect(() => {
    setSessionState(getSession());
    setReady(true);
  }, []);

  const login = async (email: string, _password: string) => {
    // Credentials flow with role selection after login (role switcher).
    const name = email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
    const s: UserSession = { email, name, role: "Program Manager" };
    setSession(s);
    setSessionState(s);
  };

  const logout = () => {
    clearSession();
    setSessionState(null);
  };

  const setRoleFn = (role: Role) => {
    updateRole(role);
    const s = getSession();
    setSessionState(s);
  };

  const value = useMemo<AuthCtx>(() => ({ session: sessionState, isReady, login, logout, setRole: setRoleFn }), [sessionState, isReady]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
}
