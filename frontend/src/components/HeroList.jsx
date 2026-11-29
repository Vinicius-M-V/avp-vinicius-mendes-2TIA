import HeroItem from "./HeroItem";

export default function HeroList({ heroes, loading, deletingId, onEdit, onDelete }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-[0.14em] text-blue-700">SEUS REGISTROS</p>
          <h2 className="mt-1 flex items-center gap-2 text-lg font-bold text-slate-900">
            Heróis
            <span className="grid min-w-6 place-items-center rounded-full bg-blue-50 px-1.5 py-0.5 text-xs font-semibold text-blue-800">{heroes.length}</span>
          </h2>
        </div>
      </div>

      {loading ? (
        <p className="flex min-h-28 items-center justify-center gap-2 border-t border-slate-100 text-sm text-slate-500">
          <span className="size-4 animate-spin rounded-full border-2 border-slate-200 border-t-blue-700" aria-hidden="true" />
          Carregando dados locais...
        </p>
      ) : heroes.length === 0 ? (
        <p className="flex min-h-28 items-center justify-center border-t border-slate-100 text-center text-sm text-slate-500">
          Nenhum herói cadastrado. Adicione o primeiro usando o formulário.
        </p>
      ) : (
        <div>
          {heroes.map((hero) => (
            <HeroItem
              key={hero.id}
              hero={hero}
              onEdit={onEdit}
              onDelete={onDelete}
              deleting={deletingId === hero.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}
