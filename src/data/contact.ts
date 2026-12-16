import { prefix, type Lang } from '@/i18n/utils';
import { readySolutions, type Solution } from '@/data/solutions';

// What a message on the contact page can be about. The visitor picks a topic, and
// the topic's subject is what Kumiro's inbox shows. Buttons around the site open
// the page with their topic already picked (contactHref).
export type TopicId = 'general' | Solution['id'] | 'consulting';

export interface Topic {
  id: TopicId;
  /** i18n keys: the topic's name, the subject sent to Kumiro, and the hint under the message */
  name: string;
  subject: string;
  hint: string;
}

const topic = (id: TopicId, name: string): Topic => ({
  id,
  name,
  subject: `contact.topic.${id}.subject`,
  hint: `contact.topic.${id}.hint`,
});

// General comes first and is picked unless a link asks for another. Then each line
// that's ready, in the site's order, then consulting. General's subject is the one
// the site's email links use.
export const topics: Topic[] = [
  { ...topic('general', 'contact.topic.general'), subject: 'contact.subject' },
  ...readySolutions.map((s) => topic(s.id, `lines.${s.id}.t`)),
  topic('consulting', 'consulting.label'),
];

/** The contact page, with a topic picked: /contact/?topic=fish. Without one, General. */
export function contactHref(lang: Lang, topicId: TopicId = 'general'): string {
  return `${prefix(lang)}/contact/${topicId === 'general' ? '' : `?topic=${topicId}`}`;
}
