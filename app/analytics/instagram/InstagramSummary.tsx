import { formatDateOnly } from '../../../lib/dateTime';
import type { InstagramAccountSummary } from '../../../lib/instagramAccountSummary';
import { SectionHeading } from '../../components/PageChrome';

const totalsFormat = new Intl.NumberFormat('en-US');
const changeFormat = new Intl.NumberFormat('en-US', { signDisplay: 'exceptZero' });
const dateDisplay = { month: 'short', day: 'numeric' } as const;
const dateRange = (start: string, end: string) =>
  `${formatDateOnly(start, dateDisplay)} – ${formatDateOnly(end, dateDisplay)}`;

export async function InstagramSummary({ load }: { load: Promise<InstagramAccountSummary> }) {
  const data = await load;
  const periods = data.periods;
  type Period = typeof periods[number];
  const rows: Array<{ label: string; value: (period: Period) => number | null; change?: boolean }> = [
    { label: 'New follows', value: period => period.follows },
    { label: 'Unfollows', value: period => period.unfollows },
    { label: 'Net follower change', value: period => period.netFollowers, change: true },
    { label: 'Views', value: period => period.metrics.views },
    { label: 'Accounts reached', value: period => period.metrics.reach },
    { label: 'Accounts engaged', value: period => period.metrics.accounts_engaged },
    { label: 'Interactions', value: period => period.metrics.total_interactions },
    { label: 'Likes', value: period => period.metrics.likes },
    { label: 'Comments', value: period => period.metrics.comments },
    { label: 'Shares', value: period => period.metrics.shares },
    { label: 'Saves', value: period => period.metrics.saves },
  ];
  const havePeriodData = rows.some(row => periods.some(period => row.value(period) !== null));

  return <section className="card workspace-section instagram-summary">
    <SectionHeading
      title="Account summary"
      actions={data.currentFollowers === null ? undefined : <p className="instagram-current-followers">
        <strong>{totalsFormat.format(data.currentFollowers)}</strong> current followers
      </p>}
    />
    {havePeriodData ? <>
      <div className="table-scroll" role="region" aria-label="Instagram account summary by date range" tabIndex={0}>
        <table className="instagram-summary-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              {periods.map(period => <th key={period.days} scope="col">
                {period.days} days
                <small>{dateRange(period.start, period.end)}</small>
              </th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {periods.map(period => {
                const value = row.value(period);
                return <td key={period.days}>
                  {value === null ? <span title="Unavailable" aria-label="Unavailable">—</span> :
                    (row.change ? changeFormat : totalsFormat).format(value)}
                </td>;
              })}
            </tr>)}
          </tbody>
        </table>
      </div>
      <p className="muted">Rolling periods end yesterday in Instagram’s reporting time zone. Recent data may take up to 48 hours to settle.</p>
      {periods.some(period => !period.hasUniqueWindow) ? <p className="muted">Unique reach and engagement are unavailable for periods that span multiple Meta requests.</p> : null}
    </> : <p className="notice" role="status">Meta didn’t return account totals. Refresh metrics to try again.</p>}
  </section>;
}
