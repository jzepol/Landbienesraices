import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AdicionalCard from "@/components/adicionales/AdicionalCard";
import CatalogFilters from "@/components/catalog/CatalogFilters";
import Pagination from "@/components/ui/Pagination";
import { prisma } from "@/lib/prisma";
import { parseListParams, textSearchWhere } from "@/lib/listing";
import { PAGE_SIZE_FRONT, TIPOS_ADICIONAL } from "@/lib/constants";
import { Prisma } from "@/generated/prisma/client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Adicionales | CRIVELLARI BIENES RAÍCES",
  description:
    "Muebles, piletas, hornos y otros artículos que se venden por separado de las propiedades.",
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function AdicionalesPage({ searchParams }: PageProps) {
  const raw = await searchParams;
  const params = parseListParams(raw, PAGE_SIZE_FRONT);

  const where: Prisma.AdicionalWhereInput = {
    estado: true,
    ...textSearchWhere(params.q),
    ...(params.tipo ? { tipo: params.tipo } : {}),
  };

  const [adicionales, total] = await Promise.all([
    prisma.adicional.findMany({
      where,
      orderBy: { creadoEn: "desc" },
      skip: params.skip,
      take: params.pageSize,
    }),
    prisma.adicional.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-mustard font-medium tracking-widest uppercase text-sm mb-3">
            Fuera de las propiedades
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-warm-black mb-3">
            Adicionales
          </h1>
          <p className="text-warm-black/60 mb-8 max-w-2xl">
            Muebles, piletas, hornos y otros artículos que se venden por separado.
            Buscá por título o descripción. {total} {total === 1 ? "resultado" : "resultados"}.
          </p>

          <CatalogFilters
            action="/adicionales"
            q={params.q}
            tipo={params.tipo}
            tipos={TIPOS_ADICIONAL}
          />

          {adicionales.length === 0 ? (
            <div className="text-center py-16 bg-cream rounded-2xl">
              <p className="text-warm-black/50 text-lg">
                {params.q
                  ? `No encontramos adicionales para “${params.q}”.`
                  : "No hay adicionales publicados en este momento."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {adicionales.map((adicional) => (
                <AdicionalCard key={adicional.id} adicional={adicional} />
              ))}
            </div>
          )}

          <Pagination
            page={params.page}
            totalPages={totalPages}
            basePath="/adicionales"
            query={{ q: params.q, tipo: params.tipo }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
