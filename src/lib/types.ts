export interface Document {
  id: string
  name: string
  type: 'Guideline' | 'Review' | 'Trial' | 'Book Chapter'
  date: string
  tags: string[]
  citedIn: string[]
  includeInContext?: boolean
}

export interface Scan {
  id: string
  name: string
  type: 'CT' | 'MRI' | 'CTA' | 'DSA'
  includeInContext: boolean
}

export interface Case {
  id: string
  name: string
  identifier: string
  date: string
  status: 'Active' | 'Monitoring' | 'Resolved'
  context: {
    symptoms: string
  }
  attachedScans: Scan[]
  attachedDocuments: Document[]
}
