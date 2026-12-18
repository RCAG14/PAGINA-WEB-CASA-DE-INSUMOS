-- CreateTable
CREATE TABLE "accesorios" (
    "id" TEXT NOT NULL,
    "numero" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "precio" DECIMAL(10,2) NOT NULL,
    "marca" TEXT,
    "estado" TEXT,
    "descripcion" TEXT,
    "fotos" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "stock" INTEGER,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "accesorios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedidos_accesorios" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "cliente_id" TEXT NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'Pendiente de pago',
    "entrega" TEXT NOT NULL DEFAULT 'recojo',
    "subtotal" DECIMAL(10,2) NOT NULL,
    "descuento" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "total" DECIMAL(10,2) NOT NULL,
    "envio_gratis" BOOLEAN NOT NULL DEFAULT false,
    "cupon_id" TEXT,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "actualizado_en" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pedidos_accesorios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pedidos_accesorios_detalle" (
    "id" TEXT NOT NULL,
    "pedido_id" TEXT NOT NULL,
    "accesorio_id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "precio_unitario" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "pedidos_accesorios_detalle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cupones_ruleta" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "cliente_nombre" TEXT NOT NULL,
    "cliente_telefono" TEXT,
    "nota" TEXT,
    "creado_por" TEXT,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "premio" TEXT,
    "canjeado_en" TIMESTAMP(3),
    "anulado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "cupones_ruleta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "giros_ruleta" (
    "id" TEXT NOT NULL,
    "cupon_id" TEXT NOT NULL,
    "numero" INTEGER NOT NULL,
    "resultado" TEXT NOT NULL,
    "creado_en" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "giros_ruleta_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "accesorios_numero_key" ON "accesorios"("numero");

-- CreateIndex
CREATE UNIQUE INDEX "accesorios_slug_key" ON "accesorios"("slug");

-- CreateIndex
CREATE INDEX "accesorios_activo_categoria_numero_idx" ON "accesorios"("activo", "categoria", "numero");

-- CreateIndex
CREATE UNIQUE INDEX "pedidos_accesorios_codigo_key" ON "pedidos_accesorios"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "pedidos_accesorios_cupon_id_key" ON "pedidos_accesorios"("cupon_id");

-- CreateIndex
CREATE INDEX "pedidos_accesorios_fecha_creacion_idx" ON "pedidos_accesorios"("fecha_creacion");

-- CreateIndex
CREATE INDEX "pedidos_accesorios_detalle_pedido_id_idx" ON "pedidos_accesorios_detalle"("pedido_id");

-- CreateIndex
CREATE UNIQUE INDEX "cupones_ruleta_codigo_key" ON "cupones_ruleta"("codigo");

-- CreateIndex
CREATE INDEX "cupones_ruleta_creado_en_idx" ON "cupones_ruleta"("creado_en");

-- CreateIndex
CREATE UNIQUE INDEX "giros_ruleta_cupon_id_numero_key" ON "giros_ruleta"("cupon_id", "numero");

-- AddForeignKey
ALTER TABLE "pedidos_accesorios" ADD CONSTRAINT "pedidos_accesorios_cliente_id_fkey" FOREIGN KEY ("cliente_id") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos_accesorios" ADD CONSTRAINT "pedidos_accesorios_cupon_id_fkey" FOREIGN KEY ("cupon_id") REFERENCES "cupones_ruleta"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos_accesorios_detalle" ADD CONSTRAINT "pedidos_accesorios_detalle_pedido_id_fkey" FOREIGN KEY ("pedido_id") REFERENCES "pedidos_accesorios"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos_accesorios_detalle" ADD CONSTRAINT "pedidos_accesorios_detalle_accesorio_id_fkey" FOREIGN KEY ("accesorio_id") REFERENCES "accesorios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "giros_ruleta" ADD CONSTRAINT "giros_ruleta_cupon_id_fkey" FOREIGN KEY ("cupon_id") REFERENCES "cupones_ruleta"("id") ON DELETE CASCADE ON UPDATE CASCADE;
