"use client"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { NewClosingDialog } from "@/components/cierre-caja/new-closing-dialog"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cierresCaja as initialCierres, ventas, gastos } from "@/lib/mock-data"
import { formatCurrency, calcularSaldoEsperado, obtenerRangoFechas, filterByDateRange } from "@/lib/calculations"
import type { CierreCaja } from "@/lib/types"
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

export default function CierreCajaPage() {
  const [cierres, setCierres] = useState<CierreCaja[]>(initialCierres)

  const handleAddCierre = (newCierre: Omit<CierreCaja, "id">) => {
    const cierre: CierreCaja = {
      ...newCierre,
      id: `c${Date.now()}`,
    }
    setCierres([cierre, ...cierres])
  }

  // Calculate today's expected balance
  const { inicio: hoyInicio, fin: hoyFin } = obtenerRangoFechas("hoy")
  const ventasHoy = filterByDateRange(ventas, hoyInicio, hoyFin).filter((v) => v.medioPago === "EFECTIVO")
  const gastosHoy = filterByDateRange(gastos, hoyInicio, hoyFin).filter((g) => g.medioPago === "EFECTIVO")

  const ingresosHoy = ventasHoy.reduce((sum, v) => sum + v.total, 0)
  const egresosHoy = gastosHoy.reduce((sum, g) => sum + g.monto, 0)

  // Get last closing as initial balance
  const ultimoCierre = [...cierres].sort((a, b) => b.fecha.getTime() - a.fecha.getTime())[0]
  const saldoInicialHoy = ultimoCierre?.efectivoContado || 0
  const saldoEsperadoHoy = saldoInicialHoy + ingresosHoy - egresosHoy

  // Check if today has closing
  const tieneCierreHoy = cierres.some((c) => c.fecha.toDateString() === new Date().toDateString())

  const sortedCierres = [...cierres].sort((a, b) => b.fecha.getTime() - a.fecha.getTime())

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Cierre de Caja</h2>
            <p className="text-muted-foreground">Control de efectivo y arqueo diario</p>
          </div>
          <NewClosingDialog saldoEsperado={saldoEsperadoHoy} onAdd={handleAddCierre} />
        </div>

        {!tieneCierreHoy && (
          <Card className="border-yellow-500 bg-yellow-500/10 p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-600">Pendiente cierre de hoy</p>
                <p className="text-sm text-yellow-700">No se ha realizado el cierre de caja del día de hoy</p>
              </div>
            </div>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-chart-1" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Saldo Inicial</p>
                <p className="text-2xl font-bold">{formatCurrency(saldoInicialHoy)}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-chart-2" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Ingresos Hoy (Efectivo)</p>
                <p className="text-2xl font-bold">{formatCurrency(ingresosHoy)}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <TrendingDown className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Egresos Hoy (Efectivo)</p>
                <p className="text-2xl font-bold text-destructive">{formatCurrency(egresosHoy)}</p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Cálculo del Día</h3>
          <div className="space-y-3 rounded-lg bg-muted p-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Saldo inicial</span>
              <span className="font-medium">{formatCurrency(saldoInicialHoy)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">+ Ingresos en efectivo</span>
              <span className="font-medium text-accent">{formatCurrency(ingresosHoy)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">- Egresos en efectivo</span>
              <span className="font-medium text-destructive">{formatCurrency(egresosHoy)}</span>
            </div>
            <div className="border-t pt-3">
              <div className="flex justify-between">
                <span className="font-semibold">Saldo Esperado</span>
                <span className="text-2xl font-bold">{formatCurrency(saldoEsperadoHoy)}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Historial de Cierres</h3>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Saldo Inicial</TableHead>
                  <TableHead className="text-right">Saldo Esperado</TableHead>
                  <TableHead className="text-right">Efectivo Contado</TableHead>
                  <TableHead className="text-right">Diferencia</TableHead>
                  <TableHead>Observaciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedCierres.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No hay cierres registrados
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedCierres.map((cierre) => {
                    const saldoEsperado = calcularSaldoEsperado(cierre, ventas, gastos)
                    const diferencia = cierre.efectivoContado - saldoEsperado

                    return (
                      <TableRow key={cierre.id}>
                        <TableCell className="font-medium">
                          {cierre.fecha.toLocaleDateString("es-AR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })}
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(cierre.saldoInicial)}</TableCell>
                        <TableCell className="text-right font-medium">{formatCurrency(saldoEsperado)}</TableCell>
                        <TableCell className="text-right font-semibold">
                          {formatCurrency(cierre.efectivoContado)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant={diferencia >= 0 ? "default" : "destructive"} className="font-mono">
                            {diferencia > 0 ? "+" : ""}
                            {formatCurrency(diferencia)}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                          {cierre.observaciones || "-"}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </LayoutWrapper>
  )
}
