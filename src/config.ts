export const CONTACT_EMAIL = 'hola@alidez.com';

// True in `astro dev` and on Cloudflare preview builds (any branch but main), false
// on alidez.com. Blog drafts and partner logos still waiting for an OK show only
// when it's true, so they can be reviewed before they go live.
const branch: string | undefined = import.meta.env.CF_PAGES_BRANCH;
export const IS_PREVIEW = import.meta.env.DEV || (!!branch && branch !== 'main');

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

// Where every quote form sends requests (Animal Feed and Fish Feed so far): one
// form in Kumiro for all of Alidez's quote requests. Each page sends its own
// subject, which is how Kumiro's inbox tells the lines apart. Like the others, it
// only accepts requests from the websites listed in its own settings in Kumiro,
// and from localhost.
export const QUOTE_FORM_ENDPOINT = 'https://forms.kumiro.app/f/f_HtjELpjVQh0F';

export function mailto(subject?: string): string {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
