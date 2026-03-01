
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft, ShieldCheck } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F6FA] p-4 py-12">
      <div className="w-full max-w-lg space-y-4">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          <ChevronLeft className="mr-1 size-4" /> Back to Home
        </Link>
        <Card className="rounded-3xl border-none shadow-xl overflow-hidden">
          <div className="h-2 bg-accent w-full" />
          <CardHeader className="space-y-1 pb-8 pt-8 px-8 text-center">
            <div className="mx-auto size-12 rounded-xl bg-accent flex items-center justify-center text-white font-black text-2xl mb-4 shadow-lg">B</div>
            <CardTitle className="text-2xl font-black tracking-tight">Join the Cooperative</CardTitle>
            <CardDescription>Complete the form below to start your membership application</CardDescription>
          </CardHeader>
          <CardContent className="px-8 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Kate" className="rounded-xl h-11 border-muted" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Allyson" className="rounded-xl h-11 border-muted" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="kate@example.com" className="rounded-xl h-11 border-muted" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+63 912 345 6789" className="rounded-xl h-11 border-muted" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" className="rounded-xl h-11 border-muted" />
            </div>
            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex gap-3 items-start">
              <ShieldCheck className="size-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                By registering, you agree to follow the BLMC cooperative bylaws and participate in community activities. Your data is secured and managed by the BLMC Service Portal.
              </p>
            </div>
            <Button className="w-full h-12 rounded-xl font-bold text-lg shadow-lg bg-primary" asChild>
              <Link href="/member/dashboard">Submit Registration</Link>
            </Button>
          </CardContent>
          <CardFooter className="px-8 pb-8 pt-2 flex flex-col space-y-4">
            <p className="text-sm text-center text-muted-foreground font-medium">
              Already a member? <Link href="/auth/login" className="text-primary font-bold hover:underline">Log in here</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
