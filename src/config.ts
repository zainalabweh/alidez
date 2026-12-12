export const CONTACT_EMAIL = 'hola@alidez.com';

// Where the newsletter forms send sign-ups. Empty until a newsletter service is
// chosen; until then a sign-up ends in the "Something went wrong" message.
export const NEWSLETTER_ENDPOINT = '';

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
