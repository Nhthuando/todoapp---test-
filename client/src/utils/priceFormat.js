/**
 * Formats a price in cents as a currency string, e.g. 1999 -> "$19.99".
 */
export function formatPrice(cents, currency = "$") {
  if (typeof cents !== "number" || Number.isNaN(cents)) {
    throw new TypeError("cents must be a number");
  }
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const rest = String(abs % 100).padStart(2, "0");
  return `${sign}${currency}${dollars}.${rest}`;
}

/**
 * Applies a percentage discount (0-100) to a price in cents.
 */
export function applyDiscount(cents, percent) {
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  return Math.round(cents * (1 - percent / 100));
}

/**
 * Returns the total of a list of { price, qty } items in cents.
 */
export function cartTotal(items = []) {
  return items.reduce((sum, item) => sum + item.price * (item.qty ?? 1), 0);
}
