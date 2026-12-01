/**
 * PrintPack India 2027 Promotion Configuration
 *
 * Edit the values below to update hall/stall numbers or reuse this promotion
 * for a future exhibition. If `hall` or `stall` are left as bracketed
 * placeholders (e.g. "[HALL]", "[STALL]"), they are automatically omitted
 * from all displayed text.
 */
export const PRINTPACK_CONFIG = {
  eventName: 'PrintPack India 2027',
  datesText: '30 Jan to 3 Feb 2027',
  datesShortText: '30 Jan to 3 Feb',
  venueText: 'India Expo Centre, Greater Noida',
  hall: '10',
  stall: '[STALL]',
  // End of day on 3 February 2027 in India Standard Time (UTC+05:30)
  endDateIST: '2027-02-03T23:59:59+05:30',
  dismissStorageKey: 'gmi_printpack_2027_dismissed_until',
  dismissDurationDays: 3,
  queryParamValue: 'printpack2027',
};

/**
 * Returns true if the value is empty or still a bracketed placeholder like "[HALL]".
 */
export function isPlaceholderValue(value) {
  if (typeof value !== 'string') return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return /[[\]]/.test(trimmed);
}

/**
 * Returns formatted "Hall X, Stall Y" string, or only the filled part,
 * or an empty string if neither Hall nor Stall is filled in.
 */
export function getPrintPackLocationText() {
  const parts = [];
  if (!isPlaceholderValue(PRINTPACK_CONFIG.hall)) {
    parts.push(`Hall ${PRINTPACK_CONFIG.hall.trim()}`);
  }
  if (!isPlaceholderValue(PRINTPACK_CONFIG.stall)) {
    parts.push(`Stall ${PRINTPACK_CONFIG.stall.trim()}`);
  }
  return parts.join(', ');
}

/**
 * Checks whether the current date/time is on or before the configured end date (IST).
 */
export function isPrintPackActive(nowMs = Date.now()) {
  const endMs = new Date(PRINTPACK_CONFIG.endDateIST).getTime();
  if (Number.isNaN(endMs)) return false;
  return nowMs <= endMs;
}
