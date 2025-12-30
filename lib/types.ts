// Data types for the sales dashboard

export type MedioPago = "EFECTIVO" | "TARJETA" | "TRANSFERENCIA" | "CTA_CTE"

export type CategoriaGasto = "ALQUILER" | "SERVICIOS" | "PROVEEDORES" | "SUELDOS" | "MARKETING" | "OTROS"

export interface Vendedora {
  id: string
  nombre: string
  activa: boolean
  porcentajeComision: number // 0.10 = 10%
  objetivoMensual?: number
}

export interface ItemVenta {
  producto: string
  categoria: string
  cantidad: number
  precioUnitario: number
}

export interface Venta {
  id: string
  fechaHora: Date
  vendedoraId: string
  medioPago: MedioPago
  total: number
  nota?: string
  items?: ItemVenta[]
}

export interface Gasto {
  id: string
  fecha: Date
  categoria: CategoriaGasto
  medioPago: MedioPago
  monto: number
  descripcion: string
  recurrente: boolean
}

export interface CierreCaja {
  id: string
  fecha: Date
  saldoInicial: number
  efectivoContado: number
  observaciones?: string
}

export interface Configuracion {
  moneda: "ARS"
  tasaIVA?: number
}

// Helper types for calculations
export interface VentasPorVendedora {
  vendedoraId: string
  vendedoraNombre: string
  total: number
  cantidad: number
  comision: number
}

export interface VentasPorMedioPago {
  medioPago: MedioPago
  total: number
  porcentaje: number
}
