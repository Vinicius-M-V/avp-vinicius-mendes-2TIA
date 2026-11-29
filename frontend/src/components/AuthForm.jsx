import { useState } from "react";
import { createDemoAccount, findDemoAccount } from "../demoStorage";
import Feedback from "./Feedback";

export default function AuthForm({ onAuthenticated, notice, noticeType = "info" }) {
  const [mode, setMode] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const isRegister = mode === "register";

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !senha || (isRegister && !nome.trim())) {
      setMessageType("error");
      setMessage("Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      if (isRegister) {
        const created = createDemoAccount(nome, email);
        if (!created) {
          setMessageType("error");
          setMessage("Já existe uma conta de demonstração com este e-mail.");
          return;
        }
        setMode("login");
        setSenha("");
        setMessageType("success");
        setEmail(email.trim());
        setMessage("Conta de demonstração criada. Agora você pode entrar.");
        return;
      }

      const account = findDemoAccount(email);
      if (!account) {
        setMessageType("error");
        setMessage("Conta local não encontrada. Crie uma conta de demonstração primeiro.");
        return;
      }

      onAuthenticated(account);
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível salvar os dados locais.");
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setMessage("");
    setMessageType("info");
  }

  const fieldClassName = "mt-1.5 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-8">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-9">
        <div className="mb-6 grid size-11 place-items-center rounded-xl bg-blue-800 text-lg font-bold text-white" aria-hidden="true">H</div>
        <p className="text-xs font-bold tracking-[0.16em] text-blue-700">CATÁLOGO DE HERÓIS</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          {isRegister ? "Crie sua conta demo" : "Bem-vindo"}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {isRegister ? "Crie um perfil local para experimentar a tela." : "Entre para abrir seu catálogo local."}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Acesso à conta">
          <button
            type="button"
            role="tab"
            aria-selected={!isRegister}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${!isRegister ? "bg-white text-blue-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            onClick={() => changeMode("login")}
          >
            Entrar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isRegister}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${isRegister ? "bg-white text-blue-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
            onClick={() => changeMode("register")}
          >
            Criar conta
          </button>
        </div>

        <p className="mt-5 rounded-lg bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-800">
          Modo demonstração: a senha não é verificada nem armazenada. Não use dados reais.
        </p>

        <form className="mt-5 flex flex-col gap-4" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="text-sm font-semibold text-slate-700">
              Nome
              <input
                autoComplete="name"
                className={fieldClassName}
                value={nome}
                onChange={(event) => setNome(event.target.value)}
                placeholder="Seu nome"
                maxLength={100}
                required
              />
            </label>
          )}
          <label className="text-sm font-semibold text-slate-700">
            E-mail
            <input
              type="email"
              autoComplete="email"
              className={fieldClassName}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="voce@exemplo.com"
              required
            />
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Senha
            <input
              type="password"
              autoComplete={isRegister ? "new-password" : "current-password"}
              className={fieldClassName}
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Digite qualquer senha"
              required
            />
          </label>
          <button
            className="mt-1 min-h-11 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            type="submit"
          >
            {isRegister ? "Criar conta local" : "Entrar"}
          </button>
        </form>

        <Feedback type={message ? messageType : noticeType}>
          {message || notice}
        </Feedback>
      </section>
    </main>
  );
}
