import { createContext } from 'react';

export type Role = 'INQUIRY' | 'ADMIN' | 'OPERATIONS';

export interface SessionState {
  userId: string;
  role: Role;
  businessDate: string;
  active: boolean;
}

export interface SessionValue extends SessionState {
  endSession: () => void;
  startSession: () => void;
}

/*
 * Stand-in for the CICS sign-on that SECMGR validated. Phase 1 has no real
 * authentication: the user is fixed and only session lifecycle is modelled.
 */
export const INITIAL_SESSION: SessionState = {
  userId: 'DEMOUSR',
  role: 'INQUIRY',
  businessDate: '20240412',
  active: true,
};

export const SessionContext = createContext<SessionValue | undefined>(undefined);
