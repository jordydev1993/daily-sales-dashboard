"use client"

import { Card } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import type { VentasPorMedioPago } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"

interface PaymentMethodChartProps {
  ventasPorMedioPago: VentasPorMedioPago[]
}

const COLORS = {
  EFECTIVO: "hsl(var(--chart-2))",
  TARJETA: "hsl(var(--chart-1))",
  TRANSFERENCIA: "hsl(var(--chart-3))",
  CTA_CTE: "hsl(var(--chart-4))",
}

const LABELS = {
  EFECTIVO: "Efectivo",
  TARJETA: "Tarjeta",
  TRANSFERENCIA: "Transferencia",
  CTA_CTE: "Cuenta Corriente",
}

export function PaymentMethodChart({ ventasPorMedioPago }: PaymentMethodChartProps) {
  const chartData = ventasPorMedioPago.map((v) => ({
    name: LABELS[v.medioPago],
    value: v.total,
    porcentaje: v.porcentaje,
  }))

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Ventas por Medio de Pago</h3>
        <p className="text-sm text-muted-foreground">Distribución de métodos</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ porcentaje }) => `${porcentaje.toFixed(1)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[ventasPorMedioPago[index].medioPago]} />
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
  )
}
