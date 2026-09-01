import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import {
  PAGE_SIZE_DASHBOARD,
  PAGE_SIZE_FRONT,
  paginatedResult,
  parseListParams,
  textSearchWhere,
} from "@/lib/listing";
import { Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const params = parseListParams(
    searchParams,
    searchParams.get("all") === "true" ? PAGE_SIZE_DASHBOARD : PAGE_SIZE_FRONT
  );

  if (params.all) {
    const { error } = await requireAuth();
    if (error) return error;
  }

  const where: Prisma.PropiedadWhereInput = {
    ...textSearchWhere(params.q),
    ...(params.tipo ? { tipo: params.tipo } : {}),
    ...(params.operacion ? { operacion: params.operacion } : {}),
  };

  if (!params.all) {
    where.estado = true;
  } else if (params.estado === "activa") {
    where.estado = true;
  } else if (params.estado === "inactiva") {
    where.estado = false;
  }

  const [items, total] = await Promise.all([
    prisma.propiedad.findMany({
      where,
      orderBy: { creadoEn: "desc" },
      skip: params.skip,
      take: params.pageSize,
    }),
    prisma.propiedad.count({ where }),
  ]);

  return NextResponse.json(paginatedResult(items, total, params.page, params.pageSize));
}

export async function POST(request: NextRequest) {
  const { error } = await requireAuth();
  if (error) return error;

  try {
    const body = await request.json();
    const propiedad = await prisma.propiedad.create({ data: body });
    return NextResponse.json(propiedad, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Error al crear la propiedad" }, { status: 400 });
  }
}
