"use client"

import { useState } from "react"
import {
  FileUp,
  MoreHorizontal,
  PlusCircle,
  Download,
  FileText,
  BrainCircuit,
  Image as ImageIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import type { Case, Document, Scan } from "@/lib/types"
import { cases as mockCases } from "@/lib/data"
import { Separator } from "./ui/separator"

export function CasesTab() {
  const [cases, setCases] = useState<Case[]>(mockCases)
  const [selectedCase, setSelectedCase] = useState<Case | null>(null)
  const [isCreateCaseOpen, setCreateCaseOpen] = useState(false)
  const [isViewCaseOpen, setViewCaseOpen] = useState(false)

  const handleViewCase = (caseData: Case) => {
    setSelectedCase(caseData)
    setViewCaseOpen(true)
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-headline">
            Case Manager
          </h2>
          <p className="text-muted-foreground">
            Organize and manage patient cases.
          </p>
        </div>
        <Button onClick={() => setCreateCaseOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create New Case
        </Button>
      </div>
      <Card className="mt-6">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Case Name</TableHead>
                <TableHead>Identifier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Added</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cases.map((caseItem) => (
                <TableRow key={caseItem.id}>
                  <TableCell className="font-medium">{caseItem.name}</TableCell>
                  <TableCell>{caseItem.identifier}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        caseItem.status === "Active" ? "default" : "secondary"
                      }
                      className={
                        caseItem.status === "Active"
                          ? "bg-accent text-accent-foreground"
                          : ""
                      }
                    >
                      {caseItem.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{caseItem.date}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onSelect={() => handleViewCase(caseItem)}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <CreateCaseDialog
        isOpen={isCreateCaseOpen}
        onOpenChange={setCreateCaseOpen}
      />
      {selectedCase && (
        <ViewCaseDialog
          isOpen={isViewCaseOpen}
          onOpenChange={setViewCaseOpen}
          caseData={selectedCase}
        />
      )}
    </>
  )
}

function CreateCaseDialog({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Case</DialogTitle>
          <DialogDescription>
            Enter the details for the new patient case.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" defaultValue="John Doe" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="identifier" className="text-right">
              Identifier
            </Label>
            <Input
              id="identifier"
              defaultValue="CASE-004"
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="symptoms" className="text-right">
              Symptoms
            </Label>
            <Textarea
              id="symptoms"
              placeholder="e.g., Severe headache, dizziness..."
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create Case</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ViewCaseDialog({
  isOpen,
  onOpenChange,
  caseData,
}: {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  caseData: Case
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            {caseData.name} - {caseData.identifier}
          </DialogTitle>
          <DialogDescription>
            Details and attached data for this case.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4 max-h-[60vh] overflow-y-auto pr-4">
          <Card>
            <CardHeader>
              <CardTitle>Case Context</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {caseData.context.symptoms}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attached Scans</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {caseData.attachedScans.map((scan) => (
                  <li key={scan.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ImageIcon className="h-5 w-5 text-primary" />
                      <span className="font-medium">{scan.name}</span>
                      <Badge variant="outline">{scan.type}</Badge>
                    </div>
                    <Switch defaultChecked={scan.includeInContext} />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Attached Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {caseData.attachedDocuments.map((doc) => (
                  <li key={doc.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <span className="font-medium">{doc.name}</span>
                       <Badge variant="outline">{doc.type}</Badge>
                    </div>
                    <Switch defaultChecked={doc.includeInContext} />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Summary
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
