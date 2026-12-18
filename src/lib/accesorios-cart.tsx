"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from "react";

/**
 * Carrito de /accesorios, separado del de cajas (otra clave de localStorage).
 * El precio guardado aquí solo sirve para mostrar: al confirmar, el servidor
 * vuelve a leer precios y stock de la base de datos.
 */
export interface LineaAccesorio {
  id: string;
  slug: string;
  nombre: string;
  precio: number;
  foto: string | null;
  /** null = sin control de stock. */
  stock: number | null;
  cantidad: number;
}

type ProductoCarrito = Omit<LineaAccesorio, "cantidad">;

const STORAGE_KEY = "cdi-cart-accesorios-v1";
const MAX_POR_PRODUCTO = 20;

function tope(stock: number | null) {
  return stock === null ? MAX_POR_PRODUCTO : Math.min(stock, MAX_POR_PRODUCTO);
}

function esLineaValida(v: unknown): v is LineaAccesorio {
  if (typeof v !== "object" || v === null) return false;
  const l = v as Record<string, unknown>;
  return (
    typeof l.id === "string" &&
    typeof l.slug === "string" &&
    typeof l.nombre === "string" &&
    typeof l.precio === "number" &&
    (typeof l.foto === "string" || l.foto === null) &&
    (typeof l.stock === "number" || l.stock === null) &&
    typeof l.cantidad === "number" &&
    l.cantidad > 0
  );
}

interface CarritoAccesorios {
  lineas: LineaAccesorio[];
  listo: boolean;
  totalItems: number;
  subtotal: number;
  agregar: (p: ProductoCarrito, cantidad?: number) => void;
  quitar: (id: string) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  vaciar: () => void;
}

const Ctx = createContext<CarritoAccesorios | null>(null);

type Estado = { lineas: LineaAccesorio[]; listo: boolean };
type Accion =
  | { tipo: "cargar"; lineas: LineaAccesorio[] }
  | { tipo: "fijar"; actualizar: (l: LineaAccesorio[]) => LineaAccesorio[] };

function reducer(estado: Estado, accion: Accion): Estado {
  if (accion.tipo === "cargar") return { lineas: accion.lineas, listo: true };
  return { ...estado, lineas: accion.actualizar(estado.lineas) };
}

export function AccesoriosCartProvider({ children }: { children: React.ReactNode }) {
  const [{ lineas, listo }, dispatch] = useReducer(reducer, { lineas: [], listo: false });
  const setLineas = useCallback(
    (actualizar: (l: LineaAccesorio[]) => LineaAccesorio[]) => dispatch({ tipo: "fijar", actualizar }),
    []
  );

  useEffect(() => {
    let guardadas: LineaAccesorio[] = [];
    try {
      const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(guardado)) guardadas = guardado.filter(esLineaValida);
    } catch {
      // Carrito dañado: se empieza vacío.
    }
    dispatch({ tipo: "cargar", lineas: guardadas });
  }, []);

  useEffect(() => {
    if (listo) localStorage.setItem(STORAGE_KEY, JSON.stringify(lineas));
  }, [lineas, listo]);

  const agregar = useCallback((p: ProductoCarrito, cantidad = 1) => {
    setLineas((actual) => {
      const existente = actual.find((l) => l.id === p.id);
      const max = tope(p.stock);
      if (existente) {
        return actual.map((l) =>
          l.id === p.id ? { ...l, ...p, cantidad: Math.min(l.cantidad + cantidad, max) } : l
        );
      }
      return [...actual, { ...p, cantidad: Math.min(cantidad, max) }];
    });
  }, [setLineas]);

  const quitar = useCallback((id: string) => {
    setLineas((actual) => actual.filter((l) => l.id !== id));
  }, [setLineas]);

  const cambiarCantidad = useCallback((id: string, cantidad: number) => {
    setLineas((actual) =>
      actual
        .map((l) => (l.id === id ? { ...l, cantidad: Math.min(cantidad, tope(l.stock)) } : l))
        .filter((l) => l.cantidad > 0)
    );
  }, [setLineas]);

  const vaciar = useCallback(() => setLineas(() => []), [setLineas]);

  const valor = useMemo<CarritoAccesorios>(
    () => ({
      lineas,
      listo,
      totalItems: lineas.reduce((acc, l) => acc + l.cantidad, 0),
      subtotal: lineas.reduce((acc, l) => acc + l.precio * l.cantidad, 0),
      agregar,
      quitar,
      cambiarCantidad,
      vaciar,
    }),
    [lineas, listo, agregar, quitar, cambiarCantidad, vaciar]
  );

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useCarritoAccesorios() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCarritoAccesorios debe usarse dentro de AccesoriosCartProvider.");
  return ctx;
}

export const MAX_CANTIDAD_ACCESORIO = MAX_POR_PRODUCTO;
export { tope as topeCantidadAccesorio };
