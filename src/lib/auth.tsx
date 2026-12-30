import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type User = { id: string; name: string; email: string };
type Stored = { users: { email: string; password: string; name: string; id: string }[]; currentId: string | null };

const KEY = "trendz.auth.v1";

function read(): Stored {
  if (typeof window === "undefined") return { users: [], currentId: null };
  try { return JSON.parse(localStorage.getItem(KEY) || "") as Stored; }
  catch { return { users: [], currentId: null }; }
}
function write(s: Stored) { localStorage.setItem(KEY, JSON.stringify(s)); }

type Ctx = {
  user: User | null;
  ready: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
};

const AuthCtx = createContext<Ctx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const s = read();
    if (s.currentId) {
      const u = s.users.find(u => u.id === s.currentId);
      if (u) setUser({ id: u.id, name: u.name, email: u.email });
    }
    setReady(true);
  }, []);

  async function signIn(email: string, password: string) {
    const s = read();
    const u = s.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!u) throw new Error("Invalid email or password");
    s.currentId = u.id; write(s);
    setUser({ id: u.id, name: u.name, email: u.email });
  }
  async function signUp(name: string, email: string, password: string) {
    const s = read();
    if (s.users.some(u => u.email.toLowerCase() === email.toLowerCase())) throw new Error("Email already registered");
    const u = { id: crypto.randomUUID(), name, email, password };
    s.users.push(u); s.currentId = u.id; write(s);
    setUser({ id: u.id, name: u.name, email: u.email });
  }
  function signOut() {
    const s = read(); s.currentId = null; write(s); setUser(null);
  }

  return <AuthCtx.Provider value={{ user, ready, signIn, signUp, signOut }}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const c = useContext(AuthCtx);
  if (!c) throw new Error("useAuth must be within AuthProvider");
  return c;
}
