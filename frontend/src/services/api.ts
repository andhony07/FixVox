import {
  RepairRecord,
  RepairCreatePayload,
  SearchResponse,
  SearchHistoryItem,
  StatsResponse,
  HealthResponse,
} from '../types';

const API_BASE = '/api';

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let errorMsg = `HTTP Error ${response.status}`;
    try {
      const errorJson = await response.json();
      if (errorJson.detail) {
        errorMsg = typeof errorJson.detail === 'string' ? errorJson.detail : JSON.stringify(errorJson.detail);
      }
    } catch {
      errorMsg = response.statusText || errorMsg;
    }
    throw new ApiError(errorMsg, response.status);
  }

  return response.json();
}

export async function fetchHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health');
}

export async function fetchStats(): Promise<StatsResponse> {
  return request<StatsResponse>('/stats');
}

export async function fetchRepairs(
  category?: string,
  source?: string,
  search?: string
): Promise<RepairRecord[]> {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.append('category', category);
  if (source && source !== 'All') params.append('source', source);
  if (search && search.trim()) params.append('search', search.trim());

  const queryStr = params.toString() ? `?${params.toString()}` : '';
  return request<RepairRecord[]>(`/repairs${queryStr}`);
}

export async function fetchRepairById(id: number): Promise<RepairRecord> {
  return request<RepairRecord>(`/repairs/${id}`);
}

export async function searchRepairs(query: string, language: string = 'en-IN'): Promise<SearchResponse> {
  const params = new URLSearchParams({
    q: query.trim(),
    language,
  });
  return request<SearchResponse>(`/repairs/search?${params.toString()}`);
}

export async function createRepair(payload: RepairCreatePayload): Promise<RepairRecord> {
  return request<RepairRecord>('/repairs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function fetchContributions(): Promise<RepairRecord[]> {
  return request<RepairRecord[]>('/contributions');
}

export async function fetchSearchHistory(): Promise<SearchHistoryItem[]> {
  return request<SearchHistoryItem[]>('/history');
}

export async function logSearchHistory(
  query: string,
  language: string,
  matchCount: number,
  category?: string,
  symptoms?: string
): Promise<SearchHistoryItem> {
  return request<SearchHistoryItem>('/history', {
    method: 'POST',
    body: JSON.stringify({
      query: query.trim(),
      language,
      match_count: matchCount,
      detected_category: category || null,
      detected_symptoms: symptoms || null,
    }),
  });
}
