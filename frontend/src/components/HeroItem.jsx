export default function HeroItem({ hero, onEdit, onDelete, deleting }) {
  return (
    <article className="flex flex-wrap items-center gap-3 border-t border-slate-100 py-4 sm:flex-nowrap">
      <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-blue-50 font-bold text-blue-800" aria-hidden="true">
        {hero.nome?.trim().charAt(0)?.toUpperCase() || "?"}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold text-slate-900">{hero.nome}</h3>
        <p className="mt-1 text-xs text-slate-500">Primeira aparição <strong className="font-semibold text-slate-600">{hero.primeiraAparicao}</strong></p>
      </div>
      <div className="ml-14 flex gap-2 sm:ml-0">
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50" type="button" onClick={() => onEdit(hero)}>
          Editar
        </button>
        <button className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:cursor-wait disabled:opacity-60" type="button" onClick={() => onDelete(hero)} disabled={deleting}>
          {deleting ? "Removendo..." : "Excluir"}
        </button>
      </div>
    </article>
  );
}
