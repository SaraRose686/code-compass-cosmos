/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Client utility for NASA's updated APOD WordPress REST API
 *               (science.nasa.gov/wp-json/wp/v2/apod-basic/{YYMMDD}/) with
 *               HTML sanitization and local archive fallback.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ApodEntry, ApodMediaType, CosmosContent, TelemetrySource } from '../types';

import cosmosData from '../data/cosmos.json';

const APOD_BASE_URL = 'https://science.nasa.gov/wp-json/wp/v2/apod-basic';
const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';
const archive = (cosmosData as CosmosContent).archiveEntries;

export interface ApodFetchResult {
  entry: ApodEntry;
  source: TelemetrySource;
  notice?: string;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Converts an ISO date string ("YYYY-MM-DD") to NASA's 6-digit route slug ("YYMMDD").
 * Example: "2026-12-01" -> "261201"
 */
function toApodRouteSlug(isoDate: string): string {
  const [yyyy, mm, dd] = isoDate.split('-');
  if (!yyyy || !mm || !dd) return '';
  return `${yyyy.slice(-2)}${mm}${dd}`;
}

function getRandomHistoricalDate(excludeDate?: string): string {
  const startMs = Date.UTC(2015, 0, 1);
  const endMs = Date.now() - 24 * 60 * 60 * 1000;
  let candidate = archive[0].date;

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const randomMs = startMs + Math.floor(Math.random() * (endMs - startMs));
    const d = new Date(randomMs);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    candidate = `${yyyy}-${mm}-${dd}`;
    if (candidate !== excludeDate) break;
  }

  return candidate;
}

function stripHtmlTags(rawHtml: string): string {
  if (!rawHtml) return '';
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
    return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
  }
  return rawHtml
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveApodImageSrc(entry: ApodEntry): string {
  if (entry.hdurl) return entry.hdurl;
  if (/\.(jpe?g|png|gif|webp)(\?.*)?$/i.test(entry.url)) return entry.url;
  return '';
}

function normalizeMediaType(rawType: unknown): ApodMediaType {
  if (rawType === 'video') return 'video';
  if (rawType === 'iframe') return 'iframe';
  return 'image';
}

function normalizeApodPayload(raw: Record<string, unknown>, fallbackDate?: string): ApodEntry {
  const url = String(raw.url ?? '');
  const permalink = typeof raw.permalink === 'string' ? raw.permalink : url;
  const hdurl = typeof raw.hdurl === 'string' && raw.hdurl.length > 0 ? raw.hdurl : undefined;

  const cleanCredit = typeof raw.credit === 'string' ? stripHtmlTags(raw.credit) : undefined;
  const cleanCopyright =
    typeof raw.copyright === 'string' ? stripHtmlTags(raw.copyright) : cleanCredit;

  const rawExplanation =
    typeof raw.explanation === 'string'
      ? stripHtmlTags(raw.explanation)
          .replace(/^Explanation:\s*/i, '')
          .replace(/\s*Tomorrow's picture:.*$/i, '')
          .trim()
      : 'No telemetry description provided.';

  const rawDate = String(raw.date ?? fallbackDate ?? getTodayIsoDate()).slice(0, 10);

  return {
    date: rawDate,
    title: stripHtmlTags(String(raw.title ?? 'Untitled Celestial Observation')),
    explanation: rawExplanation,
    url,
    hdurl,
    permalink,
    media_type: normalizeMediaType(raw.media_type),
    copyright: cleanCopyright || undefined,
    credit: cleanCredit || undefined,
    alt: typeof raw.alt === 'string' ? stripHtmlTags(raw.alt) : undefined,
  };
}

function getFallbackEntry(requestedDate?: string, excludeDate?: string): ApodEntry {
  if (requestedDate) {
    const exact = archive.find((item) => item.date === requestedDate);
    if (exact) return exact;
  }

  const candidates = excludeDate ? archive.filter((item) => item.date !== excludeDate) : archive;
  const pool = candidates.length > 0 ? candidates : archive;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Fetches NASA APOD from science.nasa.gov/wp-json/wp/v2/apod-basic/{YYMMDD}/
 * (or the base endpoint when no specific date is passed).
 */
export async function fetchApodByDate(
  date?: string,
  signal?: AbortSignal,
): Promise<ApodFetchResult> {
  const slug = date ? toApodRouteSlug(date) : '';
  const endpoint = slug ? `${APOD_BASE_URL}/${slug}/` : `${APOD_BASE_URL}/`;
  const params = new URLSearchParams({ api_key: API_KEY });

  try {
    const response = await fetch(`${endpoint}?${params.toString()}`, { signal });
    if (!response.ok) {
      throw new Error(`NASA APOD HTTP ${response.status}`);
    }

    const rawJson = await response.json();
    const record = Array.isArray(rawJson) ? rawJson[0] : rawJson;
    if (!record || typeof record !== 'object') {
      throw new Error('Empty APOD payload');
    }

    return {
      entry: normalizeApodPayload(record as Record<string, unknown>, date),
      source: 'live',
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    const fallback = getFallbackEntry(date);
    return {
      entry: fallback,
      source: 'archive',
      notice: `Loaded verified archive observation (${fallback.date}).`,
    };
  }
}

export async function fetchRandomApod(
  currentDate?: string,
  signal?: AbortSignal,
): Promise<ApodFetchResult> {
  const randomDate = getRandomHistoricalDate(currentDate);
  return fetchApodByDate(randomDate, signal);
}
