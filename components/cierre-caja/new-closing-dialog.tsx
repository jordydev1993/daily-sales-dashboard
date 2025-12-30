"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { CierreCaja } from "@/lib/types"
import { Plus } from "lucide-react"
import { formatCurrency } from "@/lib/calculations"

interface NewClosingDialogProps {
  saldoEsperado: number
  onAdd: (cierre: Omit<CierreCaja, "id">) => void
}

export function NewClosingDialog({ saldoEsperado, onAdd }: NewClosingDialogProps) {
  const [open, setOpen] = useState(false)
  const [saldoInicial, setSaldoInicial] = useState("")
  const [efectivoContado, setEfectivoContado] = useState("")
  const [observaciones, setObservaciones] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!saldoInicial || !efectivoContado) {
      return
    }

    const newCierre: Omit<CierreCaja, "id"> = {
      fecha: new Date(),
      saldoInicial: Number.parseFloat(saldoInicial),
      efectivoContado: Number.parseFloat(efectivoContado),
      observaciones: observaciones.trim() || undefined,
    }

    onAdd(newCierre)

    // Reset form
    setSaldoInicial("")
    setEfectivoContado("")
    setObservaciones("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Cierre
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Realizar Cierre de Caja</DialogTitle>
            <DialogDescription>Registra el arqueo diario de efectivo.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm font-medium text-muted-foreground">Saldo esperado según registros</p>
              <p className="text-2xl font-bold">{formatCurrency(saldoEsperado)}</p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="saldoInicial">Saldo Inicial (ARS) *</Label>
              <Input
                id="saldoInicial"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={saldoInicial}
                onChange={(e) => setSaldoInicial(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">Efectivo con el que empezó el día</p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="efectivoContado">Efectivo Contado (ARS) *</Label>
              <Input
                id="efectivoContado"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={efectivoContado}
                onChange={(e) => setEfectivoContado(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">Dinero real en caja al cierre</p>
            </div>

            {saldoInicial && efectivoContado && (
              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium text-muted-foreground">Diferencia</p>
                <p
                  className={`text-xl font-bold ${
                    Number.parseFloat(efectivoContado) - saldoEsperado >= 0 ? "text-accent" : "text-destructive"
                  }`}
                >
                  {formatCurrency(Number.parseFloat(efectivoContado) - saldoEsperado)}
                </p>
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                placeholder="Notas sobre el cierre, diferencias, etc."
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar Cierre</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
