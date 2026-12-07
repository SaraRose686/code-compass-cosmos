/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Subspace Comms page featuring an accessible, real-time validated
 *               contact form paired with live signal readiness diagnostics and
 *               direct links.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import { useState, type ChangeEvent, type SubmitEvent } from 'react';

import type { PageHeadersMap } from '../types';

import { Badge, Button, Card, PageHeader } from '../components/ui';
import pageHeadersData from '../data/pageHeaders.json';

import styles from './Contact.module.css';

const pageHeaders = pageHeadersData as PageHeadersMap;
const header = pageHeaders.contact;

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof ContactFormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: 'Portfolio Inquiry',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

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

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const errors = validateFields(values);
  const isFormValid = Object.keys(errors).length === 0;

  // Live readiness flags for the Signal Diagnostics HUD pod
  const checks = [
    { id: 'name', label: 'Callsign (Name)', ready: !errors.name },
    { id: 'email', label: 'Return Frequency (Email)', ready: !errors.email },
    { id: 'subject', label: 'Channel (Subject)', ready: !errors.subject },
    { id: 'message', label: 'Payload (15+ chars)', ready: !errors.message },
  ];

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Mark all fields touched so any remaining validation errors display
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

    if (!isFormValid) {
      return;
    }

    setSubmittedData({ ...values });
    setValues(INITIAL_VALUES);
    setTouched({});
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues(INITIAL_VALUES);
    setTouched({});
  };

  return (
    <div className={styles.page}>
      <PageHeader
        eyebrow={header.eyebrow}
        eyebrowVariant={header.eyebrowVariant}
        title={header.title}
        subtitle={header.subtitle}
      />

      <div className={styles.grid}>
        {/* Primary Off-Center Semantic Form Pod (Cols 2–8 on desktop) */}
        <section className={styles.formSlot} aria-labelledby="comms-form-heading">
          <Card tone="nebula" className={styles.formCard}>
            <div className={styles.podHeader}>
              <Badge variant="nebula">TRANSMISSION TERMINAL</Badge>
              <span className={styles.podMeta}>ENC // TLS-READY</span>
            </div>

            <h2 id="comms-form-heading" className={styles.podTitle}>
              Compose Message
            </h2>

            {submittedData ? (
              <div className={styles.successBox} role="status" aria-live="polite">
                <div className={styles.successHeader}>
                  <Badge variant="aurora">✓ SIGNAL TRANSMITTED</Badge>
                  <span className={styles.podMeta}>ACK // 200 OK</span>
                </div>
                <h3 className={styles.successTitle}>Thank you, {submittedData.name.trim()}!</h3>
                <p className={styles.successText}>
                  Your <strong>{submittedData.subject}</strong> transmission has been logged with
                  return frequency <code>{submittedData.email.trim()}</code>.
                </p>
                <blockquote className={styles.payloadPreview}>
                  &ldquo;{submittedData.message.trim()}&rdquo;
                </blockquote>
                <Button variant="secondary" tone="aurora" size="sm" onClick={handleReset}>
                  Send Another Transmission
                </Button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {/* Field 1: Name */}
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name / Callsign <span className={styles.required}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur('name')}
                    aria-required="true"
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={
                      touched.name && errors.name ? 'contact-name-error' : undefined
                    }
                    className={`${styles.input} ${touched.name && errors.name ? styles.inputError : ''}`}
                  />
                  {touched.name && errors.name && (
                    <span id="contact-name-error" role="alert" className={styles.errorText}>
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Field 2: Email */}
                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Return Email <span className={styles.required}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="explorer@cosmos.edu"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    aria-required="true"
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={
                      touched.email && errors.email ? 'contact-email-error' : undefined
                    }
                    className={`${styles.input} ${touched.email && errors.email ? styles.inputError : ''}`}
                  />
                  {touched.email && errors.email && (
                    <span id="contact-email-error" role="alert" className={styles.errorText}>
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Field 3: Subject */}
                <div className={styles.field}>
                  <label htmlFor="contact-subject" className={styles.label}>
                    Transmission Channel <span className={styles.required}>*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={() => handleBlur('subject')}
                    aria-required="true"
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={
                      touched.subject && errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={styles.input}
                  >
                    <option value="Portfolio Inquiry">Portfolio / Engineering Opportunity</option>
                    <option value="CS601 Coursework Feedback">
                      BU MET CS601 Coursework Feedback
                    </option>
                    <option value="Astronomy & Dark-Sky Chat">
                      Astronomy &amp; Dark-Sky Stargazing
                    </option>
                    <option value="General Transmission">General Transmission</option>
                  </select>
                  {touched.subject && errors.subject && (
                    <span id="contact-subject-error" role="alert" className={styles.errorText}>
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Field 4: Message */}
                <div className={styles.field}>
                  <div className={styles.labelRow}>
                    <label htmlFor="contact-message" className={styles.label}>
                      Message Payload <span className={styles.required}>*</span>
                    </label>
                    <span className={styles.charCount} aria-live="polite">
                      {values.message.trim().length} / 15 min chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share your message, feedback, or coordinates..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    aria-required="true"
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      touched.message && errors.message ? 'contact-message-error' : undefined
                    }
                    className={`${styles.input} ${styles.textarea} ${
                      touched.message && errors.message ? styles.inputError : ''
                    }`}
                  />
                  {touched.message && errors.message && (
                    <span id="contact-message-error" role="alert" className={styles.errorText}>
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className={styles.submitRow}>
                  <Button type="submit" variant="primary" tone="aurora">
                    Transmit Signal →
                  </Button>
                  <span className={styles.hintText}>All fields marked * are required.</span>
                </div>
              </form>
            )}
          </Card>
        </section>

        {/* Top-Right Pod: Real-Time Signal Validator (Cols 9–14) */}
        <aside className={styles.statusSlot} aria-labelledby="signal-status-heading">
          <Card tone="aurora" drift="up" floating floatPhase={1}>
            <div className={styles.podHeader}>
              <Badge variant="aurora">LIVE DIAGNOSTICS</Badge>
              <span className={styles.podMeta}>
                {checks.filter((c) => c.ready).length} / {checks.length} READY
              </span>
            </div>

            <h2 id="signal-status-heading" className={styles.sideTitle}>
              Signal Readiness
            </h2>

            <ul className={styles.checkList}>
              {checks.map((check) => (
                <li
                  key={check.id}
                  className={`${styles.checkItem} ${check.ready ? styles.checkReady : ''}`}
                >
                  <span className={styles.checkMark} aria-hidden="true">
                    {check.ready ? '✓' : '○'}
                  </span>
                  <span>{check.label}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>

        {/* Bottom-Right Staggered Pod: Direct Links & Location (Cols 9–13) */}
        <aside className={styles.linksSlot} aria-labelledby="direct-links-heading">
          <Card tone="celestial" drift="down" floating floatPhase={2}>
            <div className={styles.podHeader}>
              <Badge variant="celestial">DIRECT CHANNELS</Badge>
              <span className={styles.podMeta}>38&deg;32&prime;N // 121&deg;14&prime;W</span>
            </div>

            <h2 id="direct-links-heading" className={styles.sideTitle}>
              External Beacons
            </h2>

            <p className={styles.sideDesc}>
              Prefer asynchronous code review or professional networking? Connect directly through
              these verified endpoints:
            </p>

            <ul className={styles.beaconList}>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.beaconLink}
                >
                  <span className={styles.beaconCode}>GH //</span>
                  <span>GitHub Repository &amp; Source</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.beaconLink}
                >
                  <span className={styles.beaconCode}>IN //</span>
                  <span>LinkedIn Engineering Profile</span>
                </a>
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
