"use client"

import { useState } from "react"
import { Paperclip, FileUp, Send, Bot, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "./ui/badge"

type ChatMode = "research" | "clinical"

const messages = [
  {
    role: "assistant",
    content:
      "Welcome to Synapse. How can I assist you with your research or clinical work today? You can ask a question, or upload a PDF or scan to begin.",
  },
  {
    role: "user",
    content: "Latest management strategies for incidental AVMs.",
  },
  {
    role: "assistant",
    content:
      "Based on recent literature, the primary strategies for incidental AVMs involve a risk-benefit analysis comparing conservative management with intervention. Key studies include:\n\n1. **ARUBA Trial (2020 Follow-up)**: Suggests medical management is superior to intervention for unruptured brain AVMs, showing a lower risk of stroke or death. [Source 1]\n\n2. **Scottish AVM Study**: Provides long-term natural history data, suggesting a lower annual rupture risk than previously thought for certain AVM subtypes. [Source 2]\n\nWould you like a deeper summary of a specific study or management guidelines?",
  },
]

export function ChatPanel() {
  const [mode, setMode] = useState<ChatMode>("research")

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-8rem)]">
      <div className="flex-grow-0 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold font-headline">Copilot Workspace</h1>
            <p className="text-muted-foreground">
              Natural language interface for clinical and research queries.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={mode === "research" ? "default" : "outline"}
              onClick={() => setMode("research")}
              className="transition-all"
            >
              Research
            </Button>
            <Button
              variant={mode === "clinical" ? "default" : "outline"}
              onClick={() => setMode("clinical")}
              className="transition-all"
            >
              Clinical Support
            </Button>
          </div>
        </div>
      </div>
      
      <ScrollArea className="flex-grow pr-4 -mr-4 mb-4">
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 ${
                message.role === "user" ? "justify-end" : ""
              }`}
            >
              {message.role === "assistant" && (
                <Avatar>
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`max-w-md rounded-lg p-3 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
              {message.role === "user" && (
                 <Avatar>
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      
      <div className="flex-grow-0 flex-shrink-0 mt-auto pt-4 border-t">
        <div className="relative">
          <Textarea
            placeholder="Ask a question or describe what you need..."
            className="w-full pr-28 min-h-[60px]"
          />
          <div className="absolute top-1/2 -translate-y-1/2 right-3 flex gap-2">
            <Button variant="ghost" size="icon">
              <Paperclip className="h-5 w-5" />
              <span className="sr-only">Attach PDF</span>
            </Button>
            <Button variant="ghost" size="icon">
              <FileUp className="h-5 w-5" />
              <span className="sr-only">Upload Scan</span>
            </Button>
            <Button size="icon">
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
