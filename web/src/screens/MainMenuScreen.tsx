import { useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { MessageBar } from '../components/MessageBar';
import { PageHeader } from '../components/PageHeader';
import { INVALID_OPTION_MESSAGE, MENU_OPTIONS, resolveMenuOption } from '../menu/options';
import styles from './MainMenuScreen.module.css';

export function MainMenuScreen() {
  const navigate = useNavigate();
  const [option, setOption] = useState('');
  const [error, setError] = useState('');
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const match = resolveMenuOption(option);
    if (!match) {
      setError(INVALID_OPTION_MESSAGE);
      return;
    }
    setError('');
    navigate(match.path);
  }

  function moveFocus(index: number, delta: number) {
    const next = (index + delta + MENU_OPTIONS.length) % MENU_OPTIONS.length;
    optionRefs.current[next]?.focus();
  }

  function onOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveFocus(index, 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveFocus(index, -1);
    }
  }

  return (
    <div className={styles.layout}>
      <PageHeader
        description="Select an option to continue. Type its number and press Enter, or choose it directly."
        title="Main Menu"
      />

      {error ? <MessageBar severity="error">{error}</MessageBar> : null}

      <ul className={styles.options}>
        {MENU_OPTIONS.map((menuOption, index) => (
          <li key={menuOption.code}>
            <button
              className={styles.option}
              onClick={() => navigate(menuOption.path)}
              onKeyDown={(event) => onOptionKeyDown(event, index)}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              type="button"
            >
              <span aria-hidden="true" className={styles.code}>
                {menuOption.code}
              </span>
              <span>
                <span className={styles.label}>
                  Option {menuOption.code} — {menuOption.label}
                </span>
                <p className={styles.detail}>{menuOption.detail}</p>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <form className={styles.form} onSubmit={submit}>
        <Field
          className={styles.optionInput}
          error={error || undefined}
          hint="Legacy one-character option field"
          inputMode="numeric"
          label="Select Option"
          maxLength={1}
          name="option"
          onChange={(event) => {
            setOption(event.target.value);
            setError('');
          }}
          value={option}
        />
        <Button type="submit" variant="primary">
          Enter
        </Button>
      </form>
    </div>
  );
}
