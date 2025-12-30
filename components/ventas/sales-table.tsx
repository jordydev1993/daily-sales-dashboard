"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Venta, Vendedora, MedioPago } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"
import { Search, Trash2 } from "lucide-react"

interface SalesTableProps {
  ventas: Venta[]
  vendedoras: Vendedora[]
  onDelete?: (id: string) => void
}

const MEDIO_PAGO_COLORS: Record<MedioPago, string> = {
  EFECTIVO: "bg-chart-2 text-white",
  TARJETA: "bg-chart-1 text-white",
  TRANSFERENCIA: "bg-chart-3 text-white",
  CTA_CTE: "bg-chart-4 text-white",
}

const MEDIO_PAGO_LABELS: Record<MedioPago, string> = {
  EFECTIVO: "Efectivo",
  TARJETA: "Tarjeta",
  TRANSFERENCIA: "Transferencia",
  CTA_CTE: "Cta. Cte.",
}

export function SalesTable({ ventas, vendedoras, onDelete }: SalesTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const getVendedoraNombre = (id: string) => {
    return vendedoras.find((v) => v.id === id)?.nombre || "Desconocida"
  }

  const filteredVentas = ventas.filter((venta) => {
    const vendedoraNombre = getVendedoraNombre(venta.vendedoraId).toLowerCase()
    const search = searchTerm.toLowerCase()
    return (
      vendedoraNombre.includes(search) ||
      venta.total.toString().includes(search) ||
      venta.nota?.toLowerCase().includes(search)
    )
  })

  const sortedVentas = [...filteredVentas].sort((a, b) => b.fechaHora.getTime() - a.fechaHora.getTime())

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por vendedora, monto o nota..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha y Hora</TableHead>
              <TableHead>Vendedora</TableHead>
              <TableHead>Medio de Pago</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead>Nota</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedVentas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                  No se encontraron ventas
                </TableCell>
              </TableRow>
            ) : (
              sortedVentas.map((venta) => (
                <TableRow key={venta.id}>
                  <TableCell className="font-medium">
                    {venta.fechaHora.toLocaleDateString("es-AR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                    <span className="ml-2 text-sm text-muted-foreground">
                      {venta.fechaHora.toLocaleTimeString("es-AR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </TableCell>
                  <TableCell>{getVendedoraNombre(venta.vendedoraId)}</TableCell>
                  <TableCell>
                    <Badge className={MEDIO_PAGO_COLORS[venta.medioPago]}>{MEDIO_PAGO_LABELS[venta.medioPago]}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{formatCurrency(venta.total)}</TableCell>
                  <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                    {venta.nota || "-"}
                  </TableCell>
                  <TableCell>
                    {onDelete && (
                      <Button variant="ghost" size="icon" onClick={() => onDelete(venta.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <p>
          Mostrando {sortedVentas.length} de {ventas.length} ventas
        </p>
        <p className="font-semibold">
          Total:{" "}
          <span className="text-foreground">{formatCurrency(sortedVentas.reduce((sum, v) => sum + v.total, 0))}</span>
        </p>
      </div>
    </div>
  )
}
