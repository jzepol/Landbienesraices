import Link from "next/link";
import { MessageCircle, ArrowDown, ArrowRight } from "lucide-react";
import { WHATSAPP_URL, SLOGAN_SECONDARY } from "@/lib/constants";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center bg-warm-black text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-mustard rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-mustard/50 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          <p className="text-mustard font-medium tracking-widest uppercase text-sm mb-6">
            Villa Mercedes, San Luis
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Hacemos realidad tus{" "}
            <span className="text-mustard">sueños inmobiliarios</span>
          </h1>
          <p className="font-display text-xl sm:text-2xl md:text-3xl text-white/90 font-medium mb-6">
            {SLOGAN_SECONDARY}
          </p>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl">
            Más que casas: galpones, locales comerciales, terrenos, emprendimientos
            y proyectos. Te acompañamos en cada paso con asesoramiento personalizado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hola! Quiero consultar sobre propiedades disponibles.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-mustard text-warm-black px-8 py-4 rounded-full text-base font-semibold hover:bg-mustard-dark transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              Consultanos por WhatsApp
            </a>
            <Link
              href="/propiedades"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white px-8 py-4 rounded-full text-base font-medium hover:border-mustard hover:text-mustard transition-colors"
            >
              Ver propiedades
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-5 h-5 text-white/30" />
      </div>
    </section>
  );
}