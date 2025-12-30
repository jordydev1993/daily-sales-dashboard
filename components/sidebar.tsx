"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, ShoppingCart, Users, Receipt, DollarSign, Settings } from "lucide-react"

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
    color: "text-primary",
  },
  {
    label: "Ventas",
    icon: ShoppingCart,
    href: "/ventas",
    color: "text-chart-2",
  },
  {
    label: "Vendedoras",
    icon: Users,
    href: "/vendedoras",
    color: "text-chart-3",
  },
  {
    label: "Gastos",
    icon: Receipt,
    href: "/gastos",
    color: "text-chart-4",
  },
  {
    label: "Cierre de Caja",
    icon: DollarSign,
    href: "/cierre-caja",
    color: "text-chart-5",
  },
  {
    label: "Configuración",
    icon: Settings,
    href: "/configuracion",
    color: "text-muted-foreground",
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <Link href="/" className="flex items-center gap-2">
          <DollarSign className="h-6 w-6 text-sidebar-primary" />
          <span className="text-lg font-semibold">Caja Diaria</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              pathname === route.href
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
            )}
          >
            <route.icon className="h-5 w-5" />
            {route.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-accent/30 p-3">
          <p className="text-xs font-medium text-sidebar-foreground/60">Moneda</p>
          <p className="text-sm font-semibold">ARS (Pesos Argentinos)</p>
        </div>
      </div>
    </div>
  )
}
