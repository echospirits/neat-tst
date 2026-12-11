import { parseArgs } from 'node:util';
import { createInstagramInsightsClient, instagramPostKey } from '../lib/instagramInsights';

async function main() {
  const { values } = parseArgs({
    options: {
      account: { type: 'string' },
      username: { type: 'string' },
      post: { type: 'string' },
    },
  });
  const expectedUsername = values.username?.replace(/^@/, '').toLowerCase();
  if (!expectedUsername || (values.account && !/^\d+$/.test(values.account))) {
    throw new Error('Supply --username <Instagram handle> and optionally --account <Instagram account ID>.');
  }
  const postKey = values.post ? instagramPostKey(values.post) : null;
  if (values.post && !postKey) throw new Error('Supply a valid Instagram feed post permalink with --post.');

  const client = createInstagramInsightsClient({
    accessToken: process.env.INSTAGRAM_INSIGHTS_ACCESS_TOKEN ?? '',
    version: process.env.INSTAGRAM_INSIGHTS_API_VERSION ?? 'v27.0',
  });
  const assignedAccounts = await client.readAssignedAccounts();
  const allowedAccount = assignedAccounts.find(account => account.username.toLowerCase() === expectedUsername);
  if (!allowedAccount || (values.account && allowedAccount.id !== values.account)) {
    throw new Error('The requested Instagram account is not assigned to this connection.');
  }
  const accountId = allowedAccount.id;
  const account = await client.readAccount(accountId);
  if (account.id !== accountId || account.username.toLowerCase() !== expectedUsername) {
    throw new Error('Instagram returned a different account than the pilot account supplied.');
  }

  let page = await client.readPosts(accountId);
  if (!postKey) {
    console.log(JSON.stringify({ account, posts: page.posts }, null, 2));
    return;
  }

  for (let pageNumber = 1; pageNumber <= 4; pageNumber++) {
    const post = page.posts.find(candidate => instagramPostKey(candidate.permalink) === postKey);
    if (post) {
      const metrics = await client.readPostMetrics(post);
      console.log(JSON.stringify({ account, post, observedAt: new Date().toISOString(), metrics }, null, 2));
      return;
    }
    if (!page.after || pageNumber === 4) break;
    page = await client.readPosts(accountId, page.after);
  }
  throw new Error('The specified post was not found among the 100 most recent posts on the pilot account.');
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Instagram Insights probe failed.');
  process.exitCode = 1;
});
