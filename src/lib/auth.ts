// Sessão do jogador no navegador. A senha NÃO é conferida aqui: quem confere é o
// servidor (src/lib/portal-api.ts). Guardamos o que o jogador digitou para que,
// ao recarregar a página, o portal possa pedir o conteúdo de novo ao servidor.
const KEY = "nova-aurora-auth";

export type AuthUser = {
  matricula: string;
  nome: string;
  senha: string;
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

export function signIn(matricula: string, senha: string): AuthUser {
  const user: AuthUser = {
    matricula,
    senha,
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
