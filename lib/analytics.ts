export const BOOKING_ANALYTICS_EVENT = "Book Intro Call";

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: Record<string, string> }
    ) => void;
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string>
    ) => void;
  }
}

/** Fires when a user opens the Cal intro-call link. */
export function trackBookIntroCall(placement: string) {
  if (typeof window === "undefined") return;

  const props = {
    placement,
    event: "Thr33 Frames - Intro Call",
  };

  window.plausible?.(BOOKING_ANALYTICS_EVENT, { props });
  window.gtag?.("event", BOOKING_ANALYTICS_EVENT, props);
}