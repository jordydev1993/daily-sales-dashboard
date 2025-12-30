import type { Vendedora, Venta, Gasto, CierreCaja, Configuracion } from "./types"

// Mock Vendedoras
export const vendedoras: Vendedora[] = [
  {
    id: "1",
    nombre: "Isabela",
    activa: true,
    porcentajeComision: 0.12,
    objetivoMensual: 250000,
  },
  {
    id: "2",
    nombre: "Tatiana",
    activa: true,
    porcentajeComision: 0.1,
    objetivoMensual: 200000,
  },
  {
    id: "3",
    nombre: "Joaco",
    activa: true,
    porcentajeComision: 0.08,
    objetivoMensual: 150000,
  },
]

// Mock Ventas (últimos 30 días)
export const ventas: Venta[] = [
  // Hoy
  {
    id: "v1",
    fechaHora: new Date(),
    vendedoraId: "1",
    medioPago: "EFECTIVO",
    total: 15000,
    nota: "Cliente frecuente",
  },
  {
    id: "v2",
    fechaHora: new Date(),
    vendedoraId: "2",
    medioPago: "TARJETA",
    total: 32000,
  },
  {
    id: "v3",
    fechaHora: new Date(),
    vendedoraId: "3",
    medioPago: "TRANSFERENCIA",
    total: 8500,
  },
  // Ayer
  {
    id: "v4",
    fechaHora: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    vendedoraId: "1",
    medioPago: "EFECTIVO",
    total: 12000,
  },
  {
    id: "v5",
    fechaHora: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    vendedoraId: "2",
    medioPago: "TARJETA",
    total: 28000,
  },
  {
    id: "v6",
    fechaHora: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    vendedoraId: "1",
    medioPago: "CTA_CTE",
    total: 5500,
  },
  // Hace 2 días
  {
    id: "v7",
    fechaHora: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    vendedoraId: "3",
    medioPago: "EFECTIVO",
    total: 9500,
  },
  {
    id: "v8",
    fechaHora: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    vendedoraId: "2",
    medioPago: "TRANSFERENCIA",
    total: 22000,
  },
  // Semana pasada (más ventas)
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `v${9 + i}`,
    fechaHora: new Date(Date.now() - (3 + i) * 24 * 60 * 60 * 1000),
    vendedoraId: ["1", "2", "3"][Math.floor(Math.random() * 3)],
    medioPago: ["EFECTIVO", "TARJETA", "TRANSFERENCIA", "CTA_CTE"][Math.floor(Math.random() * 4)] as any,
    total: Math.floor(Math.random() * 40000) + 5000,
  })),
]

// Mock Gastos
export const gastos: Gasto[] = [
  {
    id: "g1",
    fecha: new Date(),
    categoria: "SERVICIOS",
    medioPago: "TRANSFERENCIA",
    monto: 3500,
    descripcion: "Luz",
    recurrente: true,
  },
  {
    id: "g2",
    fecha: new Date(),
    categoria: "PROVEEDORES",
    medioPago: "TRANSFERENCIA",
    monto: 45000,
    descripcion: "Mercadería",
    recurrente: false,
  },
  {
    id: "g3",
    fecha: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    categoria: "ALQUILER",
    medioPago: "TRANSFERENCIA",
    monto: 80000,
    descripcion: "Alquiler local",
    recurrente: true,
  },
  {
    id: "g4",
    fecha: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    categoria: "MARKETING",
    medioPago: "TARJETA",
    monto: 12000,
    descripcion: "Anuncios Facebook",
    recurrente: false,
  },
  {
    id: "g5",
    fecha: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    categoria: "SERVICIOS",
    medioPago: "EFECTIVO",
    monto: 2000,
    descripcion: "Gas",
    recurrente: true,
  },
]

// Mock Cierres de Caja
export const cierresCaja: CierreCaja[] = [
  {
    id: "c1",
    fecha: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    saldoInicial: 5000,
    efectivoContado: 28500,
    observaciones: "Todo en orden",
  },
  {
    id: "c2",
    fecha: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    saldoInicial: 3000,
    efectivoContado: 11200,
    observaciones: "Faltaron $300",
  },
]

export const configuracion: Configuracion = {
  moneda: "ARS",
  tasaIVA: 0.21,
}
