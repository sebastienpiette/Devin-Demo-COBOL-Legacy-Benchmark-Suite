import type { ReactNode } from 'react';
import { FunctionKeyLegend } from './FunctionKeyLegend';
import type { FunctionKey } from './FunctionKeyLegend';
import { formatDate } from '../lib/format';
import { useSession } from '../session/useSession';
import styles from './AppShell.module.css';

const DEFAULT_KEYS: FunctionKey[] = [
  { keys: 'Enter', label: 'Submit' },
  { keys: 'Esc', label: 'Back / menu (PF3)' },
];

export interface AppShellProps {
  children: ReactNode;
  functionKeys?: FunctionKey[];
}

export function AppShell({ children, functionKeys = DEFAULT_KEYS }: AppShellProps) {
  const { userId, role, businessDate } = useSession();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <h1 className={styles.title}>Portfolio Management System</h1>
        <dl className={styles.session}>
          <div>
            <dt>User</dt>
            <dd>{userId}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{role}</dd>
          </div>
          <div>
            <dt>Business date</dt>
            <dd>{formatDate(businessDate)}</dd>
          </div>
        </dl>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <FunctionKeyLegend keys={functionKeys} />
      </footer>
    </div>
  );
}
