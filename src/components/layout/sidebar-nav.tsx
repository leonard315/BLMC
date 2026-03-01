"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  Megaphone, 
  Package, 
  Wallet, 
  CreditCard, 
  History, 
  Settings, 
  FileText, 
  Bell,
  MessageSquareQuote
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const memberRoutes = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/member/dashboard" },
  { name: "Announcements", icon: Megaphone, href: "/member/announcements" },
  { name: "My Ledger", icon: FileText, href: "/member/ledger" },
  { name: "Borrow Products", icon: CreditCard, href: "/member/credit" },
  { name: "Feedback", icon: MessageSquareQuote, href: "/member/feedback" },
]

const adminRoutes = [
  { name: "Admin Home", icon: LayoutDashboard, href: "/admin/dashboard" },
  { name: "Member Management", icon: Users, href: "/admin/members" },
  { name: "Inventory", icon: Package, href: "/admin/inventory" },
  { name: "Transactions", icon: Wallet, href: "/admin/transactions" },
  { name: "Reports", icon: History, href: "/admin/reports" },
  { name: "Settings", icon: Settings, href: "/admin/settings" },
]

export function SidebarNav({ role = "member" }: { role?: "member" | "admin" }) {
  const pathname = usePathname()
  const routes = role === "admin" ? adminRoutes : memberRoutes

  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="p-4 border-b border-border">
        <div className="flex items-center gap-2 px-2">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
            B
          </div>
          <div className="flex flex-col">
            <span className="font-headline font-bold text-sm leading-tight text-primary">BLMC MemberConnect</span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Service Portal</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Main Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-2">
              {routes.map((route) => (
                <SidebarMenuItem key={route.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === route.href}
                    tooltip={route.name}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200",
                      pathname === route.href 
                        ? "bg-primary text-primary-foreground shadow-sm" 
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <Link href={route.href}>
                      <route.icon className="size-4" />
                      <span className="font-medium">{route.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-2">
          <div className="size-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold">
            KA
          </div>
          <div className="flex flex-col flex-1 overflow-hidden">
            <span className="text-sm font-semibold truncate">Kate Allyson</span>
            <span className="text-[10px] text-muted-foreground truncate uppercase">{role} Account</span>
          </div>
          <Link href="/auth/login" className="text-muted-foreground hover:text-destructive transition-colors">
            <History className="size-4" />
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}