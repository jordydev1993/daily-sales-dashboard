"use client"

import { useState } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { SalesTable } from "@/components/ventas/sales-table"
import { AddSaleDialog } from "@/components/ventas/add-sale-dialog"
import { PaymentSummary } from "@/components/ventas/payment-summary"
import { Card } from "@/components/ui/card"
import { ventas as initialVentas, vendedoras } from "@/lib/mock-data"
import { calcularVentasTotales, calcularVentasPorMedioPago, formatCurrency } from "@/lib/calculations"
import type { Venta } from "@/lib/types"
import { ShoppingCart } from "lucide-react"

export default function VentasPage() {
  const [ventas, setVentas] = useState<Venta[]>(initialVentas)

  const handleAddVenta = (newVenta: Omit<Venta, "id">) => {
    const venta: Venta = {
      ...newVenta,
      id: `v${Date.now()}`,
    }
    setVentas([venta, ...ventas])
  }

  const handleDeleteVenta = (id: string) => {
    setVentas(ventas.filter((v) => v.id !== id))
  }

  const ventasTotales = calcularVentasTotales(ventas)
  const ventasPorMedioPago = calcularVentasPorMedioPago(ventas)

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Gestión de Ventas</h2>
            <p className="text-muted-foreground">Registra y administra todas las ventas</p>
          </div>
          <AddSaleDialog vendedoras={vendedoras} onAdd={handleAddVenta} />
        </div>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <ShoppingCart className="h-8 w-8 text-primary" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total de Ventas</p>
              <p className="text-3xl font-bold">{formatCurrency(ventasTotales)}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-sm font-medium text-muted-foreground">Cantidad</p>
              <p className="text-2xl font-semibold">{ventas.length}</p>
            </div>
          </div>
        </Card>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Resumen por Medio de Pago</h3>
          <PaymentSummary ventasPorMedioPago={ventasPorMedioPago} />
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Todas las Ventas</h3>
          <SalesTable ventas={ventas} vendedoras={vendedoras} onDelete={handleDeleteVenta} />
        </div>
      </div>
    </LayoutWrapper>
  )
}
