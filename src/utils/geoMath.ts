/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Pure geodesic and astronomical utility functions for Haversine
 *               distance, initial compass bearing, cardinal directions, and
 *               synodic lunar phase illumination.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { BearingTelemetry, Coordinates, LunarTelemetry } from '../types';

const EARTH_RADIUS_KM = 6371;
const KM_TO_MILES = 0.621371;

const CARDINAL_POINTS = [
  'N',
  'NNE',
  'NE',
  'ENE',
  'E',
  'ESE',
  'SE',
  'SSE',
  'S',
  'SSW',
  'SW',
  'WSW',
  'W',
  'WNW',
  'NW',
  'NNW',
] as const;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function toDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}

/**
 * Calculates great-circle distance and initial forward azimuth bearing
 * between an observer and a target coordinate pair.
 */
export function calculateBearingTelemetry(
  origin: Coordinates,
  target: Coordinates,
): BearingTelemetry {
  const lat1 = toRadians(origin.latitude);
  const lat2 = toRadians(target.latitude);
  const deltaLat = toRadians(target.latitude - origin.latitude);
  const deltaLon = toRadians(target.longitude - origin.longitude);

  // Haversine formula
  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
  const centralAngle = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distanceKm = Math.round(EARTH_RADIUS_KM * centralAngle);
  const distanceMiles = Math.round(distanceKm * KM_TO_MILES);

  // Initial forward azimuth bearing (0 - 360 degrees)
  const y = Math.sin(deltaLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);
  const rawBearing = toDegrees(Math.atan2(y, x));
  const bearingDegrees = Math.round((rawBearing + 360) % 360);

  const sectorIndex = Math.round(bearingDegrees / 22.5) % 16;
  const cardinalDirection = CARDINAL_POINTS[sectorIndex];

  return {
    distanceMiles,
    distanceKm,
    bearingDegrees,
    cardinalDirection,
  };
}

/**
 * Estimates current synodic lunar phase and illumination percentage from a Date.
 */
export function getLunarTelemetry(date: Date = new Date()): LunarTelemetry {
  const SYNODIC_MONTH = 29.53058867;
  // Known New Moon reference epoch: Jan 6, 2000 18:14 UTC
  const KNOWN_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSinceReference = (date.getTime() - KNOWN_NEW_MOON_MS) / (1000 * 60 * 60 * 24);
  const phaseFraction =
    (((daysSinceReference % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH) / SYNODIC_MONTH;

  const illuminationPercent = Math.round(((1 - Math.cos(2 * Math.PI * phaseFraction)) / 2) * 100);

  let phaseName;
  if (phaseFraction < 0.0625 || phaseFraction >= 0.9375) {
    phaseName = 'New Moon';
  } else if (phaseFraction < 0.1875) {
    phaseName = 'Waxing Crescent';
  } else if (phaseFraction < 0.3125) {
    phaseName = 'First Quarter';
  } else if (phaseFraction < 0.4375) {
    phaseName = 'Waxing Gibbous';
  } else if (phaseFraction < 0.5625) {
    phaseName = 'Full Moon';
  } else if (phaseFraction < 0.6875) {
    phaseName = 'Waning Gibbous';
  } else if (phaseFraction < 0.8125) {
    phaseName = 'Last Quarter';
  } else {
    phaseName = 'Waning Crescent';
  }

  let stargazingVerdict = 'Prime deep-sky window — minimal lunar glare.';
  if (illuminationPercent >= 70) {
    stargazingVerdict = 'Bright lunar wash — best for planets, double stars & clusters.';
  } else if (illuminationPercent >= 35) {
    stargazingVerdict = 'Moderate moonlight — observe faint nebulae after moonset.';
  }

  return {
    phaseName,
    illuminationPercent,
    stargazingVerdict,
  };
}

export function formatCoordinatePair(coords: Coordinates): string {
  const latDir = coords.latitude >= 0 ? 'N' : 'S';
  const lonDir = coords.longitude >= 0 ? 'E' : 'W';
  return `${Math.abs(coords.latitude).toFixed(4)}° ${latDir}, ${Math.abs(coords.longitude).toFixed(4)}° ${lonDir}`;
}
