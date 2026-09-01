import Link from "next/link";
import Image from "next/image";
import { Adicional } from "@/generated/prisma/client";
import { formatPrice, parseFotos } from "@/lib/utils";

interface AdicionalCardProps {
  adicional: Adicional;
}

export default function AdicionalCard({ adicional }: AdicionalCardProps) {
  const fotos = parseFotos(adicional.fotos);
  const imagen = adicional.fotoPrincipal || fotos[0] || "/uploads/placeholder.svg";

  return (
    <Link
      href={`/adicionales/${adicional.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-warm-black/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-warm-black/5">
        <Image
          src={imagen}
          alt={adicional.titulo}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-warm-black/80 text-white text-xs font-medium px-3 py-1 rounded-full">
            {adicional.tipo}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-warm-black group-hover:text-mustard transition-colors line-clamp-1">
          {adicional.titulo}
        </h3>
        {adicional.descripcion && (
          <p className="text-sm text-warm-black/50 mt-2 line-clamp-2">{adicional.descripcion}</p>
        )}
        <p className="font-display text-2xl font-bold text-mustard mt-3">
          {formatPrice(adicional.precio, adicional.moneda)}
        </p>
      </div>
    </Link>
  );
}
