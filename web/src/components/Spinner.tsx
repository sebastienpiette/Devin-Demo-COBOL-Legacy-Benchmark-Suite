import styles from './Spinner.module.css';

export interface SpinnerProps {
  label?: string;
}

export function Spinner({ label = 'Loading' }: SpinnerProps) {
  return (
    <span className={styles.spinner} role="status">
      <span aria-hidden="true" className={styles.dot} />
      {label}
    </span>
  );
}
