"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Filter, Download, ArrowUpRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const transactions = [
  { id: "TX1001", memberId: "M001", name: "Kate Allyson", type: "Deposit", amount: 500, status: "Success", date: "2024-10-25" },
  { id: "TX1002", memberId: "M002", name: "Janwin Reyes", type: "Credit", amount: 1200, status: "Pending", date: "2024-10-24" },
  { id: "TX1003", memberId: "M004", name: "Kezaiah Lopez", type: "Payment", amount: 850, status: "Success", date: "2024-10-23" },
  { id: "TX1004", memberId: "M001", name: "Kate Allyson", type: "Deposit", amount: 1000, status: "Success", date: "2024-10-20" },
  { id: "TX1005", memberId: "M005", name: "Leonard Cruz", type: "Credit", amount: 2500, status: "Success", date: "2024-10-18" },
]

export default function AdminTransactionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black">All Transactions</h1>
          <p className="text-muted-foreground font-medium">Monitor all financial movements across the cooperative.</p>
        </div>
        <Button variant="outline" className="rounded-full font-bold border-2">
          <Download className="size-4 mr-2" /> Export CSV
        </Button>
      </div>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white">
        <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
              <Input placeholder="Search by member, ID or type..." className="pl-9 rounded-full bg-background border-none shadow-inner h-11" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" className="rounded-full font-bold text-xs uppercase tracking-widest">
                <Filter className="size-3 mr-2" /> All Types
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="px-8 font-bold text-[10px] uppercase tracking-wider h-14">TX ID</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider">Member</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider">Type</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider text-right">Amount</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider text-center">Status</TableHead>
                <TableHead className="font-bold text-[10px] uppercase tracking-wider text-right px-8">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="px-8 py-5 font-bold text-primary">{tx.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-black text-sm">{tx.name}</span>
                      <span className="text-[10px] text-muted-foreground font-bold">{tx.memberId}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="rounded-full text-[10px] font-bold uppercase border-primary/20 text-primary">
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-black",
                    tx.type === "Credit" ? "text-destructive" : "text-emerald-600"
                  )}>
                    {tx.type === "Credit" ? "-" : "+"} ₱ {tx.amount.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(
                      "rounded-full px-3 py-0.5 text-[10px] font-bold uppercase",
                      tx.status === "Success" ? "bg-emerald-100 text-emerald-700" : "bg-orange-100 text-orange-700"
                    )}>
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right px-8 font-medium text-muted-foreground text-xs uppercase">
                    {tx.date}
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