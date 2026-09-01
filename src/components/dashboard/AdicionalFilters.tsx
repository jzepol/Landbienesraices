"use client";

import { TIPOS_ADICIONAL } from "@/lib/constants";
import { AdicionalFilters as Filters } from "@/types";

interface AdicionalFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export default function AdicionalFilters({ filters, onChange }: AdicionalFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={filters.tipo || ""}
        onChange={(e) => onChange({ ...filters, tipo: e.target.value || undefined })}
        className="px-4 py-2 rounded-xl border border-warm-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mustard/50"
      >
        <option value="">Todas las categorías</option>
        {TIPOS_ADICIONAL.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <select
        value={filters.estado || ""}
        onChange={(e) => onChange({ ...filters, estado: e.target.value || undefined })}
        className="px-4 py-2 rounded-xl border border-warm-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mustard/50"
      >
        <option value="">Todos los estados</option>
        <option value="activa">Activos</option>
        <option value="inactiva">Inactivos</option>
      </select>
    </div>
  );
}
