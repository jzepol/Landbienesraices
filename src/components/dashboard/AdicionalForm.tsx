"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Adicional } from "@/generated/prisma/client";
import { TIPOS_ADICIONAL, MONEDAS } from "@/lib/constants";
import { parseFotos } from "@/lib/utils";
import ImageUploader from "./ImageUploader";

interface AdicionalFormProps {
  adicional?: Adicional;
}

const emptyForm = {
  titulo: "",
  descripcion: "",
  tipo: "Muebles",
  estado: true,
  precio: 0,
  moneda: "ARS",
  fotos: [] as string[],
  fotoPrincipal: "",
};

export default function AdicionalForm({ adicional }: AdicionalFormProps) {
  const router = useRouter();
  const isEditing = !!adicional;

  const [form, setForm] = useState(() => {
    if (!adicional) return emptyForm;
    const fotos = parseFotos(adicional.fotos);
    return {
      titulo: adicional.titulo,
      descripcion: adicional.descripcion || "",
      tipo: adicional.tipo,
      estado: adicional.estado,
      precio: adicional.precio,
      moneda: adicional.moneda,
      fotos,
      fotoPrincipal: adicional.fotoPrincipal || fotos[0] || "",
    };
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.titulo.trim()) {
      setError("El título es obligatorio");
      return;
    }
    if (form.precio <= 0) {
      setError("El precio debe ser mayor a 0");
      return;
    }
    if (form.fotos.length === 0) {
      setError("Debe subir al menos una foto");
      return;
    }

    setSaving(true);

    const payload = {
      titulo: form.titulo,
      descripcion: form.descripcion || null,
      tipo: form.tipo,
      estado: form.estado,
      precio: form.precio,
      moneda: form.moneda,
      fotos: JSON.stringify(form.fotos),
      fotoPrincipal: form.fotoPrincipal || form.fotos[0],
    };

    const url = isEditing ? `/api/adicionales/${adicional.id}` : "/api/adicionales";
    const method = isEditing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/dashboard/adicionales");
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error || "Error al guardar");
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-warm-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-mustard/50 focus:border-mustard transition-colors";
  const labelClass = "block text-sm font-medium text-warm-black mb-1.5";
  const tipos = TIPOS_ADICIONAL.includes(form.tipo as (typeof TIPOS_ADICIONAL)[number])
    ? TIPOS_ADICIONAL
    : ([form.tipo, ...TIPOS_ADICIONAL] as const);

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-warm-black">
          {isEditing ? "Editar adicional" : "Nuevo adicional"}
        </h2>
        <p className="text-sm text-warm-black/50 mt-1">
          Artículos que se venden aparte de las propiedades: muebles, piletas, hornos y más.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
      )}

      <section className="bg-white rounded-2xl p-6 border border-warm-black/5 space-y-5">
        <h3 className="font-display text-lg font-semibold text-warm-black">Información básica</h3>

        <div>
          <label className={labelClass}>Título *</label>
          <input
            type="text"
            required
            value={form.titulo}
            onChange={(e) => update("titulo", e.target.value)}
            className={inputClass}
            placeholder="Ej: Horno de barro para quincho"
          />
        </div>

        <div>
          <label className={labelClass}>Descripción</label>
          <textarea
            rows={4}
            value={form.descripcion}
            onChange={(e) => update("descripcion", e.target.value)}
            className={`${inputClass} resize-none`}
            placeholder="Descripción del artículo, medidas, estado, etc."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Categoría</label>
            <select value={form.tipo} onChange={(e) => update("tipo", e.target.value)} className={inputClass}>
              {tipos.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Estado</label>
            <div className="flex items-center gap-3 h-[46px]">
              <button
                type="button"
                onClick={() => update("estado", !form.estado)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  form.estado ? "bg-green-500" : "bg-warm-black/20"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    form.estado ? "left-6" : "left-0.5"
                  }`}
                />
              </button>
              <span className="text-sm text-warm-black/70">
                {form.estado ? "Activo" : "Inactivo"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 border border-warm-black/5 space-y-5">
        <h3 className="font-display text-lg font-semibold text-warm-black">Precio</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Precio *</label>
            <input
              type="number"
              required
              min={0}
              value={form.precio || ""}
              onChange={(e) => update("precio", parseFloat(e.target.value) || 0)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Moneda</label>
            <select value={form.moneda} onChange={(e) => update("moneda", e.target.value)} className={inputClass}>
              {MONEDAS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 border border-warm-black/5">
        <ImageUploader
          fotos={form.fotos}
          fotoPrincipal={form.fotoPrincipal}
          onChange={(fotos, fotoPrincipal) => {
            update("fotos", fotos);
            update("fotoPrincipal", fotoPrincipal);
          }}
        />
      </section>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="bg-mustard text-warm-black px-8 py-3 rounded-full font-semibold hover:bg-mustard-dark transition-colors disabled:opacity-50"
        >
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear adicional"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/dashboard/adicionales")}
          className="px-8 py-3 rounded-full font-medium text-warm-black/60 hover:text-warm-black transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
