// Simple client-side mock auth for the skeleton. Will be replaced with real backend later.
const KEY = "nova-aurora-auth";

export type AuthUser = {
  matricula: string;
  nome: string;
};

export function getUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function signIn(matricula: string, _senha: string): AuthUser {
  const user: AuthUser = {
    matricula,
    nome: matricula
      .replace(/[^a-zA-Z\s.]/g, "")
      .split(/[.\s]/)
      .filter(Boolean)
      .map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase())
      .join(" ") || "Servidor Municipal",
  };
  window.localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function signOut() {
  window.localStorage.removeItem(KEY);
}
