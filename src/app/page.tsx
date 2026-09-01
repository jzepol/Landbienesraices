import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import PropertyGrid from "@/components/home/PropertyGrid";
import AdicionalGrid from "@/components/home/AdicionalGrid";
import Contact from "@/components/home/Contact";
import { prisma } from "@/lib/prisma";
import { HOME_PREVIEW_COUNT } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [propiedades, adicionales] = await Promise.all([
    prisma.propiedad.findMany({
      where: { estado: true },
      orderBy: { creadoEn: "desc" },
      take: HOME_PREVIEW_COUNT,
    }),
    prisma.adicional.findMany({
      where: { estado: true },
      orderBy: { creadoEn: "desc" },
      take: HOME_PREVIEW_COUNT,
    }),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <PropertyGrid propiedades={propiedades} preview />
        {adicionales.length > 0 && <AdicionalGrid adicionales={adicionales} preview />}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
