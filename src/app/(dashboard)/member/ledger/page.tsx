"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Filter, Search, Calendar as CalendarIcon } from "lucide-react"
import { Input } from "@/components/ui/input"

const transactions = [
  { id: "T101", date: "2024-10-25", type: "Deposit", description: "Monthly Savings Contribution", amount: 500.00, balance: 12450.00, status: "completed" },
  { id: "T102", date: "2024-10-20", type: "Credit", description: "Borrowed Product (Organic Feed)", amount: -1200.00, balance: 11950.00, status: "pending" },
  { id: "T103", date: "2024-10-15", type: "Payment", description: "Debt Repayment (Rice Loan)", amount: 850.00, balance: 13150.00, status: "completed" },
  { id: "T104", date: "2024-10-01", type: "Deposit", description: "Livelihood Dividend", amount: 2450.00, balance: 12300.00, status: "completed" },
]

export default function LedgerPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black">Member Ledger</h1>
          <p className="text-muted-foreground font-medium">Detailed history of your transactions and balances.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="rounded-full shadow-sm bg-white border-2">
            <Download className="size-4 mr-2" /> Export PDF
          </Button>
          <Button className="rounded-full shadow-lg bg-primary">
            <CalendarIcon className="size-4 mr-2" /> Select Range
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Balance", value: "₱ 12,450.00", color: "text-primary" },
          { label: "Savings Portfolio", value: "₱ 8,900.00", color: "text-emerald-600" },
          { label: "Pending Dues", value: "₱ 2,120.50", color: "text-orange-600" },
          { label: "Last Dividend", value: "₱ 2,450.00", color: "text-cyan-600" }
        ].map((stat, i) => (
          <Card key={i} className="rounded-2xl border-none shadow-sm">
            <CardContent className="p-6">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
              <p className={cn("text-xl font-black", stat.color)}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-3xl border-none shadow-sm overflow-hidden bg-white">
        <CardHeader className="border-b bg-[#FAFAFA] px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <CardTitle className="font-headline font-bold">Transaction History</CardTitle>
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
                <Input placeholder="Filter by description..." className="pl-9 rounded-full bg-background border-none shadow-inner" />
              </div>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Filter className="size-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="px-8 font-bold text-xs uppercase tracking-wider">Date</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Description</TableHead>
                <TableHead className="font-bold text-xs uppercase tracking-wider">Type</TableHead>
                <TableHead className="text-right font-bold text-xs uppercase tracking-wider">Amount</TableHead>
                <TableHead className="text-right px-8 font-bold text-xs uppercase tracking-wider">Balance After</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((t) => (
                <TableRow key={t.id} className="hover:bg-muted/30 transition-colors">
                  <TableCell className="px-8 py-5 font-medium">{t.date}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-bold">{t.description}</span>
                      <span className="text-[10px] text-muted-foreground font-bold">ID: {t.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={t.type === "Deposit" ? "default" : t.type === "Credit" ? "destructive" : "secondary"} className="rounded-full px-3 py-0.5 text-[10px] font-bold uppercase">
                      {t.type}
                    </Badge>
                  </TableCell>
                  <TableCell className={cn(
                    "text-right font-bold",
                    t.amount > 0 ? "text-emerald-600" : "text-destructive"
                  )}>
                    {t.amount > 0 ? "+" : ""} ₱ {Math.abs(t.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right px-8 font-black">
                    ₱ {t.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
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