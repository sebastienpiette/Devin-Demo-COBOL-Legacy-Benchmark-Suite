/*
 * The three options MENMAP offered, with the function codes INQONLN used to
 * dispatch them (see src/programs/online/INQONLN.cbl).
 */
export type MenuFunction = 'INQP' | 'INQH' | 'EXIT';

export interface MenuOption {
  code: string;
  functionCode: MenuFunction;
  label: string;
  detail: string;
  path: string;
}

export const MENU_OPTIONS: MenuOption[] = [
  {
    code: '1',
    functionCode: 'INQP',
    label: 'Portfolio Position Inquiry',
    detail: 'INQPORT — positions held for an account',
    path: '/positions',
  },
  {
    code: '2',
    functionCode: 'INQH',
    label: 'Transaction History',
    detail: 'INQHIST — transactions posted to an account',
    path: '/history',
  },
  {
    code: '3',
    functionCode: 'EXIT',
    label: 'Exit',
    detail: 'End the session and release the terminal',
    path: '/exit',
  },
];

export const INVALID_OPTION_MESSAGE = 'Invalid option selected. Enter 1, 2 or 3.';

export function resolveMenuOption(input: string): MenuOption | undefined {
  const normalized = input.trim();
  return MENU_OPTIONS.find((option) => option.code === normalized);
}
