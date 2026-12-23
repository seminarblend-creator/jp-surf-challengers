// 更新する情報の「型」。必要な項目が抜けていると、公開前の自動検査で止まる。
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 先頭が「_」のファイルはひな形として扱い、読み込まない。
const files = (dir: string) => glob({ pattern: ['**/*.md', '!**/_*.md'], base: `./src/content/${dir}` });
// sample: true は表示見本。本番のサイトには出ない。
const base = { sample: z.boolean().default(false) };

const news = defineCollection({
  loader: files('news'),
  schema: z.object({
    ...base,
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['お知らせ', 'キャンプ', '大会結果', '活動報告']),
    summary: z.string().optional(),
  }),
});

const camps = defineCollection({
  loader: files('camps'),
  schema: z.object({
    ...base,
    title: z.string(),
    order: z.number().default(0),
    dates: z.string().optional(),
    place: z.string().optional(),
    target: z.string().optional(),
    capacity: z.string().optional(),
    fee: z.string().optional(),
    applyUrl: z.url().optional(),
  }),
});

const athletes = defineCollection({
  loader: files('athletes'),
  schema: z.object({
    ...base,
    name: z.string(),
    order: z.number().default(0),
    area: z.string().optional(),
    stance: z.enum(['レギュラー', 'グーフィー']).optional(),
    photo: z.string().optional(),
    // 本人と保護者から掲載の同意を得たことを必ず確認する。true 以外は公開できない。
    consentConfirmed: z.literal(true),
    results: z
      .array(z.object({ date: z.string(), event: z.string(), result: z.string(), source: z.url() }))
      .default([]),
  }),
});

const sponsors = defineCollection({
  loader: files('sponsors'),
  schema: z.object({
    ...base,
    name: z.string(),
    order: z.number().default(0),
    url: z.url().optional(),
    // 契約と掲載許可を確認したことを必ず確認する。
    approvalConfirmed: z.literal(true),
  }),
});

export const collections = { news, camps, athletes, sponsors };
