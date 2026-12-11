import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createInstagramInsightsClient, instagramPostKey } from '../lib/instagramInsights';

const carousel = {
  id: '12345678901234567890',
  permalink: 'https://www.instagram.com/p/EchoExample/',
  timestamp: '2026-12-09T21:00:00+0000',
  media_type: 'CAROUSEL_ALBUM',
  media_product_type: 'FEED',
};

test('matches a canonical Instagram post link without picking up tracking parameters', () => {
  assert.equal(instagramPostKey(carousel.permalink + '?igsh=example'), 'EchoExample');
  assert.equal(instagramPostKey('https://instagram.com.evil.example/p/EchoExample/'), null);
});

test('preserves missing metrics and accepts a real zero on a feed carousel', async () => {
  const client = createInstagramInsightsClient({
    accessToken: 'placeholder-token',
    version: 'v27.0',
    fetchResponse: async (input, init) => {
      const url = new URL(String(input));
      assert.equal(url.origin, 'https://graph.facebook.com');
      assert.equal(url.pathname, `/v27.0/${carousel.id}/insights`);
      assert.equal(url.searchParams.has('access_token'), false);
      assert.equal(new Headers(init?.headers).get('Authorization'), 'Bearer placeholder-token');
      const names = url.searchParams.get('metric');
      if (names === 'follows') return Response.json({ data: [] });
      if (names === 'profile_visits') return Response.json({ error: { code: 100 } }, { status: 400 });
      return Response.json({ data: [
        { name: 'reach', values: [{ value: 126 }] },
        { name: 'views', values: [{ value: 312 }] },
        { name: 'shares', total_value: { value: 0 } },
        { name: 'saved', values: [{ value: 4 }] },
      ] });
    },
  });
  assert.deepEqual(await client.readPostMetrics(carousel), {
    reach: 126, views: 312, likes: null, comments: null, shares: 0, saves: 4, profileVisits: null, follows: null,
  });
});

test('reports an authorization failure without echoing the provider payload or token', async () => {
  const client = createInstagramInsightsClient({
    accessToken: 'secret-token',
    version: 'v27.0',
    fetchResponse: async () => Response.json({ error: { code: 190, message: 'secret-token' } }, { status: 401 }),
  });
  await assert.rejects(client.readAccount('1234'), {
    message: 'Instagram API request failed (HTTP 401, Meta code 190).',
  });
});

test('rebuilds pagination against the authorized account and API host', async () => {
  const client = createInstagramInsightsClient({
    accessToken: 'placeholder-token',
    version: 'v27.0',
    fetchResponse: async (input, init) => {
      const url = new URL(String(input));
      assert.equal(url.origin, 'https://graph.facebook.com');
      assert.equal(url.pathname, '/v27.0/1234/media');
      assert.equal(init?.redirect, 'error');
      if (url.searchParams.get('after') === 'next-cursor') return Response.json({ data: [carousel] });
      return Response.json({
        data: [],
        paging: { next: 'https://example.com/?access_token=secret-token', cursors: { after: 'next-cursor' } },
      });
    },
  });
  const firstPage = await client.readPosts('1234');
  assert.equal(firstPage.after, 'next-cursor');
  assert.deepEqual(await client.readPosts('1234', firstPage.after), { posts: [carousel], after: undefined });
});

test('looks up Instagram assets explicitly on the Unified Login system user', async () => {
  const client = createInstagramInsightsClient({
    accessToken: 'placeholder-token',
    version: 'v27.0',
    fetchResponse: async input => {
      const url = new URL(String(input));
      assert.equal(url.origin, 'https://graph.facebook.com');
      assert.equal(url.pathname, '/v27.0/me/assigned_instagram_accounts');
      assert.equal(url.searchParams.get('fields'), 'id,username');
      return Response.json({ data: [{ id: '1234', username: 'example' }] });
    },
  });
  assert.deepEqual(await client.readAssignedAccounts(), [{ id: '1234', username: 'example' }]);
});
