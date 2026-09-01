-- AlterTable
CREATE INDEX "Propiedad_estado_creadoEn_idx" ON "Propiedad"("estado", "creadoEn");

-- CreateTable
CREATE TABLE "Adicional" (
    "id" SERIAL NOT NULL,
    "titulo" TEXT NOT NULL,
    "descripcion" TEXT,
    "tipo" TEXT NOT NULL,
    "estado" BOOLEAN NOT NULL DEFAULT true,
    "precio" DOUBLE PRECISION NOT NULL,
    "moneda" TEXT NOT NULL DEFAULT 'ARS',
    "fotos" TEXT,
    "fotoPrincipal" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizadoEn" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Adicional_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Adicional_estado_creadoEn_idx" ON "Adicional"("estado", "creadoEn");

-- CreateIndex
CREATE INDEX "Adicional_tipo_idx" ON "Adicional"("tipo");
