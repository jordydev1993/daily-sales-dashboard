"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type DateRange = "hoy" | "ayer" | "semana" | "mes"

interface DateFilterProps {
  selected: DateRange
  onSelect: (range: DateRange) => void
}

export function DateFilter({ selected, onSelect }: DateFilterProps) {
  const options: { value: DateRange; label: string }[] = [
    { value: "hoy", label: "Hoy" },
    { value: "ayer", label: "Ayer" },
    { value: "semana", label: "Esta Semana" },
    { value: "mes", label: "Este Mes" },
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option.value}
          variant={selected === option.value ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(option.value)}
          className={cn(selected === option.value && "bg-primary text-primary-foreground")}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
