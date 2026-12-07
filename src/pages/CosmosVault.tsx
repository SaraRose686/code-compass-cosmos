/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Cosmos Vault page integrating NASA's Astronomy Picture of the Day
 *               API with date selection, random deep-sky discovery, curated JWST/Hubble
 *               milestones, and localStorage persistent favorites.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useEffect, useState, type SubmitEvent } from 'react';

import type { ApodEntry, CosmosContent, PageHeadersMap, TelemetrySource } from '../types';
import type { CardDrift, FloatPhase, Tone } from '../types/ui';

import { ApodSpotlight, SavedApodCard } from '../components/cosmos';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import cosmosData from '../data/cosmos.json';
import pageHeadersData from '../data/pageHeaders.json';
import { fetchApodByDate, fetchRandomApod, getTodayIsoDate } from '../utils/nasaApod';

import styles from './CosmosVault.module.css';

const pageHeaders = pageHeadersData as PageHeadersMap;
const header = pageHeaders.cosmos;
const content = cosmosData as CosmosContent;

const STORAGE_VAULT_KEY = 'ccc_cosmos_saved_vault_v2';
const APOD_MIN_DATE = '1995-06-16';

const TONES: Tone[] = ['nebula', 'celestial', 'aurora', 'starlight'];
const DRIFTS: CardDrift[] = ['up', 'down', 'none', 'up'];
const SLOT_CLASSES = [
  styles.slotA,
  styles.slotB,
  styles.slotC,
  styles.slotD,
  styles.slotE,
  styles.slotF,
  styles.slotG,
  styles.slotH,
  styles.slotI,
];

