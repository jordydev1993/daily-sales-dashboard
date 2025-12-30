import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { VentasPorVendedora } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"

interface TopPerformersTableProps {
  ventasPorVendedora: VentasPorVendedora[]
}

export function TopPerformersTable({ ventasPorVendedora }: TopPerformersTableProps) {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">Ranking de Vendedoras</h3>
        <p className="text-sm text-muted-foreground">Desempeño del período</p>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Posición</TableHead>
            <TableHead>Vendedora</TableHead>
            <TableHead className="text-right">Ventas</TableHead>
            <TableHead className="text-right">Cantidad</TableHead>
            <TableHead className="text-right">Comisión</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ventasPorVendedora.map((vendedora, index) => (
            <TableRow key={vendedora.vendedoraId}>
              <TableCell>
                {index === 0 && <Badge className="bg-chart-2 text-chart-2-foreground">1°</Badge>}
                {index === 1 && <Badge variant="secondary">2°</Badge>}
                {index === 2 && <Badge variant="outline">3°</Badge>}
                {index > 2 && <span className="text-sm text-muted-foreground">{index + 1}°</span>}
              </TableCell>
              <TableCell className="font-medium">{vendedora.vendedoraNombre}</TableCell>
              <TableCell className="text-right font-semibold">{formatCurrency(vendedora.total)}</TableCell>
              <TableCell className="text-right">{vendedora.cantidad}</TableCell>
              <TableCell className="text-right text-primary">{formatCurrency(vendedora.comision)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
