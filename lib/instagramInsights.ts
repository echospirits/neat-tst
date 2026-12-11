import { z } from 'zod';

const graphOrigin = 'https://graph.facebook.com';
const graphVersion = /^v[1-9][0-9]*\.0$/;
const instagramId = z.string().regex(/^\d+$/);
const count = z.number().int().nonnegative().safe();

const accountSchema = z.object({
  id: instagramId,
  username: z.string(),
  followers_count: count.nullish(),
});
const assignedAccountsSchema = z.object({
  data: z.array(accountSchema.pick({ id: true, username: true })),
});
const postSchema = z.object({
  id: instagramId,
  permalink: z.string(),
  timestamp: z.string().refine(value => Number.isFinite(Date.parse(value))),
  media_type: z.string(),
  caption: z.string().nullish(),
  media_product_type: z.string().optional(),
});
const postPageSchema = z.object({
  data: z.array(postSchema),
  paging: z.object({
    next: z.string().optional(),
    cursors: z.object({ after: z.string().optional() }).optional(),
  }).optional(),
});
const metricResponseSchema = z.object({
  data: z.array(z.object({
    name: z.string(),
    values: z.array(z.object({ value: count.nullish() })).optional(),
    total_value: z.object({ value: count.nullish() }).optional(),
  })),
});
const graphErrorSchema = z.object({
  error: z.object({ code: z.number().int().optional() }),
});

export type InstagramInsightsPost = z.infer<typeof postSchema>;

export class InstagramInsightsError extends Error {
  constructor(readonly status: number, readonly code?: number) {
    super(`Instagram API request failed (HTTP ${status}${code === undefined ? '' : `, Meta code ${code}`}).`);
  }
}

export function instagramPostKey(permalink: string) {
  const url = z.string().url().safeParse(permalink);
  if (!url.success) return null;
  const parsed = new URL(url.data);
  if (parsed.protocol !== 'https:' || !['instagram.com', 'www.instagram.com'].includes(parsed.host)) return null;
  if (parsed.username || parsed.password) return null;
  return /^\/(?:p|reel)\/([A-Za-z0-9_-]+)\/?$/.exec(parsed.pathname)?.[1] ?? null;
}

export function instagramPostSupportsInsights(post: InstagramInsightsPost) {
  return post.media_product_type === 'FEED' || post.media_product_type === 'REELS' ||
    (!post.media_product_type && post.media_type === 'CAROUSEL_ALBUM');
}

export function createInstagramInsightsClient({
  accessToken,
  version,
  fetchResponse = fetch,
}: {
  accessToken: string;
  version: string;
  fetchResponse?: typeof fetch;
}) {
  if (!accessToken.trim() || !graphVersion.test(version)) {
    throw new Error('Instagram Insights requires an access token and a Graph API version such as v27.0.');
  }

  async function get<T>(path: string, params: Record<string, string>, schema: z.ZodType<T>) {
    const url = new URL(`/${version}/${path}`, graphOrigin);
    url.search = new URLSearchParams(params).toString();
    let response: Response;
    try {
      response = await fetchResponse(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      });
    } catch {
      throw new Error('Instagram API could not be reached.');
    }

    const body: unknown = await response.json().catch(() => null);
    const apiError = graphErrorSchema.safeParse(body);
    if (!response.ok || apiError.success) {
      throw new InstagramInsightsError(response.status, apiError.success ? apiError.data.error.code : undefined);
    }
    const parsed = schema.safeParse(body);
    if (!parsed.success) throw new Error('Instagram API returned an unexpected Insights response.');
    return parsed.data;
  }

  async function readAssignedAccounts() {
    const accounts = await get('me/assigned_instagram_accounts', {
      fields: 'id,username',
    }, assignedAccountsSchema);
    return accounts.data;
  }

  function readAccount(accountId: string) {
    return get(instagramId.parse(accountId), { fields: 'id,username,followers_count' }, accountSchema);
  }

  async function readPosts(accountId: string, after?: string) {
    const page = await get(`${instagramId.parse(accountId)}/media`, {
      fields: 'id,permalink,timestamp,media_type,media_product_type,caption',
      limit: '25',
      ...(after ? { after } : {}),
    }, postPageSchema);
    // Meta's next URL can contain a token. Rebuild the request with the cursor and the original host.
    return { posts: page.data, after: page.paging?.next ? page.paging.cursors?.after : undefined };
  }

  async function readPostMetrics(post: InstagramInsightsPost) {
    if (!instagramPostSupportsInsights(post)) {
      throw new Error('This pilot supports feed posts and Reels.');
    }

    const path = `${instagramId.parse(post.id)}/insights`;
    const names = ['reach', 'views', 'likes', 'comments', 'shares', 'saved'] as const;
    const raw = await get(path, { metric: names.join(',') }, metricResponseSchema);
    const valueOf = (result: z.infer<typeof metricResponseSchema>, name: string) => {
      const metric = result.data.find(metric => metric.name === name);
      return metric?.total_value?.value ?? metric?.values?.[0]?.value ?? null;
    };

    async function readOptional(name: 'profile_visits' | 'follows') {
      try {
        return valueOf(await get(path, { metric: name }, metricResponseSchema), name);
      } catch (error) {
        // A rejected optional field should not discard the metrics already read for this post.
        if (error instanceof InstagramInsightsError && error.code === 100) return null;
        throw error;
      }
    }

    const [profileVisits, follows] = post.media_product_type === 'REELS'
      ? [null, null]
      : await Promise.all([readOptional('profile_visits'), readOptional('follows')]);
    return {
      reach: valueOf(raw, 'reach'),
      views: valueOf(raw, 'views'),
      likes: valueOf(raw, 'likes'),
      comments: valueOf(raw, 'comments'),
      shares: valueOf(raw, 'shares'),
      saves: valueOf(raw, 'saved'),
      profileVisits,
      follows,
    };
  }

  return { readAssignedAccounts, readAccount, readPosts, readPostMetrics };
}
