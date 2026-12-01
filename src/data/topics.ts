/**
 * The site's topics. A topic with no published article shows as "Coming soon" and has no page yet.
 * `id` is what articles put in their `topic` front matter.
 */

export const topicIds = ['vc-for-ai-agents', 'agent-identity', 'delegation-and-authorization'] as const;
export type TopicId = (typeof topicIds)[number];

export interface Topic {
  id: TopicId;
  title: string;
  /** One plain line: what the topic covers. */
  summary: string;
  /** The standards and specs the topic covers, shown as labels. */
  standards: string[];
}

export const topics: Topic[] = [
  {
    id: 'vc-for-ai-agents',
    title: 'VC for AI agents',
    summary: 'Agent credentials, wallets, selective disclosure and A2WP.',
    standards: ['SD-JWT VC', 'OpenID4VCI', 'OpenID4VP', 'Delegate SD-JWT', 'A2WP', 'x401'],
  },
  {
    id: 'agent-identity',
    title: 'Agent identity',
    summary: 'Registration, workload identity, attestation and revocation for agents.',
    standards: ['AAuth', 'Dynamic Client Registration', 'SPIFFE', 'Client attestation', 'Token Status List'],
  },
  {
    id: 'delegation-and-authorization',
    title: 'Delegation and authorization',
    summary: 'Token exchange, on-behalf-of, scopes, consent and MCP authorization for agents.',
    standards: ['AAuth', 'Token Exchange · RFC 8693', 'Transaction Tokens', 'RAR · RFC 9396', 'MCP authorization'],
  },
];

export const topicById = (id: TopicId) => topics.find((t) => t.id === id)!;

/** Where a topic's page lives. */
export const topicPath = (id: TopicId) => `/topics/${id}/`;
