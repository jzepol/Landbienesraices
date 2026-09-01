import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/propiedades/PropertyCard";
import CatalogFilters from "@/components/catalog/CatalogFilters";
import Pagination from "@/components/ui/Pagination";
import { prisma } from "@/lib/prisma";
import { parseListParams, textSearchWhere } from "@/lib/listing";
import { OPERACIONES, PAGE_SIZE_FRONT, TIPOS_PROPIEDAD } from "@/lib/constants";
import { Prisma } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Propiedades | CRIVELLARI BIENES RAÍCES",
  description:
    "Catálogo de propiedades en Villa Mercedes y alrededores. Buscá por título o descripción.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PropiedadesPage({ searchParams }: PageProps) {
  const raw = await searchParams;
  const params = parseListParams(raw, PAGE_SIZE_FRONT);

  const where: Prisma.PropiedadWhereInput = {
    estado: true,
    ...textSearchWhere(params.q),
    ...(params.tipo ? { tipo: params.tipo } : {}),
    ...(params.operacion ? { operacion: params.operacion } : {}),
  };

  const [propiedades, total] = await Promise.all([
    prisma.propiedad.findMany({
      where,
      orderBy: { creadoEn: "desc" },
      skip: params.skip,
      take: params.pageSize,
    }),
    prisma.propiedad.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-mustard font-medium tracking-widest uppercase text-sm mb-3">
            Catálogo
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-warm-black mb-3">
            Propiedades disponibles
          </h1>
          <p className="text-warm-black/60 mb-8 max-w-2xl">
            Buscá por título o alguna palabra de la descripción. {total}{" "}
            {total === 1 ? "resultado" : "resultados"}.
          </p>

          <CatalogFilters
            action="/propiedades"
            q={params.q}
            tipo={params.tipo}
            tipos={TIPOS_PROPIEDAD}
            tipoLabel="Todos los tipos"
            operacion={params.operacion}
            operaciones={OPERACIONES}
          />

          {propiedades.length === 0 ? (
            <div className="text-center py-16 bg-cream rounded-2xl">
              <p className="text-warm-black/50 text-lg">
                {params.q
                  ? `No encontramos propiedades para “${params.q}”.`
                  : "No hay propiedades disponibles en este momento."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {propiedades.map((propiedad) => (
                <PropertyCard key={propiedad.id} propiedad={propiedad} />
              ))}
            </div>
          )}

          <Pagination
            page={params.page}
            totalPages={totalPages}
            basePath="/propiedades"
            query={{ q: params.q, tipo: params.tipo, operacion: params.operacion }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
