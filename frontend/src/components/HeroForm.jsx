import { useState } from "react";

const EMPTY_FORM = { nome: "", primeiraAparicao: "" };

export default function HeroForm({ hero, loading, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => hero
    ? { nome: hero.nome, primeiraAparicao: hero.primeiraAparicao }
    : EMPTY_FORM);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.nome.trim() || !form.primeiraAparicao.trim()) return;
    const saved = await onSubmit({ nome: form.nome.trim(), primeiraAparicao: form.primeiraAparicao.trim() });
    if (saved && !hero) setForm(EMPTY_FORM);
  }

  const inputClassName = "mt-1.5 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

  return (
    <form className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" onSubmit={handleSubmit}>
      <div className="mb-1 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-blue-700">{hero ? "EDIÇÃO" : "NOVO REGISTRO"}</p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">{hero ? "Editar herói" : "Adicionar herói"}</h2>
        </div>
        {hero && (
          <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50" type="button" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
      <label className="text-sm font-semibold text-slate-700">
        Nome
        <input className={inputClassName} name="nome" value={form.nome} onChange={handleChange} placeholder="Ex.: Mulher-Maravilha" maxLength={255} required />
      </label>
      <label className="text-sm font-semibold text-slate-700">
        Primeira aparição
        <input className={inputClassName} name="primeiraAparicao" value={form.primeiraAparicao} onChange={handleChange} placeholder="Ex.: 1941" maxLength={10} required />
      </label>
      <button className="mt-1 min-h-11 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-wait disabled:opacity-60" type="submit" disabled={loading}>
        {loading ? "Salvando..." : hero ? "Salvar alterações" : "Cadastrar herói"}
      </button>
    </form>
  );
}
