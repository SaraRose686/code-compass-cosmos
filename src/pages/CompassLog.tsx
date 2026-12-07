/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Dark-Sky Compass Finder integrating HTML5 Geolocation, quick-select
 *               observer presets, manual coordinate entry, localStorage waypoint
 *               persistence, and geodesic bearing telemetry.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useEffect, useMemo, useState, type SubmitEvent } from 'react';

import type { CompassContent, ObserverLocation, PageHeadersMap, SanctuaryFilterId } from '../types';

import { CompassDial, SanctuaryCard } from '../components/compass';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import compassData from '../data/compass.json';
import pageHeadersData from '../data/pageHeaders.json';
import { calculateBearingTelemetry, getLunarTelemetry } from '../utils/geoMath';

import styles from './CompassLog.module.css';

const pageHeaders = pageHeadersData as PageHeadersMap;
const header = pageHeaders.compass;
const content = compassData as CompassContent;

const STORAGE_OBSERVER_KEY = 'ccc_compass_observer_v1';

const DEFAULT_OBSERVER: ObserverLocation = {
  label: content.presets[0].label,
  latitude: content.presets[0].latitude,
  longitude: content.presets[0].longitude,
  source: 'preset',
};

const SLOT_CLASS_BY_INDEX: string[] = [
  styles.slotA,
  styles.slotB,
  styles.slotC,
  styles.slotD,
  styles.slotE,
  styles.slotF,
  styles.slotG,
  styles.slotH,
];

function loadInitialObserver(): ObserverLocation {
  try {
    const raw = localStorage.getItem(STORAGE_OBSERVER_KEY);
    if (!raw) return DEFAULT_OBSERVER;
    const parsed = JSON.parse(raw) as ObserverLocation;
    if (typeof parsed.latitude === 'number' && typeof parsed.longitude === 'number') {
      return parsed;
    }
  } catch {
    // Fallback to default preset
  }
  return DEFAULT_OBSERVER;
}

