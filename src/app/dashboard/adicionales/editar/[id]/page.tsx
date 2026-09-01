import { notFound } from "next/navigation";
import AdicionalForm from "@/components/dashboard/AdicionalForm";
import { prisma } from "@/lib/prisma";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditarAdicionalPage({ params }: PageProps) {
  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) notFound();

  const adicional = await prisma.adicional.findUnique({
    where: { id: adicionalId },
  });

  if (!adicional) notFound();

  return <AdicionalForm adicional={adicional} />;
}
