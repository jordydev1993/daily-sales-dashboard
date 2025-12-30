import type React from "react"
import { Card } from "@/components/ui/card"
import { ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: string
  change?: number
  icon: React.ReactNode
  trend?: "up" | "down"
}

export function KpiCard({ title, value, change, icon, trend }: KpiCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
          {change !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              {trend === "up" ? (
                <ArrowUp className="h-4 w-4 text-accent" />
              ) : trend === "down" ? (
                <ArrowDown className="h-4 w-4 text-destructive" />
              ) : null}
              <span
                className={cn(
                  "text-sm font-medium",
                  trend === "up" ? "text-accent" : trend === "down" ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {change > 0 ? "+" : ""}
                {change.toFixed(1)}%
              </span>
              <span className="text-xs text-muted-foreground">vs período anterior</span>
            </div>
          )}
        </div>
        <div className="rounded-full bg-primary/10 p-3 text-primary">{icon}</div>
      </div>
    </Card>
  )
}
