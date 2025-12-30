"use client"

import { useState, useMemo } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { KpiCard } from "@/components/dashboard/kpi-card"
import { DateFilter } from "@/components/dashboard/date-filter"
import { SalesChart } from "@/components/dashboard/sales-chart"
import { SalespersonChart } from "@/components/dashboard/salesperson-chart"
import { PaymentMethodChart } from "@/components/dashboard/payment-method-chart"
import { TopPerformersTable } from "@/components/dashboard/top-performers-table"
import { ventas as allVentas, gastos as allGastos, vendedoras } from "@/lib/mock-data"
import {
  formatCurrency,
  calcularVentasTotales,
  calcularGananciaNeta,
  calcularGastosTotales,
  calcularComisionesTotales,
  calcularVentasPorVendedora,
  calcularVentasPorMedioPago,
  obtenerRangoFechas,
  filterByDateRange,
  calcularCambioPorcentual,
} from "@/lib/calculations"
import { DollarSign, TrendingUp, Receipt, Percent } from "lucide-react"

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState<"hoy" | "ayer" | "semana" | "mes">("mes")

  const { ventas, gastos, ventasAnterior, gastosAnterior } = useMemo(() => {
    const { inicio, fin } = obtenerRangoFechas(dateRange)

    // Calculate period length to get previous period
    const periodLength = fin.getTime() - inicio.getTime()
    const inicioAnterior = new Date(inicio.getTime() - periodLength)

    const ventasActual = filterByDateRange(allVentas, inicio, fin)
    const gastosActual = filterByDateRange(allGastos, inicio, fin)
    const ventasPrev = filterByDateRange(allVentas, inicioAnterior, inicio)
    const gastosPrev = filterByDateRange(allGastos, inicioAnterior, inicio)

    return {
      ventas: ventasActual,
      gastos: gastosActual,
      ventasAnterior: ventasPrev,
      gastosAnterior: gastosPrev,
    }
  }, [dateRange])

  const ventasTotales = calcularVentasTotales(ventas)
  const ventasTotalesAnterior = calcularVentasTotales(ventasAnterior)
  const cambioVentas = calcularCambioPorcentual(ventasTotales, ventasTotalesAnterior)

  const gastosTotales = calcularGastosTotales(gastos)
  const gastosTotalesAnterior = calcularGastosTotales(gastosAnterior)
  const cambioGastos = calcularCambioPorcentual(gastosTotales, gastosTotalesAnterior)

  const comisionesTotales = calcularComisionesTotales(ventas, vendedoras)
  const comisionesTotalesAnterior = calcularComisionesTotales(ventasAnterior, vendedoras)
  const cambioComisiones = calcularCambioPorcentual(comisionesTotales, comisionesTotalesAnterior)

  const gananciaNeta = calcularGananciaNeta(ventas, gastos, vendedoras)
  const gananciaNetaAnterior = calcularGananciaNeta(ventasAnterior, gastosAnterior, vendedoras)
  const cambioGanancia = calcularCambioPorcentual(gananciaNeta, gananciaNetaAnterior)

  const ventasPorVendedora = calcularVentasPorVendedora(ventas, vendedoras)
  const ventasPorMedioPago = calcularVentasPorMedioPago(ventas)

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Dashboard Principal</h2>
            <p className="text-muted-foreground">Visión general de tu negocio</p>
          </div>
          <DateFilter selected={dateRange} onSelect={setDateRange} />
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Ventas Totales"
            value={formatCurrency(ventasTotales)}
            change={cambioVentas}
            trend={cambioVentas >= 0 ? "up" : "down"}
            icon={<DollarSign className="h-6 w-6" />}
          />
          <KpiCard
            title="Ganancia Neta"
            value={formatCurrency(gananciaNeta)}
            change={cambioGanancia}
            trend={cambioGanancia >= 0 ? "up" : "down"}
            icon={<TrendingUp className="h-6 w-6" />}
          />
          <KpiCard
            title="Gastos"
            value={formatCurrency(gastosTotales)}
            change={cambioGastos}
            trend={cambioGastos <= 0 ? "up" : "down"}
            icon={<Receipt className="h-6 w-6" />}
          />
          <KpiCard
            title="Comisiones"
            value={formatCurrency(comisionesTotales)}
            change={cambioComisiones}
            icon={<Percent className="h-6 w-6" />}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <SalesChart ventas={ventas} />
          <SalespersonChart ventasPorVendedora={ventasPorVendedora} />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <PaymentMethodChart ventasPorMedioPago={ventasPorMedioPago} />
          <TopPerformersTable ventasPorVendedora={ventasPorVendedora} />
        </div>
      </div>
    </LayoutWrapper>
  )
}
