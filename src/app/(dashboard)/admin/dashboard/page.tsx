
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  Wallet, 
  Package, 
  Bell,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts"

const chartData = [
  { name: "Jan", savings: 4000, credit: 2400 },
  { name: "Feb", savings: 3000, credit: 1398 },
  { name: "Mar", savings: 2000, credit: 9800 },
  { name: "Apr", savings: 2780, credit: 3908 },
  { name: "May", savings: 1890, credit: 4800 },
  { name: "Jun", savings: 2390, credit: 3800 },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black">Admin Command Center</h1>
          <p className="text-muted-foreground font-medium">Real-time overview of BLMC cooperative performance.</p>
        </div>
        <div className="flex gap-2">
          <Button className="rounded-full shadow-lg font-bold">Download Reports</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Members", value: "542", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
          { label: "Active Savings", value: "₱ 1.2M", icon: Wallet, color: "text-emerald-600", bg: "bg-emerald-100" },
          { label: "Pending Requests", value: "12", icon: Clock, color: "text-orange-600", bg: "bg-orange-100" },
          { label: "In-Stock Items", value: "1,240", icon: Package, color: "text-cyan-600", bg: "bg-cyan-100" }
        ].map((stat, i) => (
          <Card key={i} className="rounded-3xl border-none shadow-sm">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("size-12 rounded-2xl flex items-center justify-center", stat.bg)}>
                <stat.icon className={cn("size-6", stat.color)} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black tracking-tight">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 rounded-3xl border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline font-bold">Growth Analytics</CardTitle>
              <CardDescription>Monthly comparison of savings vs credit usage.</CardDescription>
            </div>
            <Badge variant="outline" className="rounded-full border-primary/20 text-primary uppercase font-bold text-[10px]">Year 2024</Badge>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Bar dataKey="savings" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Savings" />
                  <Bar dataKey="credit" fill="#2dd4bf" radius={[4, 4, 0, 0]} name="Credit" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="font-headline text-2xl font-black">Urgent Actions</h2>
          <div className="grid gap-4">
            {[
              { label: "New Member Applications", count: 4, icon: Users, priority: "high" },
              { label: "High-Value Credit Requests", count: 2, icon: AlertCircle, priority: "medium" },
              { label: "Inventory Low Stock", count: 6, icon: Package, priority: "medium" }
            ].map((action, i) => (
              <Card key={i} className="rounded-3xl border-none shadow-sm bg-white hover:bg-muted/10 cursor-pointer transition-colors group">
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "size-10 rounded-xl flex items-center justify-center text-white",
                      action.priority === "high" ? "bg-destructive shadow-destructive/20" : "bg-primary shadow-primary/20"
                    )}>
                      <action.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm leading-tight">{action.label}</p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{action.count} Items pending</p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardContent>
              </Card>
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
