"use client"

import { LayoutWrapper } from "@/components/layout-wrapper"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Settings, DollarSign, Info } from "lucide-react"

export default function ConfiguracionPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Configuración</h2>
          <p className="text-muted-foreground">Ajustes del sistema y preferencias</p>
        </div>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <Settings className="h-6 w-6 text-primary" />
            <h3 className="text-lg font-semibold">Configuración General</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">Moneda del Sistema</p>
                <p className="text-sm text-muted-foreground">Moneda utilizada para todas las transacciones</p>
              </div>
              <Badge className="text-base">ARS - Peso Argentino</Badge>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">Formato de Fecha</p>
                <p className="text-sm text-muted-foreground">Formato regional para mostrar fechas</p>
              </div>
              <Badge variant="secondary">DD/MM/YYYY</Badge>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">Zona Horaria</p>
                <p className="text-sm text-muted-foreground">Zona horaria del sistema</p>
              </div>
              <Badge variant="secondary">America/Argentina/Buenos_Aires</Badge>
            </div>
          </div>
        </Card>

        <Card className="border-blue-500 bg-blue-500/10 p-6">
          <div className="flex gap-3">
            <Info className="h-5 w-5 text-blue-600" />
            <div>
              <p className="font-semibold text-blue-600">Sistema listo para base de datos</p>
              <p className="mt-1 text-sm text-blue-700">
                Este dashboard utiliza datos mock para demostración. Para conectar con una base de datos real (Supabase,
                Neon, etc.), reemplaza las funciones en{" "}
                <code className="rounded bg-blue-900/20 px-1">lib/mock-data.ts</code> con llamadas a tu API o cliente de
                base de datos.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <DollarSign className="h-6 w-6 text-accent" />
            <h3 className="text-lg font-semibold">Información del Sistema</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Versión</span>
              <span className="font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Stack</span>
              <span className="font-medium">Next.js 16 + TypeScript + Tailwind</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gráficos</span>
              <span className="font-medium">Recharts</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Componentes UI</span>
              <span className="font-medium">shadcn/ui</span>
            </div>
          </div>
        </Card>
      </div>
    </LayoutWrapper>
  )
}
