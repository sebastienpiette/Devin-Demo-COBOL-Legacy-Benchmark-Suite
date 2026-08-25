/*
 * Single entry point for all data access.
 *
 * Phase 1 is frontend-only: every function resolves from the fixtures in
 * ./fixtures. The signatures are the contract a real backend must implement,
 * so screens never change when the fixtures are swapped for HTTP calls.
 */
import portfolioFixtures from './fixtures/portfolios.json';
import positionFixtures from './fixtures/positions.json';
import transactionFixtures from './fixtures/transactions.json';
import { ApiError } from './types';
import type { Page, Portfolio, Position, Transaction } from './types';

const portfolios = portfolioFixtures as Portfolio[];
const positions = positionFixtures as Position[];
const transactions = transactionFixtures as Transaction[];

/** Simulated response latency, kept short so tests stay fast. */
const LATENCY_MS = 120;

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), LATENCY_MS);
  });
}

function paginate<T>(items: T[], page: number, pageSize: number): Page<T> {
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: items.length,
  };
}

/** Accepts either a portfolio ID (PORTnnnn) or a 9-10 digit account number. */
function matchesAccount(record: { portfolioId: string; accountNo: string }, key: string): boolean {
  const normalized = key.trim().toUpperCase();
  return record.accountNo === normalized || record.portfolioId === normalized;
}

export interface PageRequest {
  page?: number;
  pageSize?: number;
}

export async function listPortfolios(): Promise<Portfolio[]> {
  return delay(portfolios);
}

export async function getPortfolio(key: string): Promise<Portfolio> {
  const match = portfolios.find((portfolio) => matchesAccount(portfolio, key));
  if (!match) {
    throw new ApiError(`Portfolio not found for ${key}`);
  }
  return delay(match);
}

export async function listPositions(
  key: string,
  { page = 1, pageSize = 10 }: PageRequest = {},
): Promise<Page<Position>> {
  const matches = positions.filter((position) => matchesAccount(position, key));
  if (matches.length === 0) {
    throw new ApiError('Position not found for account');
  }
  return delay(paginate(matches, page, pageSize));
}

export async function listTransactions(
  key: string,
  { page = 1, pageSize = 10 }: PageRequest = {},
): Promise<Page<Transaction>> {
  const matches = transactions.filter((transaction) => matchesAccount(transaction, key));
  return delay(paginate(matches, page, pageSize));
}
