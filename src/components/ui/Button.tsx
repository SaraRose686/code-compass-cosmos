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

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

import type { ButtonSize, ButtonVariant, Tone } from '../../types';

import styles from './Button.module.css';

interface BaseButtonProps {
  variant?: ButtonVariant;
  tone?: Tone;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export type ButtonAsButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

export type ButtonAsLinkProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    to: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    tone = 'aurora',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const toneClass = variant === 'ghost' ? '' : styles[tone];
  const combinedClassName =
    `${styles.button} ${styles[variant]} ${toneClass} ${styles[size]} ${className}`.trim();

  if (typeof props.to === 'string') {
    const { to, ...linkRest } = rest as Omit<ButtonAsLinkProps, keyof BaseButtonProps>;
    return (
      <Link to={to} className={combinedClassName} {...linkRest}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonRest } = rest as Omit<
    ButtonAsButtonProps,
    keyof BaseButtonProps
  >;

  return (
    <button type={type} className={combinedClassName} {...buttonRest}>
      {children}
    </button>
  );
}
