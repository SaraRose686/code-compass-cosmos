/**
 * Course:       CS 601 - Front-End Web Development
 * Assignment:   Term Project - Code, Compass, Cosmos Portfolio
 * Author:       Sara Orion
 * Description:  Accessible button primitive decoupling structural variant
 *               (primary, secondary, ghost) from thematic jewel tone.
 *
 * AI Disclosure & Attribution:
 * Architectural direction, visual design tokens, wireframe layouts, and content
 * specifications authored by Sara Orion. Initial TypeScript scaffolding, CSS Grid
 * module boilerplate, and accessibility attribute patterns generated with
 * assistance from Google Gemini.
 */

import type { ButtonHTMLAttributes, ReactNode } from 'react';

import type { ButtonSize, ButtonVariant, Tone } from '../../types';

import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  tone?: Tone;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  tone = 'aurora',
  size = 'md',
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const toneClass = variant === 'ghost' ? '' : styles[tone];

  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${toneClass} ${styles[size]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
