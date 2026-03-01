"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileBarChart, Download, TrendingUp, Users, Wallet, CreditCard } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const growthData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 61000 },
  { month: "May", revenue: 55000 },
  { month: "Jun", revenue: 72000 },
]

export default function AdminReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black">Performance Reports</h1>
          <p className="text-muted-foreground font-medium">Detailed analytical breakdown of BLMC cooperative activities.</p>
        </div>
        <Button className="rounded-full shadow-lg font-bold">
          <Download className="size-4 mr-2" /> Generate Full Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Quarterly Growth", value: "+18.4%", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-100" },
          { label: "New Members", value: "24", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
          { label: "Total Savings", value: "₱ 2.4M", icon: Wallet, color: "text-indigo-600", bg: "bg-indigo-100" },
          { label: "Outstanding Credit", value: "₱ 842K", icon: CreditCard, color: "text-orange-600", bg: "bg-orange-100" }
        ].map((stat, i) => (
          <Card key={i} className="rounded-3xl border-none shadow-sm bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("size-10 rounded-xl flex items-center justify-center", stat.bg)}>
                <stat.icon className={cn("size-5", stat.color)} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                <p className="text-xl font-black">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-[#FAFAFA] border-b p-8">
            <CardTitle className="font-headline font-bold">Revenue & Deposits</CardTitle>
            <CardDescription>Monthly visualization of cooperative cash flow.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="bg-[#FAFAFA] border-b p-8">
            <CardTitle className="font-headline font-bold">Category Distribution</CardTitle>
            <CardDescription>Top performing product categories by credit volume.</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-6">
              {[
                { name: "Livestock Feeds", value: 65, color: "bg-blue-500" },
                { name: "Agricultural Equipment", value: 42, color: "bg-emerald-500" },
                { name: "Veterinary Medicine", value: 28, color: "bg-indigo-500" },
                { name: "Member Services", value: 15, color: "bg-orange-500" }
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-bold">{item.name}</span>
                    <span className="font-black">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full transition-all duration-1000", item.color)} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}