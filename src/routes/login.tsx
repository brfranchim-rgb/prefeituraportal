import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Brasao } from "@/components/Brasao";
import { signIn } from "@/lib/auth";
import { entrarPortal } from "@/lib/portal-api";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Acesso ao Portal — Prefeitura de Nova Aurora" },
      {
        name: "description",
        content:
          "Portal interno de comunicação da Prefeitura Municipal de Nova Aurora. Acesso restrito a servidores.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    if (!matricula.trim() || !senha.trim()) {
      setErro("Informe sua matrícula e senha.");
      return;
    }
    setCarregando(true);
    // Matrícula e senha são conferidas no servidor — elas não existem no navegador.
    entrarPortal({ data: { matricula: matricula.trim(), senha } })
      .then((res) => {
        if (res.ok) {
          signIn(matricula.trim(), senha);
          navigate({ to: "/portal" });
        } else {
          setErro("Matrícula ou senha inválida.");
          setCarregando(false);
        }
      })
      .catch(() => {
        setErro("Não foi possível acessar o portal. Tente novamente.");
        setCarregando(false);
      });
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top government bar */}
      <div className="h-2 bg-gold" />
      <div className="bg-header text-header-foreground px-4 py-2 text-xs flex items-center justify-between">
        <span className="uppercase tracking-wider">Governo Municipal</span>
        <span className="hidden sm:inline">Prefeitura de Nova Aurora — MG</span>
      </div>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center text-center mb-6">
            <Brasao className="w-28 h-28 sm:w-32 sm:h-32 object-contain" />
            <h1 className="mt-4 text-xl sm:text-2xl font-semibold text-foreground">
              Portal do Servidor
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Prefeitura Municipal de Nova Aurora
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-sm">
            <div className="border-b border-border px-5 py-3">
              <h2 className="text-sm font-semibold text-foreground">Acesso restrito</h2>
              <p className="text-xs text-muted-foreground">
                Utilize sua matrícula funcional para entrar.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="matricula" className="text-sm font-medium text-foreground">
                  Matrícula
                </label>
                <input
                  id="matricula"
                  type="text"
                  inputMode="numeric"
                  autoComplete="username"
                  value={matricula}
                  onChange={(e) => setMatricula(e.target.value)}
                  placeholder="Ex.: 12345"
                  className="w-full h-11 px-3 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="senha" className="text-sm font-medium text-foreground">
                  Senha
                </label>
                <input
                  id="senha"
                  type="password"
                  autoComplete="current-password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full h-11 px-3 rounded-md border border-input bg-background text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {erro && (
                <div className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2">
                  {erro}
                </div>
              )}

              <button
                type="submit"
                disabled={carregando}
                className="w-full h-11 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {carregando ? "Entrando..." : "Entrar"}
              </button>

              <button
                type="button"
                className="w-full text-sm text-primary hover:underline"
                onClick={() => alert("Procure o setor de Tecnologia da Informação.")}
              >
                Esqueci minha senha
              </button>
            </form>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            © {new Date().getFullYear()} Prefeitura Municipal de Nova Aurora
          </p>
        </div>
      </main>
    </div>
  );
}
