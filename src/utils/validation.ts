/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Pure client-side validation logic for the Subspace Comms contact
 *               form, checking callsign length, email format, subject selection,
 *               and message length.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ContactFormErrors, ContactFormValues } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name or callsign (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter a return email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., explorer@cosmos.edu).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please select a transmission channel.';
  }

  if (values.message.trim().length < 15) {
    errors.message = 'Please enter a message of at least 15 characters.';
  }

  return errors;
}
