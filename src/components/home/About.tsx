import Image from "next/image";
import { BRAND_FULL, SLOGAN_PRIMARY } from "@/lib/constants";

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-mustard font-medium tracking-widest uppercase text-sm mb-4">
              Quiénes somos
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-warm-black mb-6">
              {SLOGAN_PRIMARY}
            </h2>
            <div className="space-y-4 text-warm-black/70 leading-relaxed">
              <p>
                <strong className="text-warm-black">{BRAND_FULL}</strong> nació en
                Villa Mercedes con una misión clara: {SLOGAN_PRIMARY.toLowerCase()}.
                Con transparencia, dedicación y un trato cercano.
              </p>
              <p>
                No solo casas: acompañamos proyectos con galpones, locales comerciales,
                terrenos y emprendimientos. Nuestro símbolo, el{" "}
                <strong className="text-warm-black">Benteveo</strong>, representa la
                confianza y la libertad de elegir tu próximo destino.
              </p>
              <p>
                Ya sea que busques comprar, alquilar o invertir, te brindamos
                asesoramiento personalizado para tomar la mejor decisión.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-warm-black/10">
              <p className="font-display text-2xl md:text-3xl lg:text-4xl font-bold text-warm-black">
                Cecilia Crivellari
              </p>
              <p className="text-mustard font-semibold text-lg md:text-xl mt-2">
                Martillera pública
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square max-w-md mx-auto bg-warm-black rounded-3xl overflow-hidden flex items-center justify-center p-6">
              <Image
                src="/images/benteveo.jpg"
                alt={`Benteveo, símbolo de ${BRAND_FULL}`}
                width={500}
                height={500}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-mustard rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-mustard/30 rounded-xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}