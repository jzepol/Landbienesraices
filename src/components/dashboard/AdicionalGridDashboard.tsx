"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { Adicional } from "@/generated/prisma/client";
import { formatPrice, parseFotos } from "@/lib/utils";
import AdicionalFilters from "./AdicionalFilters";
import SearchBar from "@/components/ui/SearchBar";
import Pagination from "@/components/ui/Pagination";
import { AdicionalFilters as Filters, PaginatedResponse } from "@/types";
import { PAGE_SIZE_DASHBOARD } from "@/lib/constants";

export default function AdicionalGridDashboard() {
  const [items, setItems] = useState<Adicional[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<Filters>({});
  const [qInput, setQInput] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQ(qInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [qInput]);

  const fetchAdicionales = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      all: "true",
      page: String(page),
      pageSize: String(PAGE_SIZE_DASHBOARD),
    });
    if (q) params.set("q", q);
    if (filters.tipo) params.set("tipo", filters.tipo);
    if (filters.estado) params.set("estado", filters.estado);

    const res = await fetch(`/api/adicionales?${params}`);
    if (res.ok) {
      const data: PaginatedResponse<Adicional> = await res.json();
      if (data.items.length === 0 && data.total > 0 && page > 1) {
        setPage(data.totalPages);
        return;
      }
      setItems(data.items);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    }
    setLoading(false);
  }, [page, q, filters]);

  useEffect(() => {
    fetchAdicionales();
  }, [fetchAdicionales]);

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este adicional?")) return;
    const res = await fetch(`/api/adicionales/${id}`, { method: "DELETE" });
    if (res.ok) fetchAdicionales();
  };

  const handleToggleEstado = async (id: number, estado: boolean) => {
    const res = await fetch(`/api/adicionales/${id}/estado`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: !estado }),
    });
    if (res.ok) fetchAdicionales();
  };

  const handleFilters = (next: Filters) => {
    setFilters(next);
    setPage(1);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-warm-black">
          Adicionales ({total})
        </h2>
        <Link
          href="/dashboard/adicionales/nueva"
          className="bg-mustard text-warm-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-mustard-dark transition-colors"
        >
          + Nuevo adicional
        </Link>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <SearchBar value={qInput} onChange={setQInput} />
        <AdicionalFilters filters={filters} onChange={handleFilters} />
      </div>

      {loading ? (
        <p className="text-warm-black/50">Cargando adicionales...</p>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-warm-black/5">
          <p className="text-warm-black/50">
            {q || filters.tipo || filters.estado
              ? "No hay adicionales que coincidan con la búsqueda."
              : "Todavía no hay adicionales cargados."}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {items.map((adicional) => {
              const fotos = parseFotos(adicional.fotos);
              const imagen = adicional.fotoPrincipal || fotos[0] || "/uploads/placeholder.svg";

              return (
                <div
                  key={adicional.id}
                  className="bg-white rounded-2xl overflow-hidden border border-warm-black/5 shadow-sm"
                >
                  <div className="relative aspect-[16/10] bg-warm-black/5">
                    <Image src={imagen} alt={adicional.titulo} fill className="object-cover" sizes="400px" />
                    <span
                      className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${
                        adicional.estado ? "bg-green-500 text-white" : "bg-red-500 text-white"
                      }`}
                    >
                      {adicional.estado ? "Activo" : "Inactivo"}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="font-display font-semibold text-warm-black line-clamp-1">
                      {adicional.titulo}
                    </h3>
                    <p className="text-xs text-warm-black/50 mt-1">{adicional.tipo}</p>
                    <p className="font-display text-lg font-bold text-mustard mt-2">
                      {formatPrice(adicional.precio, adicional.moneda)}
                    </p>

                    <div className="flex gap-2 mt-4">
                      <Link
                        href={`/dashboard/adicionales/editar/${adicional.id}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-cream text-warm-black px-3 py-2 rounded-lg text-sm font-medium hover:bg-mustard/20 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Editar
                      </Link>
                      <button
                        onClick={() => handleToggleEstado(adicional.id, adicional.estado)}
                        className="inline-flex items-center justify-center gap-1.5 bg-cream text-warm-black px-3 py-2 rounded-lg text-sm font-medium hover:bg-mustard/20 transition-colors"
                        title={adicional.estado ? "Desactivar" : "Activar"}
                      >
                        {adicional.estado ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(adicional.id)}
                        className="inline-flex items-center justify-center gap-1.5 bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
