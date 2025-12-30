"use client"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { vendedoras as initialVendedoras, ventas } from "@/lib/mock-data"
import { calcularVentasPorVendedora, formatCurrency, obtenerRangoFechas, filterByDateRange } from "@/lib/calculations"
import type { Vendedora } from "@/lib/types"
import { Users, TrendingUp, Target, Pencil } from "lucide-react"

export default function VendedorasPage() {
  const [vendedoras, setVendedoras] = useState<Vendedora[]>(initialVendedoras)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editComision, setEditComision] = useState("")

  const { inicio, fin } = obtenerRangoFechas("mes")
  const ventasMes = filterByDateRange(ventas, inicio, fin)
  const ventasPorVendedora = calcularVentasPorVendedora(ventasMes, vendedoras)

  const handleSaveComision = (id: string) => {
    const newComision = Number.parseFloat(editComision)
    if (!Number.isNaN(newComision) && newComision >= 0 && newComision <= 100) {
      setVendedoras(vendedoras.map((v) => (v.id === id ? { ...v, porcentajeComision: newComision / 100 } : v)))
    }
    setEditingId(null)
    setEditComision("")
  }

  const totalVendedoras = vendedoras.filter((v) => v.activa).length
  const totalComisiones = ventasPorVendedora.reduce((sum, v) => sum + v.comision, 0)

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Vendedoras</h2>
          <p className="text-muted-foreground">Gestiona el equipo de ventas y comisiones</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-chart-1" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Vendedoras Activas</p>
                <p className="text-2xl font-bold">{totalVendedoras}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-chart-2" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Comisiones del Mes</p>
                <p className="text-2xl font-bold">{formatCurrency(totalComisiones)}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-chart-3" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">Objetivos Activos</p>
                <p className="text-2xl font-bold">{vendedoras.filter((v) => v.objetivoMensual).length}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ventasPorVendedora.map((venta) => {
            const vendedora = vendedoras.find((v) => v.id === venta.vendedoraId)!
            const progreso = vendedora.objetivoMensual ? (venta.total / vendedora.objetivoMensual) * 100 : 0

            return (
              <Card key={venta.vendedoraId} className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{venta.vendedoraNombre}</h3>
                      <Badge variant="secondary" className="mt-1">
                        {(vendedora.porcentajeComision * 100).toFixed(0)}% comisión
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Ventas del mes</span>
                      <span className="font-semibold">{formatCurrency(venta.total)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Comisión</span>
                      <span className="font-semibold text-primary">{formatCurrency(venta.comision)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Cantidad ventas</span>
                      <span className="font-semibold">{venta.cantidad}</span>
                    </div>
                  </div>

                  {vendedora.objetivoMensual && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Objetivo mensual</span>
                        <span className="font-medium">{formatCurrency(vendedora.objetivoMensual)}</span>
                      </div>
                      <Progress value={Math.min(progreso, 100)} className="h-2" />
                      <p className="text-xs text-muted-foreground">{progreso.toFixed(1)}% completado</p>
                    </div>
                  )}
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Configuración de Comisiones</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendedora</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">% Comisión</TableHead>
                <TableHead className="text-right">Objetivo Mensual</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vendedoras.map((vendedora) => (
                <TableRow key={vendedora.id}>
                  <TableCell className="font-medium">{vendedora.nombre}</TableCell>
                  <TableCell>
                    <Badge variant={vendedora.activa ? "default" : "secondary"}>
                      {vendedora.activa ? "Activa" : "Inactiva"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {editingId === vendedora.id ? (
                      <div className="flex items-center justify-end gap-2">
                        <Input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          value={editComision}
                          onChange={(e) => setEditComision(e.target.value)}
                          className="w-20 text-right"
                          autoFocus
                        />
                        <span>%</span>
                      </div>
                    ) : (
                      <span className="font-semibold">{(vendedora.porcentajeComision * 100).toFixed(1)}%</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    {vendedora.objetivoMensual ? formatCurrency(vendedora.objetivoMensual) : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    {editingId === vendedora.id ? (
                      <div className="flex gap-1">
                        <Button size="sm" onClick={() => handleSaveComision(vendedora.id)}>
                          Guardar
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(null)
                            setEditComision("")
                          }}
                        >
                          Cancelar
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          setEditingId(vendedora.id)
                          setEditComision((vendedora.porcentajeComision * 100).toString())
                        }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </LayoutWrapper>
  )
}
