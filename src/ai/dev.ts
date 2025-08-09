import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-differentials.ts';
import '@/ai/flows/generate-case-summary.ts';
import '@/ai/flows/extract-data-from-scan.ts';
import '@/ai/flows/summarize-research.ts';