function loadSavedVault(): ApodEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_VAULT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function CosmosVault() {
  const todayIso = getTodayIsoDate();

  const [currentEntry, setCurrentEntry] = useState<ApodEntry>(content.archiveEntries[0]);
  const [telemetrySource, setTelemetrySource] = useState<TelemetrySource>('archive');
  const [statusNotice, setStatusNotice] = useState<string>('Synchronizing with NASA APOD feed...');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [dateInput, setDateInput] = useState<string>(todayIso);

  const [savedEntries, setSavedEntries] = useState<ApodEntry[]>(loadSavedVault);

  // Persist favorites in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VAULT_KEY, JSON.stringify(savedEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedEntries]);

  // Initial fetch of latest APOD on mount
  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialApod() {
      setIsLoading(true);
      try {
        const result = await fetchApodByDate(undefined, controller.signal);
        setCurrentEntry(result.entry);
        setDateInput(result.entry.date);
        setTelemetrySource(result.source);
        setStatusNotice(result.notice ?? `Telemetry locked: NASA APOD for ${result.entry.date}.`);
      } catch (err) {
        if (!(err instanceof DOMException && err.name === 'AbortError')) {
          setStatusNotice('Unable to reach NASA APOD; displaying cached archive observation.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    void loadInitialApod();
    return () => controller.abort();
  }, []);

  const handleLoadDate = async (targetDate?: string) => {
    setIsLoading(true);
    setStatusNotice(
      targetDate ? `Requesting NASA APOD for ${targetDate}...` : 'Fetching latest APOD...',
    );

    const result = await fetchApodByDate(targetDate);
    setCurrentEntry(result.entry);
    setDateInput(result.entry.date);
    setTelemetrySource(result.source);
    setStatusNotice(result.notice ?? `Telemetry locked: NASA APOD for ${result.entry.date}.`);
    setIsLoading(false);
  };

  const handleDateSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!dateInput) return;
    void handleLoadDate(dateInput);
  };

  const handleRandomDiscovery = async () => {
    setIsLoading(true);
    setStatusNotice('Scanning NASA archive for a random deep-sky observation...');

    const result = await fetchRandomApod(currentEntry.date);
    setCurrentEntry(result.entry);
    setDateInput(result.entry.date);
    setTelemetrySource(result.source);
    setStatusNotice(result.notice ?? `Random observation acquired (${result.entry.date}).`);
    setIsLoading(false);
  };

  const handleToggleSave = (entry: ApodEntry) => {
    setSavedEntries((prev) => {
      const exists = prev.some((item) => item.date === entry.date);
      if (exists) {
        return prev.filter((item) => item.date !== entry.date);
      }
      return [entry, ...prev];
    });
  };

  const handleRemoveSaved = (date: string) => {
    setSavedEntries((prev) => prev.filter((item) => item.date !== date));
  };

  const handleInspectSaved = (entry: ApodEntry) => {
    setCurrentEntry(entry);
    setDateInput(entry.date);
    setTelemetrySource('archive');
    setStatusNotice(`Loaded saved observation from ${entry.date}.`);
  };

  const isCurrentSaved = savedEntries.some((item) => item.date === currentEntry.date);

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={header.eyebrow}
        eyebrowVariant={header.eyebrowVariant}
        title={header.title}
        subtitle={header.subtitle}
      />

      {/* Section 1: Telemetry Discovery Controls + Primary APOD Spotlight */}
      <section className={styles.explorerGrid} aria-labelledby="apod-controls-heading">
        <div className={styles.controlsSlot}>
          <Card as="div" tone="celestial" drift="down" className={styles.controlsCard}>
            <div className={styles.cardTopRow}>
              <Badge variant="celestial">NASA APOD // TELEMETRY</Badge>
              <span className={styles.monoTag}>ARCHIVE SINCE 1995</span>
            </div>

            <h2 id="apod-controls-heading" className={styles.controlsTitle}>
              Temporal &amp; Random Sky Explorer
            </h2>

            <p className={styles.controlsDesc}>
              Query any date from NASA&apos;s Astronomy Picture of the Day archive, trigger a random
              deep-space jump, or inspect landmark Webb and Hubble captures.
            </p>

            {/* Primary Discovery Buttons */}
            <div className={styles.buttonRow}>
              <Button
                variant="primary"
                tone="aurora"
                onClick={handleRandomDiscovery}
                disabled={isLoading}
              >
                {isLoading ? 'Scanning Cosmos...' : 'Random Deep-Sky Jump'}
              </Button>

              <Button
                variant="secondary"
                tone="celestial"
                onClick={() => handleLoadDate(undefined)}
                disabled={isLoading}
              >
                Latest APOD
              </Button>
            </div>

            <p className={styles.statusBanner} role="status" aria-live="polite">
              {statusNotice}
            </p>

            {/* Date Picker Form */}
            <form className={styles.dateForm} onSubmit={handleDateSubmit}>
              <label htmlFor="apod-date-picker" className={styles.inputLabel}>
                Select Observation Date (1995-06-16 to Today)
              </label>
              <div className={styles.dateInputRow}>
                <input
                  id="apod-date-picker"
                  type="date"
                  min={APOD_MIN_DATE}
                  max={todayIso}
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className={styles.dateInput}
                />
                <Button type="submit" variant="secondary" tone="starlight" disabled={isLoading}>
                  Load Date
                </Button>
              </div>
            </form>

            {/* Featured Landmark Presets */}
            <div className={styles.presetBlock}>
              <span className={styles.inputLabel}>Landmark Telescope Captures</span>
              <div className={styles.presetRow}>
                {content.featuredDates.map((preset) => {
                  const isActive = currentEntry.date === preset.date;
                  return (
                    <button
                      key={preset.date}
                      type="button"
                      aria-pressed={isActive}
                      disabled={isLoading}
                      onClick={() => handleLoadDate(preset.date)}
                      className={`${styles.presetPill} ${
                        isActive ? styles.presetPillActive : ''
                      }`.trim()}
                    >
                      <span className={styles.presetCode}>{preset.tag}</span>
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        <ApodSpotlight
          entry={currentEntry}
          source={telemetrySource}
          isLoading={isLoading}
          isSaved={isCurrentSaved}
          onToggleSave={handleToggleSave}
          className={styles.spotlightSlot}
        />
      </section>

      {/* Section 2: Persistent localStorage Saved Vault */}
      <section className={styles.vaultSection} aria-labelledby="saved-vault-heading">
        <div className={styles.hudRow}>
          <Card as="div" tone="starlight" className={styles.hudPod}>
            <div className={styles.hudTop}>
              <div>
                <Badge variant="starlight">LOCALSTORAGE // PERSISTENT COLLECTION</Badge>
                <h2 id="saved-vault-heading" className={styles.hudTitle}>
                  Saved Celestial Observations
                </h2>
              </div>

              <p className={styles.vaultCount} aria-live="polite">
                {savedEntries.length} {savedEntries.length === 1 ? 'ENTRY' : 'ENTRIES'} ARCHIVED
              </p>
            </div>
          </Card>
        </div>

        {savedEntries.length === 0 ? (
          <Card as="div" tone="nebula">
            <p style={{ margin: 0 }}>
              Your personal Cosmos Vault is currently empty. Click{' '}
              <strong>&ldquo;☆ Save to Vault&rdquo;</strong> on any APOD observation above to pin it
              here across sessions.
            </p>
          </Card>
        ) : (
          <div className={styles.savedGrid}>
            {savedEntries.map((entry, index) => (
              <SavedApodCard
                key={entry.date}
                entry={entry}
                isActive={entry.date === currentEntry.date}
                tone={TONES[index % TONES.length]}
                drift={DRIFTS[index % DRIFTS.length]}
                floatPhase={(index % 4) as FloatPhase}
                onSelect={handleInspectSaved}
                onRemove={handleRemoveSaved}
                className={`${styles.savedSlot} ${SLOT_CLASSES[index % SLOT_CLASSES.length]}`}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
