/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces for the Cosmos Vault NASA APOD explorer
 *               aligned with NASA's updated science.nasa.gov apod-basic API.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

export type ApodMediaType = 'image' | 'video' | 'iframe';
export type TelemetrySource = 'live' | 'archive';

export interface ApodEntry {
  date: string;
  title: string;
  explanation: string;
  /** In apod-basic v2, url matches the NASA APOD post permalink (or video URL). */
  url: string;
  /** Direct high-resolution image file URL when media_type is "image". */
  hdurl?: string;
  permalink?: string;
  media_type: ApodMediaType;
  copyright?: string;
  credit?: string;
  alt?: string;
}

export interface FeaturedApodPreset {
  date: string;
  label: string;
  tag: string;
}

export interface CosmosContent {
  featuredDates: FeaturedApodPreset[];
  archiveEntries: ApodEntry[];
}
