// app/features/analytics/AnalyticsScripts.tsx
import { useEffect, useState } from "react";
import { readAnalyticsConsent } from "./analytics.cookies";

const MEASUREMENT_ID = "G-GTM-5RC5BN65";

export function AnalyticsScripts() {
  const [consentGiven, setConsentGiven] = useState(false);

  useEffect(() => {
    setConsentGiven(readAnalyticsConsent());
  }, []);

  useEffect(() => {
    if (!consentGiven) return;

    const scriptId = "gtag-js";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer ?? [];
    const gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag = gtag;

    gtag("js", new Date());
    gtag("config", MEASUREMENT_ID);
  }, [consentGiven]);

  return null;
}
