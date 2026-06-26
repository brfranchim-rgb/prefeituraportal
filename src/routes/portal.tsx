import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Brasao } from "@/components/Brasao";
import { getUser, signOut, type AuthUser } from "@/lib/auth";
import { emails, documentos, lixeira } from "@/lib/mock-data";
import { Mail, FileText, Trash2, LogOut, Menu, Search } from "lucide-react";

type Aba = "emails" | "documentos" | "lixeira";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: "Portal do Servidor — Prefeitura de Nova Aurora" },
      {
        name: "description",
        content:
          "Caixa interna de mensagens, documentos e lixeira do Portal do Servidor da Prefeitura de Nova Aurora.",
      },
    ],
  }),
  component: PortalPage,
});

function PortalPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [aba, setAba] = useState<Aba>("emails");
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const u = getUser();
    if (!u) {
      navigate({ to: "/login" });
      return;
    }
    setUser(u);
  }, [navigate]);

  function handleSair() {
    signOut();
    navigate({ to: "/login" });
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top gold strip */}
      <div className="h-1.5 bg-gold" />

      {/* Header */}
      <header className="bg-header text-header-foreground">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Brasao className="w-10 h-10 object-contain shrink-0" />
          <div className="min-w-0 flex-1">
            <h1 className="text-sm sm:text-base font-semibold truncate">
              Portal do Servidor
            </h1>
            <p className="text-[11px] sm:text-xs text-header-foreground/70 truncate">
              Prefeitura Municipal de Nova Aurora
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-sm">
            <div className="text-right leading-tight">
              <div className="font-medium">{user.nome}</div>
              <div className="text-[11px] text-header-foreground/70">
                Matrícula {user.matricula}
              </div>
            </div>
            <button
              onClick={handleSair}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20 text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </div>

          <button
            onClick={() => setMenuAberto((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20"
            aria-label="Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {menuAberto && (
          <div className="sm:hidden border-t border-header-foreground/15 px-4 py-3">
            <div className="text-sm font-medium">{user.nome}</div>
            <div className="text-xs text-header-foreground/70 mb-3">
              Matrícula {user.matricula}
            </div>
            <button
              onClick={handleSair}
              className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-md bg-header-foreground/10 hover:bg-header-foreground/20 text-sm"
            >
              <LogOut className="w-4 h-4" /> Sair do portal
            </button>
          </div>
        )}
      </header>

      {/* Tabs — desktop */}
      <nav className="hidden sm:block bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 flex gap-1">
          <TabButton aba="emails" current={aba} onClick={setAba} icon={<Mail className="w-4 h-4" />} label="Emails" count={emails.filter((e) => !e.lido).length} />
          <TabButton aba="documentos" current={aba} onClick={setAba} icon={<FileText className="w-4 h-4" />} label="Documentos" count={documentos.length} />
          <TabButton aba="lixeira" current={aba} onClick={setAba} icon={<Trash2 className="w-4 h-4" />} label="Lixeira" count={lixeira.length} />
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-4 sm:py-6 pb-24 sm:pb-6">
        <SearchBar aba={aba} />
        {aba === "emails" && <EmailsView />}
        {aba === "documentos" && <DocumentosView />}
        {aba === "lixeira" && <LixeiraView />}
      </main>

      {/* Bottom nav — mobile */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 bg-card border-t border-border shadow-[0_-2px_8px_rgba(0,0,0,0.04)]">
        <div className="grid grid-cols-3">
          <BottomTab aba="emails" current={aba} onClick={setAba} icon={<Mail className="w-5 h-5" />} label="Emails" />
          <BottomTab aba="documentos" current={aba} onClick={setAba} icon={<FileText className="w-5 h-5" />} label="Documentos" />
          <BottomTab aba="lixeira" current={aba} onClick={setAba} icon={<Trash2 className="w-5 h-5" />} label="Lixeira" />
        </div>
      </nav>
    </div>
  );
}

function TabButton({
  aba,
  current,
  onClick,
  icon,
  label,
  count,
}: {
  aba: Aba;
  current: Aba;
  onClick: (a: Aba) => void;
  icon: React.ReactNode;
  label: string;
  count?: number;
}) {
  const active = aba === current;
  return (
    <button
      onClick={() => onClick(aba)}
      className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
        active
          ? "border-gold text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      {icon}
      <span>{label}</span>
      {typeof count === "number" && count > 0 && (
        <span className="ml-1 text-[11px] font-semibold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">
          {count}
        </span>
      )}
    </button>
  );
}

