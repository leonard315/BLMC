
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, HandCoins, Info, ChevronRight, CheckCircle2 } from "lucide-react"

const products = [
  { id: "P1", name: "High-Protein Cattle Feed (50kg)", price: 1200, category: "Feeds" },
  { id: "P2", name: "Livestock Supplement Vitamin A", price: 450, category: "Medicine" },
  { id: "P3", name: "Organic Poultry Mix", price: 850, category: "Feeds" },
  { id: "P4", name: "Basic Grooming Kit", price: 1500, category: "Equipment" }
]

export default function CreditRequestPage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="size-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-2 shadow-inner">
          <CheckCircle2 className="size-12" />
        </div>
        <h1 className="text-3xl font-black">Request Submitted!</h1>
        <p className="text-muted-foreground max-w-md font-medium leading-relaxed">
          Your credit request for product borrowing has been sent to the administrators for review. You will receive a notification once it is approved.
        </p>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-full px-8 font-bold border-2" onClick={() => setSubmitted(false)}>New Request</Button>
          <Button className="rounded-full px-8 font-bold shadow-lg" asChild><a href="/member/dashboard">Go to Dashboard</a></Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-headline text-3xl font-black tracking-tight text-foreground">Borrow Products</h1>
          <p className="text-muted-foreground font-medium">Request cooperative products on credit with flexible payment terms.</p>
        </div>
        <Badge variant="outline" className="bg-white px-4 py-1 rounded-full border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest shadow-sm">
          Available Credit: ₱ 5,000.00
        </Badge>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6">
              <CardTitle className="text-xl font-black flex items-center gap-2">
                <ShoppingCart className="size-5 text-primary" /> Request Form
              </CardTitle>
              <CardDescription className="font-medium">Select a product and specify the quantity to borrow.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="product" className="font-bold text-xs uppercase tracking-wider">Select Product</Label>
                <Select>
                  <SelectTrigger className="rounded-xl h-12 bg-background border-muted shadow-sm">
                    <SelectValue placeholder="Choose a product from inventory..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {products.map(p => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name} - ₱{p.price.toLocaleString()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="quantity" className="font-bold text-xs uppercase tracking-wider">Quantity</Label>
                  <Input id="quantity" type="number" defaultValue={1} min={1} className="rounded-xl h-12 bg-background border-muted shadow-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="terms" className="font-bold text-xs uppercase tracking-wider">Payment Term</Label>
                  <Select defaultValue="30">
                    <SelectTrigger className="rounded-xl h-12 bg-background border-muted shadow-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="30">30 Days</SelectItem>
                      <SelectItem value="60">60 Days</SelectItem>
                      <SelectItem value="90">90 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-muted-foreground">Unit Price:</span>
                  <span className="font-bold">₱ 1,200.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-muted-foreground">Service Fee (2%):</span>
                  <span className="font-bold">₱ 24.00</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-primary/10">
                  <span className="font-black text-lg">Total Amount:</span>
                  <span className="font-black text-2xl text-primary">₱ 1,224.00</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="px-8 pb-8 pt-0">
              <Button className="w-full h-14 rounded-2xl font-black text-lg shadow-xl" onClick={() => setSubmitted(true)}>
                Confirm & Submit Request
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="rounded-3xl border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
             <div className="absolute top-0 right-0 size-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
             <CardHeader className="relative z-10">
               <CardTitle className="text-lg font-black flex items-center gap-2">
                 <Info className="size-5" /> Borrowing Policy
               </CardTitle>
             </CardHeader>
             <CardContent className="relative z-10 space-y-4 text-sm font-medium leading-relaxed opacity-90">
               <p>• Only active members with a minimum of ₱1,000 savings can borrow.</p>
               <p>• Total credit must not exceed 60% of your total savings portfolio.</p>
               <p>• Repayments are due based on the selected term from the date of release.</p>
               <p>• Late payments incur a 1.5% penalty monthly.</p>
             </CardContent>
          </Card>

          <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
            <CardHeader className="border-b px-6 py-4">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-muted/50">
                {[
                  { label: "Rice Feed (25kg)", date: "2 days ago", status: "Approved" },
                  { label: "Livestock Meds", date: "1 week ago", status: "Completed" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-muted/20 transition-colors">
                    <div className="space-y-0.5">
                      <p className="font-bold text-sm">{item.label}</p>
                      <p className="text-[10px] text-muted-foreground font-medium">{item.date}</p>
                    </div>
                    <Badge variant="secondary" className="text-[10px] font-bold uppercase px-2 py-0">{item.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
