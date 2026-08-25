/*
 * Domain types mirroring the legacy record layouts.
 * Sources: src/copybook/common/{PORTFLIO,POSREC,TRNREC}.cpy and
 * documentation/technical/data-dictionary.md.
 */

export type PortfolioStatus = 'ACTIVE' | 'CLOSED' | 'SUSPENDED';
export type ClientType = 'INDIVIDUAL' | 'CORPORATE' | 'TRUST';
export type PositionStatus = 'ACTIVE' | 'CLOSED' | 'PENDING';
export type TransactionType = 'BUY' | 'SELL' | 'TRANSFER' | 'FEE';
export type TransactionStatus = 'PENDING' | 'DONE' | 'FAILED' | 'REVERSED';

export interface Portfolio {
  portfolioId: string;
  accountNo: string;
  clientName: string;
  clientType: ClientType;
  status: PortfolioStatus;
  createDate: string;
  lastMaintDate: string;
  totalValue: number;
  cashBalance: number;
}

export interface Position {
  portfolioId: string;
  accountNo: string;
  fundId: string;
  fundName: string;
  positionDate: string;
  units: number;
  averageCost: number;
  costBasis: number;
  marketValue: number;
  currency: string;
  status: PositionStatus;
  lastMaintUser: string;
}

export interface Transaction {
  transactionId: string;
  portfolioId: string;
  accountNo: string;
  fundId: string;
  transDate: string;
  transTime: string;
  type: TransactionType;
  units: number;
  price: number;
  amount: number;
  currency: string;
  status: TransactionStatus;
  resultCode: string;
  balanceBefore: number;
  balanceAfter: number;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
}

/** Mirrors the legacy return-code convention: 0 = normal, 8 = warning, 12 = severe. */
export type ResponseCode = 0 | 8 | 12;

export class ApiError extends Error {
  readonly responseCode: ResponseCode;

  constructor(message: string, responseCode: ResponseCode = 8) {
    super(message);
    this.name = 'ApiError';
    this.responseCode = responseCode;
  }
}
