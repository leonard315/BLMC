"use client"

import { useState, useRef, useEffect } from "react"
import { Bot, Send, X, MessageCircle, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { aiAssistantFAQ } from "@/ai/flows/ai-assistant-faq-flow"
import { guideCreditBorrowingProcedure } from "@/ai/flows/ai-assistant-credit-guide"
import { aiAssistantFinancialCheck } from "@/ai/flows/ai-assistant-financial-check-flow"

type Message = {
  role: "user" | "assistant"
  content: string
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! I'm your BLMC Assistant. How can I help you today? I can answer questions about our services, guide you through borrowing, or help you check your balances." }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight)
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      let response = ""
      
      // Basic intent detection for demo
      const lowerInput = userMessage.toLowerCase()
      if (lowerInput.includes("credit") || lowerInput.includes("borrow") || lowerInput.includes("loan")) {
        const res = await guideCreditBorrowingProcedure({ query: userMessage })
        response = res.guide
      } else if (lowerInput.includes("balance") || lowerInput.includes("savings") || lowerInput.includes("debt") || lowerInput.includes("ledger")) {
        // Mock memberId for demo
        const res = await aiAssistantFinancialCheck({ memberId: "member123", query: userMessage })
        response = res.financialSummary
      } else {
        const res = await aiAssistantFAQ({ question: userMessage })
        response = res.answer
      }

      setMessages(prev => [...prev, { role: "assistant", content: response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: "assistant", content: "I'm sorry, I encountered an error. Please try again or contact BLMC staff directly." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <Card className="w-[380px] h-[550px] shadow-2xl flex flex-col border-primary/20 animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="p-4 bg-primary text-primary-foreground flex flex-row items-center justify-between space-y-0 rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="size-5" />
              </div>
              <div>
                <CardTitle className="text-sm font-bold">BLMC Assistant</CardTitle>
                <div className="flex items-center gap-1 text-[10px] opacity-90">
                  <div className="size-1.5 rounded-full bg-accent animate-pulse" />
                  Online | AI-Powered
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-primary-foreground hover:bg-white/10">
              <ChevronDown className="size-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0 overflow-hidden bg-[#FAFAFA]">
            <ScrollArea className="h-full p-4" ref={scrollRef}>
              <div className="flex flex-col gap-4">
                {messages.map((msg, i) => (
                  <div key={i} className={cn(
                    "max-w-[85%] rounded-2xl p-3 text-sm shadow-sm",
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground self-end rounded-br-none" 
                      : "bg-white text-foreground self-start rounded-bl-none border border-border"
                  )}>
                    {msg.content}
                  </div>
                ))}
                {isLoading && (
                  <div className="bg-white border border-border text-foreground self-start rounded-2xl rounded-bl-none p-3 shadow-sm max-w-[85%]">
                    <div className="flex gap-1">
                      <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="size-1.5 bg-muted-foreground/30 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="p-4 bg-white border-t border-border flex flex-col gap-2">
            <div className="flex w-full items-center gap-2">
              <Input 
                placeholder="Ask about credit, savings, FAQ..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="bg-background"
              />
              <Button size="icon" onClick={handleSend} disabled={isLoading || !input.trim()}>
                <Send className="size-4" />
              </Button>
            </div>
            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
              <Badge variant="outline" className="cursor-pointer hover:bg-accent/10 whitespace-nowrap text-[10px]" onClick={() => setInput("How to borrow?")}>Borrowing Guide</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-accent/10 whitespace-nowrap text-[10px]" onClick={() => setInput("Check my savings")}>Check Savings</Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-accent/10 whitespace-nowrap text-[10px]" onClick={() => setInput("Registration status")}>Reg Status</Badge>
            </div>
          </CardFooter>
        </Card>
      ) : (
        <Button 
          size="lg" 
          onClick={() => setIsOpen(true)} 
          className="rounded-full size-16 shadow-lg bg-primary hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95"
        >
          <Sparkles className="size-8" />
        </Button>
      )}
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}