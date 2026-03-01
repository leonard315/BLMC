
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Megaphone, Calendar, Clock, ChevronRight, Pin } from "lucide-react"

const announcements = [
  {
    id: 1,
    title: "Annual General Assembly 2024",
    content: "We are pleased to announce our upcoming General Assembly. Agenda includes financial reporting, board elections, and new project presentations. Attendance is highly encouraged for all active members.",
    date: "2024-10-28",
    time: "09:00 AM",
    category: "Event",
    priority: "high",
    isPinned: true
  },
  {
    id: 2,
    title: "New Livestock Feed Subsidy Program",
    content: "Starting next month, members can apply for a 15% subsidy on organic cattle feed. Please visit the Credit Request section for more details on eligibility and application procedures.",
    date: "2024-10-25",
    time: "02:30 PM",
    category: "Program",
    priority: "medium",
    isPinned: false
  },
  {
    id: 3,
    title: "Office Hours Update",
    content: "Our main office in Poblacion will have extended hours every Friday (until 7:00 PM) to better serve members who are busy during the day.",
    date: "2024-10-20",
    time: "10:00 AM",
    category: "Update",
    priority: "low",
    isPinned: false
  }
]

export default function AnnouncementsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-black">Cooperative Announcements</h1>
        <p className="text-muted-foreground font-medium">Stay updated with the latest news, events, and programs from BLMC.</p>
      </div>

      <div className="grid gap-6">
        {announcements.map((ann) => (
          <Card key={ann.id} className="rounded-3xl border-none shadow-sm hover:shadow-md transition-all group relative overflow-hidden bg-white">
            {ann.isPinned && (
              <div className="absolute top-4 right-4 text-primary animate-pulse">
                <Pin className="size-4 fill-primary rotate-45" />
              </div>
            )}
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2 px-8 pt-8">
              <div className="space-y-1">
                <Badge className={cn(
                  "mb-2 uppercase tracking-widest text-[10px] font-bold px-3",
                  ann.priority === "high" ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                )}>
                  {ann.category}
                </Badge>
                <CardTitle className="text-xl font-black group-hover:text-primary transition-colors">{ann.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-8 pb-8 space-y-4">
              <p className="text-muted-foreground leading-relaxed font-medium">
                {ann.content}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 border-t border-muted">
                <div className="flex items-center text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  <Calendar className="size-3 mr-2 text-primary" />
                  {ann.date}
                </div>
                <div className="flex items-center text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  <Clock className="size-3 mr-2 text-primary" />
                  {ann.time}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="flex justify-center pt-4">
        <Button variant="outline" className="rounded-full border-2 font-bold px-8">
          Load Previous Announcements
        </Button>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
