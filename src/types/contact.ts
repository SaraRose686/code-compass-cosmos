/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  TypeScript interfaces and field types for the Subspace Comms
 *               contact form, validation errors, subject options, and external links.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldName = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

export interface SubjectOption {
  value: string;
  label: string;
}

export interface ExternalBeacon {
  code: string;
  label: string;
  url: string;
}
