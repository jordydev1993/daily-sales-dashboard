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
import { Checkbox } from "@/components/ui/checkbox"
import type { Gasto, CategoriaGasto, MedioPago } from "@/lib/types"
import { Plus } from "lucide-react"

interface AddExpenseDialogProps {
  onAdd: (gasto: Omit<Gasto, "id">) => void
}

export function AddExpenseDialog({ onAdd }: AddExpenseDialogProps) {
  const [open, setOpen] = useState(false)
  const [categoria, setCategoria] = useState<CategoriaGasto>("OTROS")
  const [medioPago, setMedioPago] = useState<MedioPago>("EFECTIVO")
  const [monto, setMonto] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [recurrente, setRecurrente] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!monto || !descripcion) {
      return
    }

    const newGasto: Omit<Gasto, "id"> = {
      categoria,
      medioPago,
      monto: Number.parseFloat(monto),
      descripcion: descripcion.trim(),
      recurrente,
      fecha: new Date(),
    }

    onAdd(newGasto)

    // Reset form
    setCategoria("OTROS")
    setMedioPago("EFECTIVO")
    setMonto("")
    setDescripcion("")
    setRecurrente(false)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo Gasto
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Registrar Nuevo Gasto</DialogTitle>
            <DialogDescription>Ingresa los detalles del gasto realizado.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="categoria">Categoría *</Label>
              <Select value={categoria} onValueChange={(value) => setCategoria(value as CategoriaGasto)} required>
                <SelectTrigger id="categoria">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALQUILER">Alquiler</SelectItem>
                  <SelectItem value="SERVICIOS">Servicios</SelectItem>
                  <SelectItem value="PROVEEDORES">Proveedores</SelectItem>
                  <SelectItem value="SUELDOS">Sueldos</SelectItem>
                  <SelectItem value="MARKETING">Marketing</SelectItem>
                  <SelectItem value="OTROS">Otros</SelectItem>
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
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="monto">Monto (ARS) *</Label>
              <Input
                id="monto"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="descripcion">Descripción *</Label>
              <Textarea
                id="descripcion"
                placeholder="Luz, agua, mercadería, etc."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                required
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="recurrente" checked={recurrente} onCheckedChange={(checked) => setRecurrente(!!checked)} />
              <Label htmlFor="recurrente" className="text-sm font-normal">
                Gasto recurrente (se repite mensualmente)
              </Label>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Guardar Gasto</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
