import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { INVALID_OPTION_MESSAGE } from '../menu/options';
import { renderApp } from '../test/renderApp';

async function typeOptionAndSubmit(user: ReturnType<typeof renderApp>['user'], value: string) {
  await user.type(screen.getByLabelText('Select Option'), value);
  await user.click(screen.getByRole('button', { name: 'Enter' }));
}

describe('main menu', () => {
  it('renders the three legacy options', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: 'Main Menu' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Option 1 — Portfolio Position Inquiry/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Option 2 — Transaction History/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Option 3 — Exit/ })).toBeInTheDocument();
  });

  it('dispatches option 1 to the position inquiry screen when typed', async () => {
    const { user } = renderApp();

    await typeOptionAndSubmit(user, '1');

    expect(screen.getByRole('heading', { name: 'Portfolio Position Inquiry' })).toBeInTheDocument();
  });

  it('dispatches option 2 to the transaction history screen when typed', async () => {
    const { user } = renderApp();

    await typeOptionAndSubmit(user, '2');

    expect(screen.getByRole('heading', { name: 'Transaction History' })).toBeInTheDocument();
  });

  it('dispatches option 3 to the session ended screen when typed', async () => {
    const { user } = renderApp();

    await typeOptionAndSubmit(user, '3');

    expect(screen.getByRole('heading', { name: 'Session Ended' })).toBeInTheDocument();
  });

  it('dispatches on click', async () => {
    const { user } = renderApp();

    await user.click(screen.getByRole('button', { name: /Option 2 — Transaction History/ }));

    expect(screen.getByRole('heading', { name: 'Transaction History' })).toBeInTheDocument();
  });

  it('shows an error and stays on the menu for an invalid option', async () => {
    const { user } = renderApp();

    await typeOptionAndSubmit(user, '9');

    expect(screen.getByRole('alert')).toHaveTextContent(INVALID_OPTION_MESSAGE);
    expect(screen.getByRole('heading', { name: 'Main Menu' })).toBeInTheDocument();
  });

  it('shows an error when no option is entered', async () => {
    const { user } = renderApp();

    await user.click(screen.getByRole('button', { name: 'Enter' }));

    expect(screen.getByRole('alert')).toHaveTextContent(INVALID_OPTION_MESSAGE);
  });

  it('clears the error once the option is edited', async () => {
    const { user } = renderApp();

    await typeOptionAndSubmit(user, '9');
    await user.clear(screen.getByLabelText('Select Option'));

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('moves focus between options with the arrow keys', async () => {
    const { user } = renderApp();
    const first = screen.getByRole('button', { name: /Option 1 — Portfolio Position Inquiry/ });

    first.focus();
    await user.keyboard('{ArrowDown}');

    expect(screen.getByRole('button', { name: /Option 2 — Transaction History/ })).toHaveFocus();

    await user.keyboard('{ArrowUp}');

    expect(first).toHaveFocus();
  });
});

describe('navigation spine', () => {
  it('returns to the menu on Escape', async () => {
    const { user } = renderApp('/positions');

    expect(screen.getByRole('heading', { name: 'Portfolio Position Inquiry' })).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(screen.getByRole('heading', { name: 'Main Menu' })).toBeInTheDocument();
  });

  it('returns to the menu from a placeholder back action', async () => {
    const { user } = renderApp('/history');

    await user.click(screen.getByRole('button', { name: 'Back to menu' }));

    expect(screen.getByRole('heading', { name: 'Main Menu' })).toBeInTheDocument();
  });

  it('shows the invalid function screen for an unknown route', () => {
    renderApp('/reports');

    expect(screen.getByRole('heading', { name: 'Function Not Available' })).toBeInTheDocument();
  });

  it('starts a new session from the exit screen', async () => {
    const { user } = renderApp('/exit');

    await user.click(screen.getByRole('button', { name: 'Start new session' }));

    expect(screen.getByRole('heading', { name: 'Main Menu' })).toBeInTheDocument();
  });
});
