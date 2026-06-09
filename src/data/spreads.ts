import type { SpreadMeta } from '@/types/magazine';

export const SPREAD_META: SpreadMeta[] = [
  { label: 'Cover', folio: 'Cover · Portfolio 2026', theme: 'paper' },
  { label: 'Contents', folio: 'Contents', theme: 'paper' },
  { label: 'About', folio: 'About · Surya Shakti', theme: 'paper' },
  { label: 'Project 1', folio: 'Project 01 · Sports AI Highlights', theme: 'paper' },
  { label: 'Project 2', folio: 'Project 02 · AI Studio for Creators', theme: 'ink' },
  { label: 'Project 3', folio: 'Project 03 · Dynamic Sports Chatbot', theme: 'paper' },
  { label: 'Project 4', folio: 'Project 04 · Epharma Marketplace', theme: 'paper' },
  { label: 'Skills', folio: 'Skills · Type Specimen', theme: 'paper' },
  { label: 'Q&A · Contact', folio: 'Q&A + Contact · End of Issue', theme: 'split' },
];

export const TOTAL_SPREADS = SPREAD_META.length;
