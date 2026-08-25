import styles from './MessageBar.module.css';

export type MessageSeverity = 'error' | 'warning' | 'info';

export interface MessageBarProps {
  severity: MessageSeverity;
  children: string;
}

const PREFIX: Record<MessageSeverity, string> = {
  error: 'Error',
  warning: 'Warning',
  info: 'Info',
};

/** Replaces the red message line the BMS maps rendered on row 23. */
export function MessageBar({ severity, children }: MessageBarProps) {
  return (
    <p
      className={`${styles.bar} ${styles[severity]}`}
      role={severity === 'error' ? 'alert' : 'status'}
    >
      <span className={styles.prefix}>{PREFIX[severity]}:</span>
      <span>{children}</span>
    </p>
  );
}
