import { getCollection, type CollectionEntry } from 'astro:content';
import type { PaginateFunction } from 'astro';
import { prefix, type Lang } from '@/i18n/utils';

// Blog posts live in src/content/blog/<lang>/. Each language's blog lists only
// its own posts. A post is written once, in its readers' language; a translation
// is a file with the same name in the other folder, so the language switch can
// go straight to it.

export type Post = CollectionEntry<'blog'>;
export type Topic = Post['data']['topic'];

/** Topic filter order */
export const topics: Topic[] = ['animal-feed', 'fish-feed', 'cactus-snacks', 'land-restoration', 'projects', 'company'];

const PAGE_SIZE = 9;

// Posts marked draft: true show in `astro dev` and on Cloudflare preview builds
// (any branch but main), so they can be reviewed before they go live. The
// production build of main leaves them out.
const branch: string | undefined = import.meta.env.CF_PAGES_BRANCH;
export const showDrafts = import.meta.env.DEV || (!!branch && branch !== 'main');

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');
export const postLang = (post: Post) => post.id.split('/')[0] as Lang;
export const postSlug = (post: Post) => post.id.split('/').slice(1).join('/');
export const postHref = (post: Post) => `${prefix(postLang(post))}/blog/${postSlug(post)}/`;
export const blogHref = (lang: Lang) => `${prefix(lang)}/blog/`;
export const topicHref = (lang: Lang, topic: Topic) => `${blogHref(lang)}topic/${topic}/`;

/** This language's posts, newest first */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('blog', (post) => postLang(post) === lang && (showDrafts || !post.data.draft));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Reading time in minutes, at 200 words a minute */
export function readMinutes(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

/** The newest featured post gets the big card on the first page; the rest are paged */
function pages(posts: Post[], paginate: PaginateFunction, props: object, params = {}) {
  const featured = posts.find((post) => post.data.featured);
  const rest = posts.filter((post) => post !== featured);
  return paginate(rest, { pageSize: PAGE_SIZE, params, props: { ...props, featured } });
}

async function listing(lang: Lang) {
  const posts = await getPosts(lang);
  return {
    posts,
    // Topics with posts, for the filter
    topics: topics.filter((topic) => posts.some((post) => post.data.topic === topic)),
    otherHasPosts: (await getPosts(otherLang(lang))).length > 0,
  };
}

/** /blog and its older pages (/blog/2, …). With no posts in either language there's
    no blog yet; with posts only in the other language, page 1 says so and links there */
export async function indexPaths(lang: Lang, paginate: PaginateFunction) {
  const { posts, ...props } = await listing(lang);
  if (!posts.length && !props.otherHasPosts) return [];
  return pages(posts, paginate, props);
}

/** /blog/topic/<topic>, for each topic that has posts */
export async function topicPaths(lang: Lang, paginate: PaginateFunction) {
  const { posts, ...props } = await listing(lang);
  return props.topics.flatMap((topic) =>
    pages(posts.filter((post) => post.data.topic === topic), paginate, { ...props, topic }, { topic }),
  );
}

/** /blog/<slug>, one per post */
export async function postPaths(lang: Lang) {
  return (await getPosts(lang)).map((post) => ({ params: { slug: postSlug(post) }, props: { post } }));
}
