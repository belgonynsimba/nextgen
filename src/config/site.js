/**
 * Central site configuration.
 *
 * Everything that may need to change without touching page code lives here:
 * external form links, the form-delivery endpoint, and organization details.
 *
 * Each value can be set in two ways:
 *   1. Edit the fallback value below, or
 *   2. Set the matching VITE_* variable in a `.env.local` file (see `.env.example`)
 *      or in your hosting provider's build settings.
 *
 * NOTE: Anything here is bundled into public browser code. Do not put
 * passwords, API secrets or private keys in this file or in VITE_* variables.
 */

const env = import.meta.env;

/**
 * Google Form used by every "Apply" and "Become a Student" button.
 * Paste the form's public share link, e.g.
 *   https://docs.google.com/forms/d/e/XXXXXXXX/viewform
 * Leave empty until the form exists — buttons then fall back to the
 * /apply page, which explains how to get in touch.
 */
export const STUDENT_APPLICATION_URL =
  env.VITE_STUDENT_APPLICATION_URL ||
  "https://docs.google.com/forms/d/e/1FAIpQLSdAfgmgTrNJyoNYB-5oQU7OFmPQI4pxEYRVmEdJ1zG9ZUsoAA/viewform";

/**
 * Form delivery for the Contact form (FormSubmit.co).
 *
 * FormSubmit relays submissions by email and needs no account or API key.
 * The first submission triggers a one-time activation email to the address
 * below; messages are only delivered after that link is clicked.
 *
 * After activation FormSubmit also shows a random alias string. Using that
 * alias instead of the email (VITE_FORMSUBMIT_ID=<alias>) keeps the address
 * out of the page source.
 */
export const FORM_NOTIFICATION_EMAIL = "belgonynsimba@gmail.com";
export const FORMSUBMIT_ID =
  env.VITE_FORMSUBMIT_ID || FORM_NOTIFICATION_EMAIL;
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${encodeURIComponent(
  FORMSUBMIT_ID
)}`;

/** Public organization details shown on the site. */
export const ORG = {
  name: "NextGen Scholars Academy",
  shortName: "NextGen",
  tagline: "Empowering Minds, Brightening Futures",
  // Primary public address (used where only one address fits).
  email: "info@nextgenscholarsacademy.com",
  // All public addresses, shown in the contact section, footer, and Partners page.
  emails: [
    "info@nextgenscholarsacademy.com",
    "belgony.nsimba@nextgenscholarsacademy.com",
  ],
  phone: "(206) 823-4047",
  phoneHref: "tel:+12068234047",
  address: {
    line1: "33309 1st Way South A205",
    line2: "Federal Way, WA 98003",
  },
};

/** Primary navigation, shared by the header and footer. */
export const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/students", label: "Students" },
  { path: "/training", label: "Job Training" },
  { path: "/partners", label: "Corporate Partners" },
  { path: "/get-involved", label: "Get Involved" },
  { path: "/about", label: "About" },
];

/**
 * Google Form used by every "Become a Partner" button.
 * Leave empty to fall back to the partner section of the Partners page.
 */
export const PARTNER_APPLICATION_URL =
  env.VITE_PARTNER_APPLICATION_URL ||
  "https://docs.google.com/forms/d/e/1FAIpQLSdyv81at61RQEQoanlAco_TZsqeqDUabaRi4z0OnNi7ULS1fA/viewform";
