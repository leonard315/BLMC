
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquareQuote, Send, Star, HelpCircle } from "lucide-react"

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="size-20 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-2">
          <MessageSquareQuote className="size-10" />
        </div>
        <h1 className="text-3xl font-black">Thank you!</h1>
        <p className="text-muted-foreground max-w-md font-medium leading-relaxed">
          Your feedback has been received. We value your input to help improve our cooperative services for all members.
        </p>
        <Button className="rounded-full px-8 font-bold shadow-lg" onClick={() => setSubmitted(false)}>Submit Another</Button>
      </div>
    )
  }

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="font-headline text-3xl font-black tracking-tight">Member Feedback</h1>
        <p className="text-muted-foreground font-medium">We'd love to hear your thoughts on our services or any updates to your membership profile.</p>
      </div>

      <Card className="rounded-3xl border-none shadow-xl overflow-hidden bg-white">
        <CardHeader className="bg-[#FAFAFA] border-b px-8 py-8 flex flex-row items-center gap-6">
          <div className="size-16 rounded-2xl bg-accent flex items-center justify-center text-white shadow-lg shrink-0">
            <Star className="size-8" />
          </div>
          <div>
            <CardTitle className="text-2xl font-black">How are we doing?</CardTitle>
            <CardDescription className="text-base font-medium">Your feedback helps BLMC grow stronger together.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="category" className="font-bold text-xs uppercase tracking-wider">Category</Label>
              <Select defaultValue="general">
                <SelectTrigger className="rounded-xl h-12 bg-background border-muted shadow-inner">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="general">General Feedback</SelectItem>
                  <SelectItem value="service">Service Quality</SelectItem>
                  <SelectItem value="registration">Profile Update</SelectItem>
                  <SelectItem value="system">App Support</SelectItem>
                  <SelectItem value="other">Other Suggestions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject" className="font-bold text-xs uppercase tracking-wider">Subject</Label>
              <Input id="subject" placeholder="What is this about?" className="rounded-xl h-12 bg-background border-muted shadow-inner" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="font-bold text-xs uppercase tracking-wider">Message</Label>
            <Textarea 
              id="message" 
              placeholder="Tell us more about your experience or the updates you need..." 
              className="rounded-2xl min-h-[180px] bg-background border-muted shadow-inner p-4 text-base resize-none"
            />
          </div>

          <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/50 border border-muted">
            <HelpCircle className="size-5 text-muted-foreground" />
            <p className="text-xs text-muted-foreground font-medium">
              Need immediate help? Use the AI Assistant in the bottom right corner for instant answers.
            </p>
          </div>
        </CardContent>
        <CardFooter className="px-8 pb-8 pt-0 flex justify-end">
          <Button className="h-14 rounded-2xl font-black text-lg shadow-xl px-12 gap-2" onClick={() => setSubmitted(true)}>
            Send Feedback <Send className="size-5" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
