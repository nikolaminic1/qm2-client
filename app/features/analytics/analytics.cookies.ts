// app/features/analytics/analytics.cookies.ts
export interface ConsentState {
  analytics: boolean;
}

const CONSENT_COOKIE = "cookie_consent_analytics";

export function readAnalyticsConsent(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split("; ")
    .some((row) => row.startsWith(`${CONSENT_COOKIE}=true`));
}

export function writeAnalyticsConsent(allowed: boolean): void {
  if (typeof document === "undefined") return;
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  document.cookie = `${CONSENT_COOKIE}=${allowed ? "true" : "false"}; path=/; max-age=${maxAge}; SameSite=Lax`;
}
