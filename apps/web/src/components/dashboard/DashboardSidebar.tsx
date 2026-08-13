"use client"

import Link from "next/link"
import { Music, BarChart, DollarSign, Users, Settings } from "lucide-react"

const navItems = [
  { href: "/dashboard", label: "Overview", icon: BarChart },
  { href: "/dashboard/works", label: "Works", icon: Music },
  { href: "/dashboard/payments", label: "Payments", icon: DollarSign },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export default function DashboardSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-64 bg-white border-r flex flex-col">
      <div className="h-16 flex items-center px-6 border-b">
        <span className="font-bold text-xl text-primary">SoundProtocol</span>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-2">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary transition"
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t text-xs text-muted-foreground">
        &copy; 2024 SoundProtocol
      </div>
    </aside>
  )
}
