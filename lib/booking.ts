/** Cal.com event slug — set title to "Thr33 Frames - Intro Call" in Cal dashboard. */
export const CAL_INTRO_CALL_PATH = "https://cal.com/harsh-mehta-wspfeh/30min";

export const BOOKING_EVENT_NAME = "Thr33 Frames - Intro Call";

export type BookingLinkOptions = {
  /** e.g. hero, navbar, testimonials */
  placement?: string;
};

export function getBookingUrl(options: BookingLinkOptions = {}): string {
  const params = new URLSearchParams({
    utm_source: "thr33framess",
    utm_medium: "website",
    utm_campaign: "intro_call",
  });

  if (options.placement) {
    params.set("utm_content", options.placement);
  }

  return `${CAL_INTRO_CALL_PATH}?${params.toString()}`;
}