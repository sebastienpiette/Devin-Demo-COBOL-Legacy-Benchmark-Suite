import { useContext } from 'react';
import { SessionContext } from './context';
import type { SessionValue } from './context';

export function useSession(): SessionValue {
  const session = useContext(SessionContext);
  if (!session) {
    throw new Error('useSession must be used inside a SessionProvider');
  }
  return session;
}
