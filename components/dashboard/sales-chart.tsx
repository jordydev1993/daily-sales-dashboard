"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { Venta } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"

interface SalesChartProps {
  ventas: Venta[]
}

export function SalesChart({ ventas }: SalesChartProps) {
  // Group sales by date
  const salesByDate = ventas.reduce(
    (acc, venta) => {
      const date = venta.fechaHora.toLocaleDateString("es-AR", { month: "short", day: "numeric" })
      if (!acc[date]) {
        acc[date] = 0
      }
      acc[date] += venta.total
      return acc
    },
    {} as Record<string, number>,
  )

  const chartData = Object.entries(salesByDate)
    .map(([date, total]) => ({
      fecha: date,
      ventas: total,
    }))
    .slice(-15) // Last 15 days

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Ventas por Día</h3>
        <p className="text-sm text-muted-foreground">Últimos 15 días</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis dataKey="fecha" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
          <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
            }}
            formatter={(value: number) => formatCurrency(value)}
          />
          <Line type="monotone" dataKey="ventas" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
