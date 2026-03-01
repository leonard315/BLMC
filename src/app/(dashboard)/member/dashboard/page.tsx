"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  ArrowUpRight, 
  Wallet, 
  ShoppingCart, 
  Megaphone,
  ChevronRight,
  HandCoins
} from "lucide-react"
import Link from "next/link"

export default function MemberDashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2">
            <h1 className="font-headline text-3xl md:text-4xl font-black">Welcome back, Kate!</h1>
            <p className="text-primary-foreground/80 font-medium">Your cooperative standing is excellent this month.</p>
          </div>
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 rounded-full font-bold shadow-xl">
              <Link href="/member/credit">Request Credit</Link>
            </Button>
          </div>
        </div>
        <div className="absolute top-0 right-0 size-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 size-48 bg-accent/20 rounded-full -ml-10 -mb-10 blur-3xl pointer-events-none" />
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="size-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600">
                <Wallet className="size-6" />
              </div>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                <TrendingUp className="size-3 mr-1" /> +12%
              </Badge>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Savings</p>
              <p className="text-3xl font-black text-foreground tracking-tight">₱ 12,450.00</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="size-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-600">
                <HandCoins className="size-6" />
              </div>
              <Badge variant="outline" className="border-orange-200 text-orange-700">Due in 5 days</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Outstanding Debt</p>
              <p className="text-3xl font-black text-foreground tracking-tight">₱ 2,120.50</p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="size-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-600">
                <ShoppingCart className="size-6" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Active Credit Lines</p>
              <p className="text-3xl font-black text-foreground tracking-tight">3 Items</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Announcements */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-2xl font-black">Latest Announcements</h2>
            <Button variant="link" className="text-primary font-bold">View All <ChevronRight className="size-4 ml-1" /></Button>
          </div>
          <div className="grid gap-4">
            {[
              { 
                title: "General Assembly Meeting 2024", 
                date: "Oct 28, 2024", 
                category: "Event", 
                content: "All members are invited to our annual general assembly at the Municipal Hall.",
                priority: "high"
              },
              { 
                title: "New Livestock Product Available", 
                date: "Oct 25, 2024", 
                category: "Update", 
                content: "High-grade feed supplements are now available for credit request in the inventory.",
                priority: "medium"
              }
            ].map((ann, i) => (
              <Card key={i} className="rounded-3xl border-none shadow-sm hover:bg-white/50 transition-colors">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="space-y-1">
                    <Badge className={cn(
                      "mb-2",
                      ann.priority === "high" ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                    )}>
                      {ann.category}
                    </Badge>
                    <CardTitle className="text-lg font-bold">{ann.title}</CardTitle>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium uppercase">{ann.date}</span>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ann.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-black">Quick Services</h2>
          <div className="grid gap-4">
            {[
              { label: "Check Personal Ledger", icon: ArrowUpRight, href: "/member/ledger", color: "bg-primary" },
              { label: "Submit Registration Form", icon: HandCoins, href: "/member/feedback", color: "bg-accent" },
              { label: "View Available Products", icon: ShoppingCart, href: "/member/credit", color: "bg-emerald-500" },
              { label: "Upcoming Community Events", icon: Megaphone, href: "/member/announcements", color: "bg-orange-500" }
            ].map((action, i) => (
              <Link key={i} href={action.href}>
                <div className="flex items-center gap-4 p-4 rounded-3xl bg-white border border-transparent hover:border-primary/20 hover:shadow-xl transition-all group">
                  <div className={cn("size-12 rounded-2xl flex items-center justify-center text-white shadow-lg", action.color)}>
                    <action.icon className="size-6" />
                  </div>
                  <span className="font-bold flex-1 group-hover:text-primary transition-colors">{action.label}</span>
                  <ChevronRight className="size-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}