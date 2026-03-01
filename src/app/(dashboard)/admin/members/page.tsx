
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, UserPlus, MoreVertical, Filter, Download } from "lucide-react"
import { Input } from "@/components/ui/input"

const members = [
  { id: "M001", name: "Kate Allyson", email: "kate@example.com", status: "Active", joined: "2024-01-15", savings: 12450 },
  { id: "M002", name: "Janwin Reyes", email: "janwin@example.com", status: "Active", joined: "2024-02-10", savings: 8900 },
  { id: "M003", name: "Kenn Malabanan", email: "kenn@example.com", status: "Pending", joined: "2024-10-25", savings: 0 },
  { id: "M004", name: "Kezaiah Lopez", email: "kez@example.com", status: "Active", joined: "2024-03-05", savings: 15200 },
  { id: "M005", name: "Leonard Cruz", email: "leo@example.com", status: "Suspended", joined: "2023-11-20", savings: 4500 }
]

export default function MemberManagementPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black tracking-tight">Member Management</h1>
          <p className="text-muted-foreground font-medium">Register, approve, and manage cooperative member records.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full font-bold border-2"><Download className="size-4 mr-2" /> Export List</Button>
          <Button className="rounded-full shadow-lg font-bold"><UserPlus className="size-4 mr-2" /> Add New Member</Button>
        </div>
      </div>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white">
        <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <Input placeholder="Search members by name, ID or email..." className="pl-9 rounded-full bg-background border-none shadow-inner h-11" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="rounded-full font-bold text-xs uppercase tracking-widest"><Filter className="size-3 mr-2" /> Filter</Button>
              <Badge variant="secondary" className="rounded-full font-bold text-[10px] uppercase">542 Total</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="px-8 font-bold text-[10px] uppercase tracking-wider h-14">Member ID</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider">Member Details</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider text-center">Status</TableHead>
                <TableHead className="text-right font-bold text-[10px] uppercase tracking-wider">Total Savings</TableHead>
                <TableHead className="text-center px-8 font-bold text-[10px] uppercase tracking-wider">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((m) => (
                <TableRow key={m.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="px-8 py-5 font-bold text-primary">{m.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-black text-sm">{m.name}</span>
                      <span className="text-xs text-muted-foreground font-medium">{m.email}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(
                      "rounded-full px-3 py-0.5 text-[10px] font-bold uppercase",
                      m.status === "Active" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" :
                      m.status === "Pending" ? "bg-orange-100 text-orange-700 hover:bg-orange-100" :
                      "bg-destructive/10 text-destructive hover:bg-destructive/10"
                    )}>
                      {m.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-black text-sm">
                    ₱ {m.savings.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-center px-8">
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <MoreVertical className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
