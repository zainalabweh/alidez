export const CONTACT_EMAIL = 'hola@alidez.com';

// Where the newsletter forms send sign-ups. Empty until a newsletter service is
// chosen; until then a sign-up ends in the "Something went wrong" message.
export const NEWSLETTER_ENDPOINT = '';

// Where the Cactus Snacks order form sends requests: Alidez's form in Kumiro,
// where requests are read and answered. The address is public and needs no key.
// Kumiro only accepts requests from the websites listed in the form's settings
// (Inquiries > Forms > Settings), and from localhost.
export const ORDER_FORM_ENDPOINT = 'https://forms.kumiro.app/f/f_mE9exjFnQJCD';

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
