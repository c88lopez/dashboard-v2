"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as Icons from "lucide-react"
import { cn } from "@/lib/utils"

interface MenuItemProps {
  title: string
  url: string
  icon: string
}

export function MenuItem({ title, url, icon }: MenuItemProps) {
  const pathname = usePathname()
  const isActive = pathname === url

  // Get the icon component from lucide-react
  const Icon = Icons[icon as keyof typeof Icons] as Icons.LucideIcon

  return (
    <Link
      href={url}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      )}
    >
      {Icon && <Icon className="h-4 w-4" />}
      <span>{title}</span>
    </Link>
  )
}
