"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import { Button } from "./ui/button"

const sources = [
  {
    id: "source-1",
    title: "ARUBA Trial (2020 Follow-up)",
    source: "The Lancet Neurology",
    description: "A multicentre, randomised, parallel group, non-blinded trial...",
  },
  {
    id: "source-2",
    title: "Scottish AVM Study",
    source: "Journal of Neurosurgery",
    description: "Provides long-term natural history data for certain AVM subtypes.",
  },
]

export function SourcesViewer() {
  return (
    <div className="flex flex-col h-full">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl">Sources</CardTitle>
        <CardDescription>
          Citations and sources used in this session.
        </CardDescription>
      </CardHeader>

      <div className="space-y-4">
        {sources.map((source) => (
          <Card key={source.id}>
            <CardHeader>
              <CardTitle className="text-lg flex justify-between items-start">
                <span>{source.title}</span>
                 <Button variant="ghost" size="icon">
                    <ExternalLink className="h-4 w-4" />
                 </Button>
              </CardTitle>
              <CardDescription>{source.source}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {source.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
