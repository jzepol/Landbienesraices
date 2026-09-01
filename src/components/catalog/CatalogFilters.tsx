import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";

interface CatalogFiltersProps {
  action: string;
  q: string;
  tipo?: string;
  tipos: readonly string[];
  tipoLabel?: string;
  operacion?: string;
  operaciones?: readonly string[];
}

export default function CatalogFilters({
  action,
  q,
  tipo,
  tipos,
  tipoLabel = "Todas las categorías",
  operacion,
  operaciones,
}: CatalogFiltersProps) {
  const selectClass =
    "px-4 py-2.5 rounded-xl border border-warm-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mustard/50";

  return (
    <form
      method="get"
      action={action}
      key={`${q}-${tipo || ""}-${operacion || ""}`}
      className="flex flex-wrap gap-3 mb-10"
    >
      <SearchBar defaultValue={q} />

      <select name="tipo" defaultValue={tipo || ""} className={selectClass}>
        <option value="">{tipoLabel}</option>
        {tipos.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {operaciones && (
        <select name="operacion" defaultValue={operacion || ""} className={selectClass}>
          <option value="">Todas las operaciones</option>
          {operaciones.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      )}

      <button
        type="submit"
        className="bg-mustard text-warm-black px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-mustard-dark transition-colors"
      >
        Buscar
      </button>

      {(q || tipo || operacion) && (
        <Link
          href={action}
          className="px-4 py-2.5 rounded-xl text-sm font-medium text-warm-black/60 hover:text-mustard transition-colors"
        >
          Limpiar
        </Link>
      )}
    </form>
  );
}
