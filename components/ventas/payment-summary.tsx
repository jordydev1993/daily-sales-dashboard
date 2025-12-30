import { Card } from "@/components/ui/card"
import type { VentasPorMedioPago } from "@/lib/types"
import { formatCurrency } from "@/lib/calculations"
import { CreditCard, Banknote, ArrowRightLeft, FileText } from "lucide-react"

interface PaymentSummaryProps {
  ventasPorMedioPago: VentasPorMedioPago[]
}

const ICONS = {
  EFECTIVO: Banknote,
  TARJETA: CreditCard,
  TRANSFERENCIA: ArrowRightLeft,
  CTA_CTE: FileText,
}

const LABELS = {
  EFECTIVO: "Efectivo",
  TARJETA: "Tarjeta",
  TRANSFERENCIA: "Transferencia",
  CTA_CTE: "Cuenta Corriente",
}

export function PaymentSummary({ ventasPorMedioPago }: PaymentSummaryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {ventasPorMedioPago.map((pago) => {
        const Icon = ICONS[pago.medioPago]
        return (
          <Card key={pago.medioPago} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{LABELS[pago.medioPago]}</p>
                <p className="mt-1 text-2xl font-bold">{formatCurrency(pago.total)}</p>
                <p className="mt-1 text-xs text-muted-foreground">{pago.porcentaje.toFixed(1)}% del total</p>
              </div>
              <Icon className="h-8 w-8 text-muted-foreground" />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
