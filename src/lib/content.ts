import { getCollection } from 'astro:content';

const visible = (entry: { data: { draft: boolean } }) => import.meta.env.DEV || !entry.data.draft;

export async function getWriting() {
  const entries = await getCollection('writing', visible);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** A topic's articles in reading order (by `order`, then oldest first). */
export async function getTopicWriting(topic: string) {
  const entries = (await getWriting()).filter((e) => e.data.topic === topic);
  return entries.sort(
    (a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || a.data.date.valueOf() - b.data.date.valueOf(),
  );
}

/** A series' articles by part number (then oldest first). */
export async function getSeriesWriting(series: string) {
  const entries = (await getWriting()).filter((e) => e.data.series === series);
  return entries.sort(
    (a, b) => (a.data.part ?? Infinity) - (b.data.part ?? Infinity) || a.data.date.valueOf() - b.data.date.valueOf(),
  );
}

/** Article counts per topic. A topic with none is "Coming soon". */
export async function getTopicCounts() {
  const counts = new Map<string, number>();
  for (const e of await getWriting()) counts.set(e.data.topic, (counts.get(e.data.topic) ?? 0) + 1);
  return counts;
}

export async function getLearn() {
  const entries = await getCollection('learn', visible);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
