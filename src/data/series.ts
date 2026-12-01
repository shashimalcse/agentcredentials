/**
 * Article series. An article joins one with `series` and `part` in its front matter, and still
 * belongs to its own topic. A series gets a page once it has a published article.
 */

export const seriesIds = ['aauth'] as const;
export type SeriesId = (typeof seriesIds)[number];

export interface Series {
  id: SeriesId;
  title: string;
  /** One plain line: what the series covers. */
  summary: string;
  /** The spec the series follows, if any. Name the draft version each article describes in the article itself. */
  spec?: { name: string; href: string };
}

export const series: Series[] = [
  {
    id: 'aauth',
    title: 'AAuth',
    summary: 'The AAuth protocol for agent identity and authorization, one part at a time.',
    spec: {
      name: 'draft-hardt-oauth-aauth-protocol',
      href: 'https://datatracker.ietf.org/doc/draft-hardt-oauth-aauth-protocol/',
    },
  },
];

export const seriesById = (id: SeriesId) => series.find((s) => s.id === id)!;

/** Where a series' page lives. */
export const seriesPath = (id: SeriesId) => `/series/${id}/`;
