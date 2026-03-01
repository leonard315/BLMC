
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ChevronLeft } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F3F6FA] p-4">
      <div className="w-full max-w-md space-y-4">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
          <ChevronLeft className="mr-1 size-4" /> Back to Home
        </Link>
        <Card className="rounded-3xl border-none shadow-xl overflow-hidden">
          <div className="h-2 bg-primary w-full" />
          <CardHeader className="space-y-1 pb-8 pt-8 px-8 text-center">
            <div className="mx-auto size-12 rounded-xl bg-primary flex items-center justify-center text-white font-black text-2xl mb-4 shadow-lg">B</div>
            <CardTitle className="text-2xl font-black tracking-tight">Welcome back</CardTitle>
            <CardDescription>Enter your credentials to access your BLMC account</CardDescription>
          </CardHeader>
          <CardContent className="px-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="kate@example.com" className="rounded-xl h-12 border-muted" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs text-primary font-bold hover:underline">Forgot password?</Link>
              </div>
              <Input id="password" type="password" className="rounded-xl h-12 border-muted" />
            </div>
            <Button className="w-full h-12 rounded-xl font-bold text-lg shadow-lg" asChild>
              <Link href="/member/dashboard">Sign In</Link>
            </Button>
          </CardContent>
          <CardFooter className="px-8 pb-8 pt-4 flex flex-col space-y-4">
            <div className="relative w-full">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground font-bold">New to the coop?</span></div>
            </div>
            <Button variant="outline" className="w-full h-12 rounded-xl border-2 font-bold" asChild>
              <Link href="/auth/register">Create an Account</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
