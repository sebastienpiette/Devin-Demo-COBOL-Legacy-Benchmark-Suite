import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary';
}

export function Button({ variant = 'default', className, ...props }: ButtonProps) {
  const classes = [styles.button, variant === 'primary' ? styles.primary : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return <button className={classes} type={props.type ?? 'button'} {...props} />;
}
