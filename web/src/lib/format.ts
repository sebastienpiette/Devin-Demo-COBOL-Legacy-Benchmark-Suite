/*
 * Formatting helpers. Precisions follow the legacy record layouts:
 * amounts 2 dp, units 3 dp, prices 4 dp (documentation/technical/data-dictionary.md).
 */

/** Converts a stored YYYYMMDD value to YYYY-MM-DD for display. */
export function formatDate(yyyymmdd: string): string {
  if (!/^\d{8}$/.test(yyyymmdd)) {
    return yyyymmdd;
  }
  return `${yyyymmdd.slice(0, 4)}-${yyyymmdd.slice(4, 6)}-${yyyymmdd.slice(6, 8)}`;
}

/** Converts a stored HHMMSS value to HH:MM:SS. */
export function formatTime(hhmmss: string): string {
  if (!/^\d{6}$/.test(hhmmss)) {
    return hhmmss;
  }
  return `${hhmmss.slice(0, 2)}:${hhmmss.slice(2, 4)}:${hhmmss.slice(4, 6)}`;
}

function formatNumber(value: number, fractionDigits: number, forceSign: boolean): string {
  const formatted = value.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
  return forceSign && value > 0 ? `+${formatted}` : formatted;
}

export function formatAmount(value: number): string {
  return formatNumber(value, 2, false);
}

export function formatSignedAmount(value: number): string {
  return formatNumber(value, 2, true);
}

export function formatUnits(value: number): string {
  return formatNumber(value, 3, false);
}

export function formatPrice(value: number): string {
  return formatNumber(value, 4, false);
}
