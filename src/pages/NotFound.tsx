/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Fallback 404 route view rendered when a user navigates to an
 *               unmatched path.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { Button, Card, PageHeader } from '../components/ui';

export default function NotFound() {
  return (
    <section aria-label="Page not found">
      <PageHeader
        eyebrow="ERR // 404"
        eyebrowVariant="starlight"
        title="Sector Coordinates Uncharted"
        subtitle="The requested trajectory does not match any active module in this system."
      />
      <Card tone="nebula">
        <p style={{ marginBottom: '1rem' }}>
          Return to the Mission Deck to reorient your navigation telemetry.
        </p>
        <Button to="/" variant="primary" tone="aurora">
          Return to Core &rarr;
        </Button>
      </Card>
    </section>
  );
}