export default function CompassLog() {
  const [observer, setObserver] = useState<ObserverLocation>(loadInitialObserver);
  const [latInput, setLatInput] = useState<string>(observer.latitude.toString());
  const [lonInput, setLonInput] = useState<string>(observer.longitude.toString());
  const [geoStatus, setGeoStatus] = useState<string>(
    `Active origin: ${observer.label} (${observer.source.toUpperCase()}).`,
  );
  const [geoLoading, setGeoLoading] = useState<boolean>(false);

  const [lockedSanctuaryId, setLockedSanctuaryId] = useState<string>(content.sanctuaries[0].id);
  const [activeFilter, setActiveFilter] = useState<SanctuaryFilterId>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_OBSERVER_KEY, JSON.stringify(observer));
    } catch {
      // Ignore storage quota errors
    }
  }, [observer]);

  const lunarTelemetry = useMemo(() => getLunarTelemetry(), []);

  // Compute live distance & bearing for every sanctuary and sort nearest-first
  const enrichedSanctuaries = useMemo(() => {
    return content.sanctuaries
      .map((sanctuary) => ({
        sanctuary,
        telemetry: calculateBearingTelemetry(observer, sanctuary),
      }))
      .sort((a, b) => a.telemetry.distanceMiles - b.telemetry.distanceMiles);
  }, [observer]);

  const visibleSanctuaries = useMemo(() => {
    return enrichedSanctuaries.filter(({ sanctuary }) => {
      if (activeFilter === 'pristine') return sanctuary.bortleClass <= 2;
      if (activeFilter === 'rural') return sanctuary.bortleClass >= 3;
      return true;
    });
  }, [enrichedSanctuaries, activeFilter]);

  const lockedEntry =
    enrichedSanctuaries.find((entry) => entry.sanctuary.id === lockedSanctuaryId) ??
    enrichedSanctuaries[0];

  const handleRequestGps = () => {
    if (!('geolocation' in navigator)) {
      setGeoStatus('HTML5 Geolocation is unavailable in this browser. Choose a preset below.');
      return;
    }

    setGeoLoading(true);
    setGeoStatus('Acquiring GPS satellite lock...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextLat = Number(position.coords.latitude.toFixed(4));
        const nextLon = Number(position.coords.longitude.toFixed(4));
        setObserver({
          label: 'Live GPS Coordinates',
          latitude: nextLat,
          longitude: nextLon,
          source: 'gps',
        });
        setLatInput(nextLat.toString());
        setLonInput(nextLon.toString());
        setGeoLoading(false);
        setGeoStatus('GPS lock acquired — distances and bearings recalculated.');
      },
      (error) => {
        setGeoLoading(false);
        setGeoStatus(
          `GPS permission declined or unavailable (${error.message}). Select a quick preset or enter coordinates manually.`,
        );
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
    );
  };

  const handleSelectPreset = (presetId: string) => {
    const found = content.presets.find((p) => p.id === presetId);
    if (!found) return;
    setObserver({
      label: found.label,
      latitude: found.latitude,
      longitude: found.longitude,
      source: 'preset',
    });
    setLatInput(found.latitude.toString());
    setLonInput(found.longitude.toString());
    setGeoStatus(`Origin calibrated to ${found.label} (${found.region}).`);
  };

  const handleManualSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedLat = Number.parseFloat(latInput);
    const parsedLon = Number.parseFloat(lonInput);

    if (
      Number.isNaN(parsedLat) ||
      Number.isNaN(parsedLon) ||
      parsedLat < -90 ||
      parsedLat > 90 ||
      parsedLon < -180 ||
      parsedLon > 180
    ) {
      setGeoStatus('Enter valid coordinates: Latitude (-90 to 90) and Longitude (-180 to 180).');
      return;
    }

    const roundedLat = Number(parsedLat.toFixed(4));
    const roundedLon = Number(parsedLon.toFixed(4));

    setObserver({
      label: 'Custom Coordinates',
      latitude: roundedLat,
      longitude: roundedLon,
      source: 'manual',
    });
    setGeoStatus(`Manual coordinates locked (${roundedLat}°, ${roundedLon}°).`);
  };

  const countForFilter = (filterId: SanctuaryFilterId) => {
    if (filterId === 'pristine') {
      return enrichedSanctuaries.filter((e) => e.sanctuary.bortleClass <= 2).length;
    }
    if (filterId === 'rural') {
      return enrichedSanctuaries.filter((e) => e.sanctuary.bortleClass >= 3).length;
    }
    return enrichedSanctuaries.length;
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={header.eyebrow}
        eyebrowVariant={header.eyebrowVariant}
        title={header.title}
        subtitle={header.subtitle}
      />

      {/* Section 1: Observer Telemetry Controls + Live SVG Compass Dial */}
      <section className={styles.consoleGrid} aria-labelledby="observer-console-heading">
        <div className={styles.controlsSlot}>
          <Card as="div" tone="celestial" drift="down" className={styles.controlsCard}>
            <div className={styles.cardTopRow}>
              <Badge variant="celestial">HTML5 GEOLOCATION // ORIGIN CALIBRATION</Badge>
              <span className={styles.monoTag}>PERSISTED // LOCALSTORAGE</span>
            </div>

            <h2 id="observer-console-heading" className={styles.controlsTitle}>
              Observer Coordinates &amp; Sky Calibration
            </h2>

            <p className={styles.controlsDesc}>
              Acquire your browser&apos;s live GPS coordinates or select a regional launch hub to
              compute great-circle distances and forward compass bearings to certified dark-sky
              parks.
            </p>

            <div className={styles.gpsActionRow}>
              <Button
                variant="primary"
                tone="aurora"
                onClick={handleRequestGps}
                disabled={geoLoading}
              >
                {geoLoading ? 'Acquiring GPS Signal...' : 'Use My Live GPS Location'}
              </Button>
            </div>

            <p className={styles.statusBanner} role="status" aria-live="polite">
              {geoStatus}
            </p>

            {/* Quick-Select City Presets */}
            <div className={styles.presetBlock}>
              <span className={styles.fieldGroupLabel}>Quick-Select Observer Hubs</span>
              <div className={styles.presetRow}>
                {content.presets.map((preset) => {
                  const isActive = observer.source === 'preset' && observer.label === preset.label;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`${styles.presetPill} ${
                        isActive ? styles.presetPillActive : ''
                      }`.trim()}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Manual Lat / Lon Form */}
            <form className={styles.manualForm} onSubmit={handleManualSubmit} noValidate>
              <div className={styles.coordInputs}>
                <div className={styles.inputField}>
                  <label htmlFor="observer-lat" className={styles.inputLabel}>
                    Latitude (&deg;N / &deg;S)
                  </label>
                  <input
                    id="observer-lat"
                    type="number"
                    step="any"
                    min="-90"
                    max="90"
                    value={latInput}
                    onChange={(e) => setLatInput(e.target.value)}
                    className={styles.textInput}
                  />
                </div>

                <div className={styles.inputField}>
                  <label htmlFor="observer-lon" className={styles.inputLabel}>
                    Longitude (&deg;E / &deg;W)
                  </label>
                  <input
                    id="observer-lon"
                    type="number"
                    step="any"
                    min="-180"
                    max="180"
                    value={lonInput}
                    onChange={(e) => setLonInput(e.target.value)}
                    className={styles.textInput}
                  />
                </div>
              </div>

              <Button type="submit" variant="secondary" tone="celestial" size="sm">
                Update Coordinates
              </Button>
            </form>
          </Card>
        </div>

        <CompassDial
          observer={observer}
          target={lockedEntry.sanctuary}
          telemetry={lockedEntry.telemetry}
          lunar={lunarTelemetry}
          className={styles.dialSlot}
        />
      </section>

      {/* Section 2: Bortle Scale Filter + Staggered Sanctuary Directory */}
      <section className={styles.directorySection} aria-labelledby="sanctuary-directory-heading">
        <div className={styles.hudRow}>
          <Card as="div" tone="starlight" className={styles.hudPod}>
            <div className={styles.hudTop}>
              <div>
                <Badge variant="starlight">WAYPOINT DIRECTORY // SORTED BY DISTANCE</Badge>
                <h2 id="sanctuary-directory-heading" className={styles.hudTitle}>
                  Dark-Sky Sanctuaries &amp; Bortle Scale Index
                </h2>
              </div>

              <p className={styles.telemetryCount} aria-live="polite">
                SHOWING {visibleSanctuaries.length} OF {enrichedSanctuaries.length} SITES
              </p>
            </div>

            <div className={styles.filterGroup} role="group" aria-label="Filter dark-sky sites">
              {content.filters.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`${styles.filterPill} ${
                      isSelected ? styles.filterPillActive : ''
                    }`.trim()}
                  >
                    <span className={styles.filterCode}>{filter.code}</span>
                    <span>{filter.label}</span>
                    <span className={styles.filterCount}>({countForFilter(filter.id)})</span>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {visibleSanctuaries.length === 0 ? (
          <Card as="div" tone="nebula">
            <p style={{ margin: '0 0 1rem' }}>
              No saved dark-sky waypoints yet. Star any sanctuary card to pin it to your local
              observing list.
            </p>
            <Button variant="secondary" tone="starlight" onClick={() => setActiveFilter('all')}>
              View All Sanctuaries
            </Button>
          </Card>
        ) : (
          <div className={styles.sanctuaryGrid}>
            {visibleSanctuaries.map(({ sanctuary, telemetry }, index) => (
              <SanctuaryCard
                key={sanctuary.id}
                sanctuary={sanctuary}
                telemetry={telemetry}
                isLocked={sanctuary.id === lockedEntry.sanctuary.id}
                onLockTarget={setLockedSanctuaryId}
                className={`${styles.sanctuarySlot} ${
                  SLOT_CLASS_BY_INDEX[index % SLOT_CLASS_BY_INDEX.length]
                }`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
