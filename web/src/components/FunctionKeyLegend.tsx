import styles from './FunctionKeyLegend.module.css';

export interface FunctionKey {
  keys: string;
  label: string;
}

export interface FunctionKeyLegendProps {
  keys: FunctionKey[];
}

/** Web equivalent of the PF-key line the BMS maps rendered on row 22. */
export function FunctionKeyLegend({ keys }: FunctionKeyLegendProps) {
  return (
    <ul className={styles.legend}>
      {keys.map((entry) => (
        <li className={styles.item} key={entry.keys}>
          <kbd className={styles.key}>{entry.keys}</kbd>
          <span>{entry.label}</span>
        </li>
      ))}
    </ul>
  );
}
