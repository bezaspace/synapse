import type { Document, Case } from './types'

export const documents: Document[] = [
  {
    id: 'doc-1',
    name: 'Management of SAH Guidelines',
    type: 'Guideline',
    date: '2023-10-15',
    tags: ['Trauma', 'Vascular'],
    citedIn: ['Case-001'],
  },
  {
    id: 'doc-2',
    name: 'ARUBA Trial Follow-up',
    type: 'Trial',
    date: '2022-05-20',
    tags: ['AVMs', 'Intervention'],
    citedIn: [],
  },
  {
    id: 'doc-3',
    name: 'Principles of Neurosurgery, 4th Ed.',
    type: 'Book Chapter',
    date: '2021-08-01',
    tags: ['General'],
    citedIn: ['Case-002', 'Case-003'],
  },
  {
    id: 'doc-4',
    name: 'Deep Brain Stimulation for Parkinson\'s',
    type: 'Review',
    date: '2023-01-30',
    tags: ['Functional'],
    citedIn: [],
  },
]

export const cases: Case[] = [
  {
    id: 'case-1',
    name: 'Jane Smith',
    identifier: 'CASE-001',
    date: '2024-05-10',
    status: 'Active',
    context: {
      symptoms: 'Sudden onset of severe headache, photophobia, and neck stiffness. GCS 14.',
    },
    attachedScans: [
      { id: 'scan-1a', name: 'Head CT Angio', type: 'CTA', includeInContext: true },
      { id: 'scan-1b', name: 'Digital Subtraction Angio', type: 'DSA', includeInContext: false },
    ],
    attachedDocuments: [
        { ...documents[0], includeInContext: true },
    ],
  },
  {
    id: 'case-2',
    name: 'Robert Johnson',
    identifier: 'CASE-002',
    date: '2024-04-22',
    status: 'Monitoring',
    context: {
      symptoms: 'Incidental finding of a 2cm left parietal AVM on MRI for unrelated symptoms.',
    },
    attachedScans: [
        { id: 'scan-2a', name: 'Brain MRI w/ contrast', type: 'MRI', includeInContext: true },
    ],
    attachedDocuments: [
        { ...documents[1], includeInContext: true },
        { ...documents[2], includeInContext: false },
    ],
  },
  {
    id: 'case-3',
    name: 'Maria Garcia',
    identifier: 'CASE-003',
    date: '2024-03-15',
    status: 'Resolved',
    context: {
        symptoms: 'Patient presented with seizures, imaging revealed a right temporal cavernoma.',
    },
    attachedScans: [
        { id: 'scan-3a', name: 'Pre-op MRI', type: 'MRI', includeInContext: true },
        { id: 'scan-3b', name: 'Post-op CT', type: 'CT', includeInContext: true },
    ],
    attachedDocuments: [],
  },
]
