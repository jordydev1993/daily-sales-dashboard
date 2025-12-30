import type { Venta, Gasto, Vendedora, CierreCaja, VentasPorVendedora, VentasPorMedioPago, MedioPago } from "./types"

// Format currency in ARS
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Filter data by date range
export function filterByDateRange(items: (Venta | Gasto | CierreCaja)[], startDate: Date, endDate: Date) {
  return items.filter((item) => {
    const itemDate = "fechaHora" in item ? item.fechaHora : item.fecha
    return itemDate >= startDate && itemDate <= endDate
  })
}

// Calculate total sales
export function calcularVentasTotales(ventas: Venta[]): number {
  return ventas.reduce((sum, venta) => sum + venta.total, 0)
}

// Calculate sales by salesperson
export function calcularVentasPorVendedora(ventas: Venta[], vendedoras: Vendedora[]): VentasPorVendedora[] {
  const ventasPorVendedora = vendedoras.map((vendedora) => {
    const ventasVendedora = ventas.filter((v) => v.vendedoraId === vendedora.id)
    const total = calcularVentasTotales(ventasVendedora)
    const comision = total * vendedora.porcentajeComision

    return {
      vendedoraId: vendedora.id,
      vendedoraNombre: vendedora.nombre,
      total,
      cantidad: ventasVendedora.length,
      comision,
    }
  })

  return ventasPorVendedora.sort((a, b) => b.total - a.total)
}

// Calculate total commissions
export function calcularComisionesTotales(ventas: Venta[], vendedoras: Vendedora[]): number {
  const ventasPorVendedora = calcularVentasPorVendedora(ventas, vendedoras)
  return ventasPorVendedora.reduce((sum, v) => sum + v.comision, 0)
}

// Calculate total expenses
export function calcularGastosTotales(gastos: Gasto[]): number {
  return gastos.reduce((sum, gasto) => sum + gasto.monto, 0)
}

// Calculate net profit
export function calcularGananciaNeta(ventas: Venta[], gastos: Gasto[], vendedoras: Vendedora[]): number {
  const ventasTotales = calcularVentasTotales(ventas)
  const gastosTotales = calcularGastosTotales(gastos)
  const comisionesTotales = calcularComisionesTotales(ventas, vendedoras)

  return ventasTotales - gastosTotales - comisionesTotales
}

// Calculate sales by payment method
export function calcularVentasPorMedioPago(ventas: Venta[]): VentasPorMedioPago[] {
  const total = calcularVentasTotales(ventas)
  const mediosPago: MedioPago[] = ["EFECTIVO", "TARJETA", "TRANSFERENCIA", "CTA_CTE"]

  return mediosPago
    .map((medioPago) => {
      const ventasMedio = ventas.filter((v) => v.medioPago === medioPago)
      const totalMedio = calcularVentasTotales(ventasMedio)

      return {
        medioPago,
        total: totalMedio,
        porcentaje: total > 0 ? (totalMedio / total) * 100 : 0,
      }
    })
    .filter((m) => m.total > 0)
}

// Calculate cash closing expected balance
export function calcularSaldoEsperado(cierre: CierreCaja, ventas: Venta[], gastos: Gasto[]): number {
  const ventasEfectivo = ventas.filter(
    (v) => v.medioPago === "EFECTIVO" && v.fechaHora.toDateString() === cierre.fecha.toDateString(),
  )
  const gastosEfectivo = gastos.filter(
    (g) => g.medioPago === "EFECTIVO" && g.fecha.toDateString() === cierre.fecha.toDateString(),
  )

  const ingresosEfectivo = calcularVentasTotales(ventasEfectivo)
  const egresosEfectivo = calcularGastosTotales(gastosEfectivo)

  return cierre.saldoInicial + ingresosEfectivo - egresosEfectivo
}

// Calculate percentage change
export function calcularCambioPorcentual(actual: number, anterior: number): number {
  if (anterior === 0) return 100
  return ((actual - anterior) / anterior) * 100
}

// Get date ranges
export function obtenerRangoFechas(
  tipo: "hoy" | "ayer" | "semana" | "mes" | "personalizado",
  fechaInicio?: Date,
  fechaFin?: Date,
): { inicio: Date; fin: Date } {
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  switch (tipo) {
    case "hoy":
      return {
        inicio: hoy,
        fin: new Date(hoy.getTime() + 24 * 60 * 60 * 1000),
      }
    case "ayer":
      const ayer = new Date(hoy.getTime() - 24 * 60 * 60 * 1000)
      return {
        inicio: ayer,
        fin: hoy,
      }
    case "semana":
      const inicioSemana = new Date(hoy)
      inicioSemana.setDate(hoy.getDate() - 7)
      return {
        inicio: inicioSemana,
        fin: new Date(hoy.getTime() + 24 * 60 * 60 * 1000),
      }
    case "mes":
      const inicioMes = new Date(hoy)
      inicioMes.setDate(hoy.getDate() - 30)
      return {
        inicio: inicioMes,
        fin: new Date(hoy.getTime() + 24 * 60 * 60 * 1000),
      }
    case "personalizado":
      return {
        inicio: fechaInicio || hoy,
        fin: fechaFin || new Date(hoy.getTime() + 24 * 60 * 60 * 1000),
      }
    default:
      return {
        inicio: hoy,
        fin: new Date(hoy.getTime() + 24 * 60 * 60 * 1000),
      }
  }
}
