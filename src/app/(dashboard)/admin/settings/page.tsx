"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Save, Shield, Landmark, Bell, Percent } from "lucide-react"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-headline text-3xl font-black">System Configuration</h1>
        <p className="text-muted-foreground font-medium">Manage cooperative parameters, security, and global app settings.</p>
      </div>

      <div className="grid gap-8">
        <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6 flex flex-row items-center gap-4">
            <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Landmark className="size-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-black">Cooperative Identity</CardTitle>
              <CardDescription>Global information for the BLMC organization.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase tracking-wider">Legal Name</Label>
                <Input defaultValue="Bansud Livestock Multipurpose Cooperative" className="rounded-xl h-11 border-muted" />
              </div>
              <div className="space-y-2">
                <Label className="font-bold text-xs uppercase tracking-wider">Registration ID</Label>
                <Input defaultValue="SEC-BLMC-2024-001" className="rounded-xl h-11 border-muted" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase tracking-wider">Office Address</Label>
              <Input defaultValue="Poblacion, Bansud, Oriental Mindoro" className="rounded-xl h-11 border-muted" />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6 flex flex-row items-center gap-4">
            <div className="size-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
              <Percent className="size-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-black">Financial Rules</CardTitle>
              <CardDescription>Configure service fees, interest rates, and loan terms.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="font-bold text-sm">Service Fee (%)</Label>
                  <Badge variant="secondary" className="font-black">2.0%</Badge>
                </div>
                <Input type="number" defaultValue={2} className="rounded-xl h-11 border-muted" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="font-bold text-sm">Late Penalty (%)</Label>
                  <Badge variant="secondary" className="font-black">1.5%</Badge>
                </div>
                <Input type="number" defaultValue={1.5} className="rounded-xl h-11 border-muted" />
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="font-bold text-sm">Credit Limit Ratio</Label>
                  <Badge variant="secondary" className="font-black">60%</Badge>
                </div>
                <Input type="number" defaultValue={60} className="rounded-xl h-11 border-muted" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-none shadow-sm bg-white overflow-hidden">
          <CardHeader className="bg-[#FAFAFA] border-b px-8 py-6 flex flex-row items-center gap-4">
            <div className="size-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Shield className="size-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-black">App & Security</CardTitle>
              <CardDescription>Privacy settings and system-wide toggles.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-8 space-y-6">
            {[
              { label: "Automatic Enrollment", desc: "Allow new users to register without manual admin approval.", default: false },
              { label: "Public Announcements", desc: "Display announcements to non-logged-in visitors on the landing page.", default: true },
              { label: "Maintenance Mode", desc: "Restrict all member access while updating the system database.", default: false }
            ].map((setting, i) => (
              <div key={i} className="flex items-center justify-between gap-8 pb-4 border-b last:border-0 last:pb-0 border-muted/50">
                <div className="space-y-0.5">
                  <p className="font-bold text-sm">{setting.label}</p>
                  <p className="text-xs text-muted-foreground font-medium">{setting.desc}</p>
                </div>
                <Switch defaultChecked={setting.default} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" className="rounded-full px-8 font-bold border-2">Reset to Defaults</Button>
        <Button className="rounded-full px-12 font-bold shadow-xl h-12">
          <Save className="size-4 mr-2" /> Save Configuration
        </Button>
      </div>
    </div>
  )
}