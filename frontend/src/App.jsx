import { useEffect, useState } from "react";
import api from "./api";
import AuthForm from "./components/AuthForm";
import Feedback from "./components/Feedback";
import HeroForm from "./components/HeroForm";
import HeroList from "./components/HeroList";
const SESSION_KEY = "herois-session";

function loadInitialState() {
  try {
    const savedSession = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    const usuario = savedSession?.usuario;
    if (usuario?.id && usuario?.nome && usuario?.email) {
      const session = {
        usuario: {
          id: usuario.id,
          nome: usuario.nome,
          email: usuario.email
        }
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return { session, notice: "", noticeType: "info" };
    }
  } catch {
    localStorage.removeItem(SESSION_KEY);
  }
  return { session: null, notice: "", noticeType: "info" };
}

function App() {
  const [initialState] = useState(loadInitialState);
  const [session, setSession] = useState(initialState.session);
  const [heroes, setHeroes] = useState([]);
  const [loading, setLoading] = useState(Boolean(initialState.session));
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingHero, setEditingHero] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [authNotice, setAuthNotice] = useState(initialState.notice);
  const [authNoticeType, setAuthNoticeType] = useState(initialState.noticeType);

  const sessionUserId = session?.usuario?.id;
  useEffect(() => {
    if (!sessionUserId) return undefined;

    let active = true;
    api.get("/herois")
      .then(({ data }) => {
        if (active) setHeroes(data);
      })
      .catch((error) => {
        if (!active) return;
        setMessageType("error");
        setMessage(error.response?.data?.message || "Não foi possível carregar os heróis.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [sessionUserId]);

  function startSession(nextSession) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    setLoading(true);
    setAuthNotice("");
    setMessage("");
  }

  function endSession() {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
    setHeroes([]);
    setLoading(false);
    setEditingHero(null);
    setMessage("");
    setAuthNoticeType("info");
    setAuthNotice("Você saiu da sua conta.");
  }

  async function saveHero(values) {
    setMessage("");
    setSaving(true);
    try {
      const { data } = editingHero
        ? await api.patch(`/herois/${editingHero.id}`, values)
        : await api.post("/herois", values);
      const savedHero = data.heroi || data;
      setHeroes((current) => editingHero
        ? current.map((hero) => hero.id === savedHero.id ? savedHero : hero)
        : [...current, savedHero]);
      setEditingHero(null);
      setMessage(editingHero ? "Herói atualizado com sucesso." : "Herói cadastrado com sucesso.");
      setMessageType("success");
      return true;
    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.message || "Não foi possível salvar o herói. Confira o token compartilhado.");
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function deleteHero(hero) {
    if (!window.confirm(`Excluir ${hero.nome}?`)) return;

    setDeletingId(hero.id);
    setMessage("");
    try {
      await api.delete(`/herois/${hero.id}`);
      setHeroes((current) => current.filter((item) => item.id !== hero.id));
      if (editingHero?.id === hero.id) setEditingHero(null);
      setMessage("Herói removido com sucesso.");
      setMessageType("success");
    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.message || "Não foi possível excluir o herói. Confira o token compartilhado.");
    } finally {
      setDeletingId(null);
    }
  }

  if (!session) {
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
          <span className="hidden text-sm text-slate-500 sm:inline">Olá, {session.usuario.nome}</span>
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
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Seu catálogo de heróis</h1>
        <p className="mt-2 text-slate-500">Seus registros são armazenados no banco de dados.</p>
      </section>

      <Feedback type={messageType}>{message}</Feedback>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.5fr)]">
        <HeroForm
          key={editingHero?.id ?? "new"}
          hero={editingHero}
          loading={saving}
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
        O CRUD usa um Bearer token compartilhado apenas para demonstração.
      </footer>
    </main>
  );
}

export default App;