function BottomTab({
  aba,
  current,
  onClick,
  icon,
  label,
}: {
  aba: Aba;
  current: Aba;
  onClick: (a: Aba) => void;
  icon: React.ReactNode;
  label: string;
}) {
  const active = aba === current;
  return (
    <button
      onClick={() => onClick(aba)}
      className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
        active ? "text-primary" : "text-muted-foreground"
      }`}
    >
      <div className={`${active ? "text-primary" : ""}`}>{icon}</div>
      <span>{label}</span>
      <div className={`h-0.5 w-8 rounded-full ${active ? "bg-gold" : "bg-transparent"}`} />
    </button>
  );
}

function SearchBar({ aba }: { aba: Aba }) {
  const placeholder =
    aba === "emails"
      ? "Buscar emails, remetentes, assuntos..."
      : aba === "documentos"
        ? "Buscar documentos, decretos, ofícios..."
        : "Buscar na lixeira...";
  return (
    <div className="mb-4">
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder={placeholder}
          className="w-full h-11 pl-9 pr-3 rounded-md border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
    </div>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-base sm:text-lg font-semibold text-foreground truncate">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="text-center py-12 text-sm text-muted-foreground border border-dashed border-border rounded-md bg-card">
      {label}
    </div>
  );
}

function EmailsView() {
  return (
    <section>
      <SectionTitle title="Caixa de entrada" subtitle={`${emails.length} mensagens`} />
      <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
        {emails.map((e) => (
          <li
            key={e.id}
            className="px-4 py-3 hover:bg-accent/50 cursor-pointer transition-colors flex gap-3"
          >
            <div className="shrink-0 mt-1">
              <div
                className={`w-2 h-2 rounded-full ${e.lido ? "bg-transparent border border-muted-foreground/40" : "bg-gold"}`}
                aria-hidden
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className={`text-sm truncate ${e.lido ? "text-muted-foreground" : "font-semibold text-foreground"}`}>
                  {e.remetente}
                </p>
                <span className="text-[11px] text-muted-foreground shrink-0">{e.data}</span>
              </div>
              <p className={`text-sm truncate ${e.lido ? "text-muted-foreground" : "text-foreground"}`}>
                {e.assunto}
              </p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">{e.preview}</p>
              <span className="inline-block mt-1.5 text-[10px] uppercase tracking-wide bg-secondary text-secondary-foreground rounded px-1.5 py-0.5">
                {e.setor}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DocumentosView() {
  return (
    <section>
      <SectionTitle title="Documentos" subtitle={`${documentos.length} arquivos`} />
      <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
        {documentos.map((d) => (
          <li
            key={d.id}
            className="px-4 py-3 hover:bg-accent/50 cursor-pointer transition-colors flex gap-3 items-start"
          >
            <div className="shrink-0 w-10 h-10 rounded-md bg-secondary text-secondary-foreground grid place-items-center">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground truncate">{d.titulo}</p>
              <p className="text-xs text-muted-foreground truncate">
                {d.autor} · {d.data}
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[10px] uppercase tracking-wide bg-primary/10 text-primary rounded px-1.5 py-0.5">
                  {d.tipo}
                </span>
                <span className="text-[11px] text-muted-foreground">{d.tamanho}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LixeiraView() {
  return (
    <section>
      <SectionTitle
        title="Lixeira"
        subtitle="Itens são removidos automaticamente após 30 dias"
      />
      {lixeira.length === 0 ? (
        <EmptyState label="A lixeira está vazia." />
      ) : (
        <ul className="bg-card border border-border rounded-md divide-y divide-border overflow-hidden">
          {lixeira.map((i) => (
            <li
              key={i.id}
              className="px-4 py-3 flex gap-3 items-start"
            >
              <div className="shrink-0 w-10 h-10 rounded-md bg-secondary text-secondary-foreground grid place-items-center">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground truncate">{i.titulo}</p>
                <p className="text-xs text-muted-foreground">
                  {i.origem} · excluído em {i.excluidoEm}
                </p>
              </div>
              <button className="text-xs text-primary hover:underline shrink-0">
                Restaurar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
