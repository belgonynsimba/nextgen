import { FORMSUBMIT_ENDPOINT } from "../config/site";

/**
 * Send a form submission through FormSubmit's AJAX endpoint.
 * Resolves on success; throws an Error with a user-friendly message otherwise.
 *
 * @param {Record<string, string>} fields  Visible fields to include in the email.
 * @param {{ subject: string, replyTo?: string }} options
 */
export async function sendFormSubmission(fields, { subject, replyTo }) {
  let res;
  try {
    res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...fields,
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...(replyTo ? { _replyto: replyTo } : {}),
      }),
    });
  } catch {
    throw new Error(
      "We couldn't reach the server. Please check your connection and try again."
    );
  }

  const data = await res.json().catch(() => ({}));

  // FormSubmit can answer HTTP 200 with { success: "false", message }.
  const failed =
    !res.ok || data?.success === false || data?.success === "false";

  if (failed) {
    throw new Error(
      data?.message ||
        `Your message could not be sent (error ${res.status}). Please try again or contact us directly.`
    );
  }

  return data;
}

export const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** Very permissive: digits, spaces, (), +, -, . with at least 7 digits. */
export const isValidPhone = (value) =>
  /^[\d\s()+.-]+$/.test(value) && value.replace(/\D/g, "").length >= 7;
