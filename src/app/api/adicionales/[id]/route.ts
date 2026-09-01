import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  const adicional = await prisma.adicional.findUnique({
    where: { id: adicionalId },
  });

  if (!adicional) {
    return NextResponse.json({ error: "Adicional no encontrado" }, { status: 404 });
  }

  return NextResponse.json(adicional);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const adicional = await prisma.adicional.update({
      where: { id: adicionalId },
      data: body,
    });
    return NextResponse.json(adicional);
  } catch {
    return NextResponse.json({ error: "Error al actualizar el adicional" }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { error } = await requireAuth();
  if (error) return error;

  const { id } = await params;
  const adicionalId = parseInt(id, 10);

  if (isNaN(adicionalId)) {
    return NextResponse.json({ error: "ID inválido" }, { status: 400 });
  }

  try {
    await prisma.adicional.delete({ where: { id: adicionalId } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Error al eliminar el adicional" }, { status: 400 });
  }
}
