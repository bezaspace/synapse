"use client"

import {
  Ruler,
  Maximize,
  Circle,
  Pencil,
  Eye,
  EyeOff,
  Minimize,
  Scaling,
} from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function ImagingViewer() {
  return (
    <div className="flex flex-col h-full">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="font-headline text-2xl">Imaging Viewer</CardTitle>
        <CardDescription>
          Review scans, apply measurements, and toggle AI overlays.
        </CardDescription>
      </CardHeader>

      <div className="bg-black rounded-lg aspect-square mb-4 flex items-center justify-center border">
        <Image
          src="https://placehold.co/600x600.png"
          alt="CT Scan"
          width={600}
          height={600}
          className="object-contain rounded-lg"
          data-ai-hint="ct scan"
        />
      </div>

      <div className="flex items-center justify-center gap-2 mb-4 p-2 border rounded-lg">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Ruler className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Ruler Tool</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Scaling className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Angle Tool</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Circle className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Area Tool</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon">
                <Pencil className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Annotate</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Overlays</CardTitle>
          <CardDescription>
            Toggle AI-suggested regions for review.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="hemorrhage-region" className="flex flex-col gap-1">
              <span>Hemorrhage Region</span>
              <span className="text-xs text-muted-foreground">
                Highlights potential areas of bleeding.
              </span>
            </Label>
            <Switch id="hemorrhage-region" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="midline-shift" className="flex flex-col gap-1">
              <span>Midline Shift</span>
               <span className="text-xs text-muted-foreground">
                Estimates deviation from the cranial midline.
              </span>
            </Label>
            <Switch id="midline-shift" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="ventricle-index" className="flex flex-col gap-1">
              <span>Ventricle Index</span>
              <span className="text-xs text-muted-foreground">
                Calculates ratio for ventricular size.
              </span>
            </Label>
            <Switch id="ventricle-index" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
