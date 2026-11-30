export const site = {
  name: 'agentcredentials',
  title: 'Agent Credentials',
  /** The site's one-line positioning, used in the hero, footer and page titles. */
  tagline: 'Identity and access management for AI agents',
  description:
    'A field guide to identity and access management for AI agents: how an agent proves who it is, who it acts for and what it may do, with open standards.',
  author: 'Thilina Senarath',
  authorUrl: 'https://github.com/shashimalcse',
  github: 'https://github.com/shashimalcse',
  linkedin: 'https://www.linkedin.com/in/shashimal97/',
  /** The author's other profiles, for structured data. */
  authorSameAs: ['https://github.com/shashimalcse', 'https://www.linkedin.com/in/shashimal97/'],
  /** Default share image (1200x630), in public/. */
  image: '/og.png',
  imageAlt: 'Agent Credentials: identity and access management for AI agents.',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Topics', href: '/topics/' },
  { label: 'Writing', href: '/writing/' },
  { label: 'Specs', href: '/specs/' },
];

export const a2wp = {
  draft: 'https://www.ietf.org/archive/id/draft-senarath-a2wp-01.html',
  version: 'IETF draft -01',
  poc: 'https://github.com/shashimalcse/agent-vc-poc',
};

export type Hue = 'cobalt' | 'violet' | 'coral' | 'teal';
