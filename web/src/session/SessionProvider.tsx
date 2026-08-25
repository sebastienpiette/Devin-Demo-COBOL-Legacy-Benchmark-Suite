import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { INITIAL_SESSION, SessionContext } from './context';
import type { SessionState, SessionValue } from './context';

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SessionState>(INITIAL_SESSION);

  const value = useMemo<SessionValue>(
    () => ({
      ...state,
      endSession: () => setState((current) => ({ ...current, active: false })),
      startSession: () => setState(INITIAL_SESSION),
    }),
    [state],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
