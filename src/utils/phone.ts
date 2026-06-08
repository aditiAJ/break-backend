/**
 * Normalize an Indian phone number to a canonical 10-digit form.
 *
 * This MUST be applied identically at registration (before hashing as the
 * password) and at login (before comparison). If they diverge, every login
 * for an affected user fails silently. Covered by tests in phone.test notes.
 *
 *   "+91 98765 43210" -> "9876543210"
 *   "098765-43210"    -> "9876543210"
 *   "919876543210"    -> "9876543210"
 *   "9876543210"      -> "9876543210"
 */
export function normalizePhone(raw: string): string {
  const digits = (raw ?? "").replace(/\D/g, "");

  // Strip a leading 91 country code if it yields a 10-digit number.
  let n = digits;
  if (n.length === 12 && n.startsWith("91")) n = n.slice(2);
  // Strip a single leading 0 (e.g. "098...").
  if (n.length === 11 && n.startsWith("0")) n = n.slice(1);

  return n;
}

export function isValidIndianMobile(raw: string): boolean {
  const n = normalizePhone(raw);
  // 10 digits, starts 6-9.
  return /^[6-9]\d{9}$/.test(n);
}
