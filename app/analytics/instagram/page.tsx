import '../analytics.css';
import './instagram.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAppEnvironment } from '../../../lib/appEnvironment';
import { buildPageMetadata } from '../../../lib/appBrand';
import { requireEchoAdminSession } from '../../../lib/auth';
import { formatEasternDate, formatEasternDateTime } from '../../../lib/dateTime';
import {
  createInstagramInsightsClient,
  InstagramInsightsError,
  instagramPostKey,
  instagramPostSupportsInsights,
  type InstagramInsightsPost,
} from '../../../lib/instagramInsights';
import { EmptyState, PageHeader, SectionHeading } from '../../components/PageChrome';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const metadata = buildPageMetadata('Instagram Insights');

const account = { id: '17841404391820455', handle: 'echospirits' };
const pagePath = '/analytics/instagram';
const numbers = new Intl.NumberFormat('en-US');
const metricLabels = {
  views: 'Views',
  reach: 'Accounts reached',
  likes: 'Likes',
  comments: 'Comments',
  shares: 'Shares',
  saves: 'Saves',
  profileVisits: 'Profile visits',
  follows: 'Follows',
} as const;

function postTitle(post: InstagramInsightsPost) {
  const firstLine = post.caption?.trim().split(/\r?\n/, 1)[0]?.trim();
  if (firstLine) return firstLine.length > 100 ? `${firstLine.slice(0, 97)}…` : firstLine;
  if (post.media_type === 'CAROUSEL_ALBUM') return 'Carousel';
  return post.media_product_type === 'REELS' ? 'Reel' : 'Feed post';
}

function connectionMessage(error: unknown) {
  if (error instanceof InstagramInsightsError && error.code === 190) {
    return 'The Instagram connection has expired or been revoked. Replace the read-only Meta credential to reconnect.';
  }
  return 'Instagram Insights could not be retrieved. Try refreshing in a moment.';
}

export default async function InstagramInsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ post?: string | string[] }>;
}) {
  if (getAppEnvironment() === 'production') notFound();
  await requireEchoAdminSession();

  const accessToken = process.env.INSTAGRAM_INSIGHTS_ACCESS_TOKEN?.trim();
  const query = (await searchParams).post;
  const postKey = typeof query === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(query) ? query : null;
  const refreshHref = postKey ? `${pagePath}?post=${postKey}` : pagePath;

  async function loadPosts() {
    if (!accessToken) return { state: 'unconfigured' } as const;

    try {
      const client = createInstagramInsightsClient({
        accessToken,
        version: process.env.INSTAGRAM_INSIGHTS_API_VERSION ?? 'v27.0',
      });
      const accounts = await client.readAssignedAccounts();
      if (!accounts.some(candidate => candidate.id === account.id && candidate.username.toLowerCase() === account.handle)) {
        return { state: 'unassigned' } as const;
      }

      const { posts: rawPosts } = await client.readPosts(account.id);
      const posts = rawPosts.filter(post => instagramPostSupportsInsights(post) && instagramPostKey(post.permalink))
        .sort((left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp));
      const selected = postKey ? posts.find(post => instagramPostKey(post.permalink) === postKey) : posts[0];
      if (!selected) return { state: 'ready', posts, selected: null } as const;

      try {
        const metrics = await client.readPostMetrics(selected);
        return { state: 'ready', posts, selected, metrics, observedAt: new Date() } as const;
      } catch (error) {
        return { state: 'ready', posts, selected, metricError: connectionMessage(error) } as const;
      }
    } catch (error) {
      return { state: 'error', message: connectionMessage(error) } as const;
    }
  }

  const data = await loadPosts();
  return <div className="instagram-insights">
    <Link href="/analytics">← Analytics</Link>
    <PageHeader
      title="Instagram Insights"
      meta={<span>@{account.handle}</span>}
      actions={data.state !== 'unconfigured' ? <a className="button secondary" href={refreshHref}>Refresh metrics</a> : undefined}
    />
    {data.state === 'unconfigured' ? <section className="card">
      <EmptyState title="Instagram is ready to connect" description="Add the read-only Meta credential to Neat’s test environment to load live posts." />
    </section> : null}
    {data.state === 'unassigned' ? <p className="notice" role="alert">The Meta credential does not include @{account.handle}. Reconnect that account in Echo Social Insights.</p> : null}
    {data.state === 'error' ? <p className="notice" role="alert">{data.message}</p> : null}
    {data.state === 'ready' ? <>
      {data.selected ? <section className="card workspace-section">
        <SectionHeading
          title={postTitle(data.selected)}
          description={formatEasternDate(data.selected.timestamp)}
          actions={<a href={data.selected.permalink} target="_blank" rel="noreferrer">Open on Instagram ↗</a>}
        />
        {data.metrics ? <>
          <dl className="analytics-kpis" aria-label="Lifetime Instagram post metrics">
            {Object.entries(metricLabels).map(([key, label]) => {
              const value = data.metrics[key as keyof typeof metricLabels];
              return <div className="analytics-kpi" key={key}>
                <dt className="muted">{label}</dt>
                <dd><strong>{value === null ? 'Unavailable' : numbers.format(value)}</strong></dd>
              </div>;
            })}
          </dl>
          <p className="muted">Lifetime totals · Retrieved {formatEasternDateTime(data.observedAt)} ET</p>
        </> : <p className="notice" role="alert">{data.metricError}</p>}
        <p className="muted">View the follower and non-follower split in Instagram’s post Insights.</p>
      </section> : <section className="card">
        <EmptyState
          title={postKey ? 'Post outside the recent list' : 'No recent posts'}
          description={postKey ? 'Select a post below to see its metrics.' : 'Recent feed posts and Reels will appear here when Instagram returns them.'}
        />
      </section>}
      {data.posts.length ? <section className="card workspace-section">
        <SectionHeading title="Recent posts" count={data.posts.length} />
        <ul className="instagram-post-list" aria-label="Recent Instagram posts">
          {data.posts.map(post => <li key={post.id}>
            <Link
              href={`${pagePath}?post=${instagramPostKey(post.permalink)}`}
              aria-current={post.id === data.selected?.id ? 'page' : undefined}
              prefetch={false}
            >
              <span>{postTitle(post)}</span>
              <time className="muted" dateTime={new Date(post.timestamp).toISOString()}>{formatEasternDate(post.timestamp)}</time>
            </Link>
          </li>)}
        </ul>
      </section> : null}
    </> : null}
  </div>;
}
