import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Adicional } from "@/generated/prisma/client";
import AdicionalCard from "@/components/adicionales/AdicionalCard";

interface AdicionalGridProps {
  adicionales: Adicional[];
  preview?: boolean;
}

export default function AdicionalGrid({ adicionales, preview = false }: AdicionalGridProps) {
  return (
    <section id="adicionales" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-mustard font-medium tracking-widest uppercase text-sm mb-4">
            Fuera de las propiedades
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-warm-black">
            Adicionales
          </h2>
          <p className="text-warm-black/60 mt-4 max-w-2xl mx-auto">
            Muebles, piletas, hornos y otros artículos que se venden por separado.
          </p>
        </div>

        {adicionales.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-warm-black/50 text-lg">
              No hay adicionales publicados en este momento.
            </p>
            <p className="text-warm-black/40 mt-2">
              Contactanos si estás buscando algo en particular.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {adicionales.map((adicional) => (
              <AdicionalCard key={adicional.id} adicional={adicional} />
            ))}
          </div>
        )}

        {preview && (
          <div className="text-center mt-12">
            <Link
              href="/adicionales"
              className="inline-flex items-center gap-2 bg-mustard text-warm-black px-8 py-3.5 rounded-full font-semibold hover:bg-mustard-dark transition-colors"
            >
              Ver todos los adicionales
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
