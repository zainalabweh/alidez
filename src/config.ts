export const CONTACT_EMAIL = 'hola@alidez.com';

// Where the newsletter forms send sign-ups. Empty until a newsletter service is
// chosen; until then a sign-up ends in the "Something went wrong" message.
export const NEWSLETTER_ENDPOINT = '';

// Shows the newsletter sign-up: the section on Home and the blog pages, and the
// one in the footer. On for now so the preview shows it. Set it to false before
// launch while NEWSLETTER_ENDPOINT is empty, or every sign-up ends in that message.
export const SHOW_NEWSLETTER = true;

// Where the Cactus Snacks order form sends requests: Alidez's form in Kumiro,
// where requests are read and answered. The address is public and needs no key.
// Kumiro only accepts requests from the websites listed in the form's settings
// (Inquiries > Forms > Settings), and from localhost.
export const ORDER_FORM_ENDPOINT = 'https://forms.kumiro.app/f/f_mE9exjFnQJCD';

// Where the contact form in each page's contact section sends messages: Alidez's
// contact form in Kumiro. Like the order form, it only accepts messages from the
// websites listed in its own settings in Kumiro, and from localhost.
export const CONTACT_FORM_ENDPOINT = 'https://forms.kumiro.app/f/f_xpt2qHRVQBGs';

// Where the Fish Feed quote form sends requests: Alidez's "Fish feed quotes" form
// in Kumiro. Like the others, it only accepts requests from the websites listed in
// its own settings in Kumiro, and from localhost.
export const FISH_QUOTE_FORM_ENDPOINT = 'https://forms.kumiro.app/f/f_HtjELpjVQh0F';

// Where the Animal Feed quote form sends requests. Until Alidez has an animal feed
// quote form of its own in Kumiro, they go to the contact form, where their subject
// sets them apart. A form of its own also needs alidez.com and
// sandbox.alidez.pages.dev on its list of websites in Kumiro.
export const ANIMAL_QUOTE_FORM_ENDPOINT = CONTACT_FORM_ENDPOINT;

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
