import { useState } from "react";
import AuthForm from "./components/AuthForm";
import Feedback from "./components/Feedback";
import HeroForm from "./components/HeroForm";
import HeroList from "./components/HeroList";
import {
  clearDemoSession,
  persistDemoHeroes,
  readDemoState,
  saveDemoSession,
} from "./demoStorage";

function loadInitialState() {
  try {
    return { ...readDemoState(), notice: "", noticeType: "info" };
  } catch (error) {
    return {
      user: null,
      heroes: [],
      notice: error instanceof Error ? error.message : "Não foi possível ler os dados deste navegador.",
      noticeType: "error",
    };
  }
}

function App() {
  const [initialState] = useState(loadInitialState);
  const [user, setUser] = useState(initialState.user);
  const [heroes, setHeroes] = useState(initialState.heroes);
  const [loading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingHero, setEditingHero] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [authNotice, setAuthNotice] = useState(initialState.notice);
  const [authNoticeType, setAuthNoticeType] = useState(initialState.noticeType);

  function startSession(account) {
    saveDemoSession(account);
    setUser(account);
    setAuthNotice("");
  }

  function endSession() {
    try {
      clearDemoSession();
      setUser(null);
      setEditingHero(null);
      setMessage("");
      setAuthNoticeType("info");
      setAuthNotice("Você saiu da demonstração.");
    } catch (error) {
      setAuthNoticeType("error");
      setAuthNotice(error instanceof Error ? error.message : "Não foi possível encerrar a sessão local.");
    }
  }

  function saveHero(values) {
    setMessage("");
    try {
      const nextHeroes = editingHero
        ? heroes.map((hero) => hero.id === editingHero.id ? { ...hero, ...values } : hero)
        : [...heroes, {
            id: heroes.reduce((largestId, hero) => Math.max(largestId, Number(hero.id) || 0), 0) + 1,
            ...values,
          }];

      persistDemoHeroes(nextHeroes);
      setHeroes(nextHeroes);
      setEditingHero(null);
      setMessage(editingHero ? "Herói atualizado neste navegador." : "Herói cadastrado neste navegador.");
      setMessageType("success");
      return true;
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível salvar o herói localmente.");
      return false;
    }
  }

  function deleteHero(hero) {
    if (!window.confirm(`Excluir ${hero.nome}?`)) return;

    setDeletingId(hero.id);
    setMessage("");
    try {
      const nextHeroes = heroes.filter((item) => item.id !== hero.id);
      persistDemoHeroes(nextHeroes);
      setHeroes(nextHeroes);
      if (editingHero?.id === hero.id) setEditingHero(null);
      setMessage("Herói removido deste navegador.");
      setMessageType("success");
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível excluir o herói localmente.");
    } finally {
      setDeletingId(null);
    }
  }

  if (!user) {
    return (
      <AuthForm
        onAuthenticated={startSession}
        notice={authNotice}
        noticeType={authNoticeType}
      />
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex items-center justify-between border-b border-slate-200 pb-5">
        <a className="flex items-center gap-3 font-bold text-slate-900 no-underline" href="/" aria-label="Catálogo de heróis, início">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-800 text-lg text-white">H</span>
          <span>Heróis<span className="font-medium text-slate-400">.app</span></span>
        </a>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-slate-500 sm:inline">Olá, {user.nome}</span>
          <button
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            type="button"
            onClick={endSession}
          >
            Sair
          </button>
        </div>
      </header>

      <section className="py-9">
        <p className="text-xs font-bold tracking-[0.16em] text-blue-700">MODO DEMONSTRAÇÃO</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Seu catálogo de heróis</h1>
        <p className="mt-2 text-slate-500">Os registros ficam salvos somente neste navegador.</p>
      </section>

      <Feedback type="info">
        Demonstração local: não há autenticação real nem conexão com o backend.
      </Feedback>
      <Feedback type={messageType}>{message}</Feedback>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.5fr)]">
        <HeroForm
          key={editingHero?.id ?? "new"}
          hero={editingHero}
          loading={false}
          onSubmit={saveHero}
          onCancel={() => setEditingHero(null)}
        />
        <HeroList
          heroes={heroes}
          loading={loading}
          deletingId={deletingId}
          onEdit={(hero) => {
            setEditingHero(hero);
            setMessage("");
          }}
          onDelete={deleteHero}
        />
      </div>
      <footer className="py-7 text-center text-xs text-slate-400">
        Contas e heróis são armazenados no localStorage deste navegador.
      </footer>
    </main>
  );
}

export default App;
