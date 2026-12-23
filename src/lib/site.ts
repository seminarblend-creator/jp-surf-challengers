import site from '../data/ja/site.json';
import pages from '../data/ja/pages.json';
import { getCollection, type CollectionKey } from 'astro:content';

export { site, pages };

/** サイト内リンクを作る。独自ドメインへ移っても書き換えは不要。 */
export function link(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path ? `${base}/${path}/` : `${base}/`;
}

export const showSamples = process.env.SHOW_SAMPLES === '1';

/** 本番では表示見本を除いて取得する。 */
export async function entries<K extends CollectionKey>(name: K) {
  const all = await getCollection(name);
  return all.filter((e) => showSamples || !e.data.sample);
}

export async function newsByDate() {
  return (await entries('news')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Tokyo' }).format(d);
