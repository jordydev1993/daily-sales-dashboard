"use client"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { AddExpenseDialog } from "@/components/gastos/add-expense-dialog"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { gastos as initialGastos } from "@/lib/mock-data"
import { calcularGastosTotales, formatCurrency } from "@/lib/calculations"
import type { Gasto, CategoriaGasto } from "@/lib/types"
import { Search, Trash2, TrendingDown } from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

const CATEGORIA_LABELS: Record<CategoriaGasto, string> = {
  ALQUILER: "Alquiler",
  SERVICIOS: "Servicios",
  PROVEEDORES: "Proveedores",
  SUELDOS: "Sueldos",
  MARKETING: "Marketing",
  OTROS: "Otros",
}

const CATEGORIA_COLORS: Record<CategoriaGasto, string> = {
  ALQUILER: "hsl(var(--chart-1))",
  SERVICIOS: "hsl(var(--chart-2))",
  PROVEEDORES: "hsl(var(--chart-3))",
  SUELDOS: "hsl(var(--chart-4))",
  MARKETING: "hsl(var(--chart-5))",
  OTROS: "hsl(var(--muted-foreground))",
}

export default function GastosPage() {
  const [gastos, setGastos] = useState<Gasto[]>(initialGastos)
  const [searchTerm, setSearchTerm] = useState("")

  const handleAddGasto = (newGasto: Omit<Gasto, "id">) => {
    const gasto: Gasto = {
      ...newGasto,
      id: `g${Date.now()}`,
    }
    setGastos([gasto, ...gastos])
  }

  const handleDeleteGasto = (id: string) => {
    setGastos(gastos.filter((g) => g.id !== id))
  }

  const filteredGastos = gastos.filter((gasto) => {
    const search = searchTerm.toLowerCase()
    return (
      gasto.descripcion.toLowerCase().includes(search) ||
      CATEGORIA_LABELS[gasto.categoria].toLowerCase().includes(search)
    )
  })

  const sortedGastos = [...filteredGastos].sort((a, b) => b.fecha.getTime() - a.fecha.getTime())

  const gastosTotales = calcularGastosTotales(gastos)

  // Calculate expenses by category
  const gastosPorCategoria = Object.keys(CATEGORIA_LABELS)
    .map((cat) => {
      const categoria = cat as CategoriaGasto
      const gastosCategoria = gastos.filter((g) => g.categoria === categoria)
      const total = calcularGastosTotales(gastosCategoria)
      return {
        name: CATEGORIA_LABELS[categoria],
        value: total,
        categoria,
      }
    })
    .filter((c) => c.value > 0)

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Gestión de Gastos</h2>
            <p className="text-muted-foreground">Registra y controla todos los gastos del negocio</p>
          </div>
          <AddExpenseDialog onAdd={handleAddGasto} />
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <TrendingDown className="h-8 w-8 text-destructive" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total de Gastos</p>
              <p className="text-3xl font-bold">{formatCurrency(gastosTotales)}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-sm font-medium text-muted-foreground">Cantidad</p>
              <p className="text-2xl font-semibold">{gastos.length}</p>
            </div>
          </div>
        </Card>

        {gastosPorCategoria.length > 0 && (
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">Gastos por Categoría</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gastosPorCategoria}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gastosPorCategoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORIA_COLORS[entry.categoria]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        )}

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold">Todos los Gastos</h3>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar por descripción o categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Medio de Pago</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedGastos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                        No se encontraron gastos
                      </TableCell>
                    </TableRow>
                  ) : (
                    sortedGastos.map((gasto) => (
                      <TableRow key={gasto.id}>
                        <TableCell className="font-medium">
                          {gasto.fecha.toLocaleDateString("es-AR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{CATEGORIA_LABELS[gasto.categoria]}</Badge>
                          {gasto.recurrente && (
                            <Badge variant="secondary" className="ml-2">
                              Recurrente
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="max-w-[250px] truncate">{gasto.descripcion}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{gasto.medioPago}</TableCell>
                        <TableCell className="text-right font-semibold text-destructive">
                          {formatCurrency(gasto.monto)}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteGasto(gasto.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </Card>
      </div>
    </LayoutWrapper>
  )
}
