export const CHECKOUT = {
  basico: "https://pay.cakto.com.br/guscbui_1432639",
  premium: "https://pay.cakto.com.br/3itf5ua_1432632",
  upsell: "https://pay.cakto.com.br/jj9c6iu",
} as const;

/** Adds the visitor's current query params (UTMs etc.) to a checkout URL without overwriting existing ones. */
export function withTracking(url: string, currentSearch: string): string {
  const target = new URL(url);
  const current = new URLSearchParams(currentSearch);
  current.forEach((value, key) => {
    if (!target.searchParams.has(key)) target.searchParams.set(key, value);
  });
  return target.toString();
}
