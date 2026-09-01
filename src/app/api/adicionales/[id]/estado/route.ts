import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

type RouteParams = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  try {
    const { estado } = await request.json();
    const adicional = await prisma.adicional.update({
      where: { id: adicionalId },
      data: { estado: Boolean(estado) },
    });
    return NextResponse.json(adicional);
  } catch {
    return NextResponse.json({ error: "Error al actualizar el estado" }, { status: 400 });
  }
}
