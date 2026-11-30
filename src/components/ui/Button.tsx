import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { Tone } from './Badge';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md';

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
