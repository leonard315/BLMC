
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Package, Plus, Filter, ArrowUpRight, AlertCircle } from "lucide-react"

const inventory = [
  { id: "P101", name: "Organic Cattle Feed (50kg)", stock: 120, price: 1200, category: "Feeds", status: "In Stock" },
  { id: "P102", name: "Livestock Vitamin Pack", stock: 15, price: 450, category: "Meds", status: "Low Stock" },
  { id: "P103", name: "Poultry Feeds Premium", stock: 85, price: 850, category: "Feeds", status: "In Stock" },
  { id: "P104", name: "Industrial Grooming Kit", stock: 0, price: 2500, category: "Equip", status: "Out of Stock" }
]

export default function InventoryManagementPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black tracking-tight text-foreground">Inventory & Products</h1>
          <p className="text-muted-foreground font-medium">Manage available livestock products for member borrowing.</p>
        </div>
        <Button className="rounded-full shadow-lg font-bold"><Plus className="size-4 mr-2" /> Add New Item</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Items", value: "42", color: "text-primary" },
          { label: "Low Stock", value: "8", color: "text-orange-600" },
          { label: "Out of Stock", value: "3", color: "text-destructive" },
          { label: "Total Value", value: "₱ 245K", color: "text-emerald-600" }
        ].map((stat, i) => (
          <Card key={i} className="rounded-2xl border-none shadow-sm bg-white">
            <CardContent className="p-6">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
              <p className={cn("text-xl font-black", stat.color)}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
          <Input placeholder="Search inventory..." className="pl-9 rounded-full bg-white border-none shadow-sm h-11" />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
          {["All", "Feeds", "Meds", "Equipment"].map((cat) => (
            <Button key={cat} variant="ghost" className="rounded-full font-bold text-[10px] uppercase tracking-widest px-6 h-9 hover:bg-white transition-all border border-transparent hover:border-muted">
              {cat}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inventory.map((item) => (
          <Card key={item.id} className="rounded-3xl border-none shadow-sm overflow-hidden bg-white hover:shadow-xl transition-all group">
            <CardHeader className="p-6 pb-0">
              <div className="flex justify-between items-start">
                <Badge variant="outline" className="text-[10px] font-black uppercase border-primary/20 text-primary">{item.category}</Badge>
                <Badge className={cn(
                  "rounded-full px-3 py-0.5 text-[10px] font-bold uppercase",
                  item.status === "In Stock" ? "bg-emerald-100 text-emerald-700" :
                  item.status === "Low Stock" ? "bg-orange-100 text-orange-700" :
                  "bg-destructive/10 text-destructive"
                )}>
                  {item.status}
                </Badge>
              </div>
              <CardTitle className="text-lg font-black mt-4 group-hover:text-primary transition-colors">{item.name}</CardTitle>
              <CardDescription className="text-xs font-bold text-muted-foreground">ID: {item.id}</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Price per Unit</p>
                  <p className="text-xl font-black">₱ {item.price.toLocaleString()}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Stock</p>
                  <p className={cn("text-xl font-black", item.stock < 20 ? "text-orange-600" : "text-foreground")}>{item.stock}</p>
                </div>
              </div>
            </CardContent>
            <div className="p-4 border-t border-muted/50 bg-[#FAFAFA] flex justify-between items-center">
              <Button variant="ghost" className="text-xs font-bold uppercase tracking-widest group-hover:text-primary">Manage</Button>
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary transition-all" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
