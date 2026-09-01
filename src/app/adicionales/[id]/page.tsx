import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Tag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyGallery from "@/components/propiedades/PropertyGallery";
import ShareButton from "@/components/propiedades/ShareButton";
import { prisma } from "@/lib/prisma";
import { formatPrice, parseFotos, getWhatsAppLink, getAdicionalWhatsAppMessage } from "@/lib/utils";

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const adicionalId = parseInt(id, 10);
  if (isNaN(adicionalId)) return { title: "Adicional" };

  const adicional = await prisma.adicional.findUnique({
    where: { id: adicionalId },
    select: { titulo: true, descripcion: true },
  });

  if (!adicional) return { title: "Adicional" };

  return {
    title: `${adicional.titulo} | CRIVELLARI BIENES RAÍCES`,
    description: adicional.descripcion || adicional.titulo,
  };
}

export default async function AdicionalDetailPage({ params }: PageProps) {
  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) notFound();

  const adicional = await prisma.adicional.findUnique({
    where: { id: adicionalId },
  });

  if (!adicional || !adicional.estado) notFound();

  const fotos = parseFotos(adicional.fotos);
  const whatsappLink = getWhatsAppLink(getAdicionalWhatsAppMessage(adicional.titulo, adicional.id));

  return (
    <>
      <Navbar />
      <main className="pt-20 md:pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/adicionales"
            className="inline-flex items-center gap-2 text-sm text-warm-black/60 hover:text-mustard transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a adicionales
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <PropertyGallery
                fotos={fotos.length > 0 ? fotos : [adicional.fotoPrincipal || "/uploads/placeholder.svg"]}
                titulo={adicional.titulo}
              />
            </div>

            <div>
              <span className="inline-flex items-center gap-1.5 bg-warm-black text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
                <Tag className="w-3 h-3" />
                {adicional.tipo}
              </span>

              <h1 className="font-display text-2xl md:text-3xl font-bold text-warm-black">
                {adicional.titulo}
              </h1>

              <p className="font-display text-3xl font-bold text-mustard mt-4">
                {formatPrice(adicional.precio, adicional.moneda)}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-4 rounded-full font-semibold hover:bg-green-700 transition-colors text-center"
                >
                  <MessageCircle className="w-5 h-5" />
                  Consultar por WhatsApp
                </a>
                <ShareButton
                  titulo={adicional.titulo}
                  text={`Mirá este adicional: ${adicional.titulo}`}
                />
              </div>
            </div>
          </div>

          {adicional.descripcion && (
            <section className="mt-12">
              <h2 className="font-display text-xl font-semibold text-warm-black mb-4">
                Descripción
              </h2>
              <p className="text-warm-black/70 leading-relaxed whitespace-pre-line">
                {adicional.descripcion}
              </p>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
