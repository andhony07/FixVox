export interface RepairRecord {
  id: number;
  appliance_name: string;
  appliance_category: string;
  brand?: string | null;
  reported_problem: string;
  symptoms: string[];
  possible_diagnosis: string;
  repair_steps: string[];
  required_tools: string[];
  safety_warnings: string;
  technician_notes?: string | null;
  language: string;
  contributor_name: string;
  record_source: 'sample' | 'technician';
  created_at: string;
}

export interface RepairCreatePayload {
  appliance_name: string;
  appliance_category: string;
  brand?: string;
  reported_problem: string;
  symptoms: string[];
  possible_diagnosis: string;
  repair_steps: string[];
  required_tools: string[];
  safety_warnings: string;
  technician_notes?: string;
  language: string;
  contributor_name: string;
  record_source?: string;
}

export interface SearchResultItem {
  repair: RepairRecord;
  score: number;
  match_reasons: string[];
}

export interface SearchResponse {
  query: string;
  language: string;
  detected_category: string | null;
  detected_symptoms: string[];
  extracted_keywords: string[];
  count: number;
  results: SearchResultItem[];
  spoken_response: string;
}

export interface SearchHistoryItem {
  id: number;
  query: string;
  language: string;
  detected_category?: string | null;
  detected_symptoms?: string | null;
  match_count: number;
  created_at: string;
}

export interface StatsResponse {
  total_repairs: number;
  sample_count: number;
  technician_count: number;
  total_searches: number;
  categories: Record<string, number>;
}

export interface HealthResponse {
  status: string;
  database: string;
  timestamp: string;
  version: string;
}

export type NavSection = 'home' | 'voice' | 'explore' | 'contribute' | 'contributions' | 'history';

export type SpeechState = 'idle' | 'listening' | 'processing' | 'success' | 'error';

export type VoiceLanguage = 'en-IN' | 'ta-IN';
