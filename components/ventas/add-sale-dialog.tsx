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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Venta, Vendedora, MedioPago } from "@/lib/types"
import { Plus } from "lucide-react"

interface AddSaleDialogProps {
  vendedoras: Vendedora[]
  onAdd: (venta: Omit<Venta, "id">) => void
}

export function AddSaleDialog({ vendedoras, onAdd }: AddSaleDialogProps) {
  const [open, setOpen] = useState(false)
  const [vendedoraId, setVendedoraId] = useState("")
  const [medioPago, setMedioPago] = useState<MedioPago>("EFECTIVO")
  const [total, setTotal] = useState("")
  const [nota, setNota] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!vendedoraId || !total) {
      return
    }

    const newVenta: Omit<Venta, "id"> = {
      vendedoraId,
      medioPago,
      total: Number.parseFloat(total),
      nota: nota.trim() || undefined,
      fechaHora: new Date(),
    }

    onAdd(newVenta)

    // Reset form
    setVendedoraId("")
    setMedioPago("EFECTIVO")
    setTotal("")
    setNota("")
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nueva Venta
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Registrar Nueva Venta</DialogTitle>
            <DialogDescription>Ingresa los detalles de la venta realizada.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="vendedora">Vendedora *</Label>
              <Select value={vendedoraId} onValueChange={setVendedoraId} required>
                <SelectTrigger id="vendedora">
                  <SelectValue placeholder="Selecciona una vendedora" />
                </SelectTrigger>
                <SelectContent>
                  {vendedoras
                    .filter((v) => v.activa)
                    .map((vendedora) => (
                      <SelectItem key={vendedora.id} value={vendedora.id}>
                        {vendedora.nombre}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="medioPago">Medio de Pago *</Label>
              <Select value={medioPago} onValueChange={(value) => setMedioPago(value as MedioPago)} required>
                <SelectTrigger id="medioPago">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EFECTIVO">Efectivo</SelectItem>
                  <SelectItem value="TARJETA">Tarjeta</SelectItem>
                  <SelectItem value="TRANSFERENCIA">Transferencia</SelectItem>
                  <SelectItem value="CTA_CTE">Cuenta Corriente</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="total">Total (ARS) *</Label>
              <Input
                id="total"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="nota">Nota (opcional)</Label>
              <Textarea
                id="nota"
                placeholder="Cliente frecuente, promoción especial, etc."
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar Venta</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
