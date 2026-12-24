import Link from 'next/link';
import { PageHeader, EmptyState, SectionHeading } from '../../components/PageChrome';
import { DashboardMetrics, dashboardNumber } from '../AnalyticsDashboard';
import {
  easternDay,
  periods,
  plan,
  totalSales,
  type Period,
  type Snapshot,
  type Span,
  type Stats,
} from '../../../lib/experiences/model';

const labels = { last: 'Last month', mtd: 'Month to date', ytd: 'Year to date' };
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const moneyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = (v: number | null) => (v === null ? '—' : moneyFormat.format(v / 100));
const num = (v: number) => dashboardNumber(v);
const pct = (n: number, d: number) => (d ? ((100 * n) / d).toFixed(1) + '%' : '—');
const date = (v: string) =>
  new Date(v).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
const span = (r: Span) => (r.start > r.end ? 'No completed days' : date(r.start) + ' – ' + date(r.end));
function comparison(v: number | null, last: number | null) {
  if (v === null || last === null) return 'No comparison';
  if (last <= 0) return 'Prior year ' + money(last);
  const diff = ((v - last) * 100) / last;
  return (diff > 0 ? '↑ ' : diff < 0 ? '↓ ' : '') + Math.abs(diff).toFixed(1) + '%';
}
type Fill = { seats: number; capacity: number };
function Capacity({ label, data }: { label: string; data: Fill }) {
  return (
    <div className="xp-fill">
      <div>
        <span>{label}</span>
        <strong>{pct(data.seats, data.capacity)}</strong>
      </div>
      {data.capacity ? (
        <>
          <progress value={data.seats} max={data.capacity} aria-label={label} />
          <span>
            {num(data.seats)} of {num(data.capacity)} booked
          </span>
        </>
      ) : (
        <span>No capacity listed</span>
      )}
    </div>
  );
}
function Side({ s, p, tour = false }: { s: Stats; p: Stats; tour?: boolean }) {
  const per = (r: Stats) => (r.net !== null && r.sessions ? r.net / r.sessions : null);
  const pts = s.capacity && p.capacity ? (s.seats / s.capacity - p.seats / p.capacity) * 100 : null;
  return (
    <section className="card dashboard-panel xp-side">
      <SectionHeading
        title={tour ? 'Distillery Tours' : 'Bottle Your Own Bourbon'}
        description={tour ? 'General admission and prepaid passes' : 'Public sessions · 70–80% fill goal'}
      />
      {s.sessions === 0 ? (
        <EmptyState
          title="No completed sessions"
          description="Sales and utilization are unavailable for this period."
        />
      ) : (
        <>
          <DashboardMetrics
            label={tour ? 'Tour results' : 'Public BYOB results'}
            metrics={[
              { label: 'Net ticket sales', value: money(s.net), note: comparison(s.net, p.net) },
              {
                label: tour ? 'Tour seats booked' : 'Bottling spots booked',
                value: pct(s.seats, s.capacity),
                note:
                  pts === null
                    ? 'No comparison'
                    : (pts > 0 ? '+' : '') + pts.toFixed(1) + ' percentage points',
              },
            ]}
          />
          <progress
            value={s.seats}
            max={s.capacity}
            aria-label={tour ? 'Tour seats booked' : 'Bottling spots booked'}
          />
          <div className="xp-caption">
            {num(s.seats)} of {num(s.capacity)} {tour ? 'seats' : 'bottling spots'} booked
          </div>
          <dl className="xp-list">
            <div>
              <dt>Sessions offered</dt>
              <dd>
                {num(s.sessions)} <small>vs. {num(p.sessions)}</small>
              </dd>
            </div>
            <div>
              <dt>Net per session</dt>
              <dd>
                {money(per(s))} <small>{comparison(per(s), per(p))}</small>
              </dd>
            </div>
            <div>
              <dt>General admission</dt>
              <dd>{num(s.seats - s.passes)}</dd>
            </div>
            <div>
              <dt>{tour ? 'Prepaid Passes' : 'Companion passes'}</dt>
              <dd>{num(tour ? s.passes : s.companions)}</dd>
            </div>
            {s.archived > 0 ? (
              <div>
                <dt>Archived tickets outside fill</dt>
                <dd>{num(s.archived)}</dd>
              </div>
            ) : null}
          </dl>
        </>
      )}
    </section>
  );
}
function Sales({ s, label, schedule }: { s: Stats; label: string; schedule: boolean }) {
  const sales = s.sales;
  const full = s.booked > 0 && s.covered === s.booked && sales !== null;
  const extra = full ? totalSales(sales) : null;
  const combined = extra !== null && s.net !== null ? s.net + extra : null;
  return (
    <div className="xp-sales">
      <h3>{label}</h3>
      {!s.booked ? (
        <span className="muted">No booked sessions</span>
      ) : (
        <>
          <div className="xp-caption">
            {schedule
              ? num(s.matched) + ' of ' + num(s.booked) + ' booked sessions matched to a guide'
              : 'Guide schedule unavailable'}
          </div>
          <div className="xp-caption">
            {s.covered} of {s.booked} sessions verified in Toast
            {s.review ? ' · ' + s.review + ' need review' : ''}
          </div>
          {!sales ? (
            <p className="xp-pending">Sales pending verification</p>
          ) : (
            <>
              {!full ? <p className="xp-pending">Partial coverage · verified sessions only</p> : null}
              <dl className="xp-list">
                <div>
                  <dt>Bar</dt>
                  <dd>{money(sales.bar)}</dd>
                </div>
                <div>
                  <dt>Spirit Shop</dt>
                  <dd>{money(sales.bottles + sales.merch + sales.shopOther)}</dd>
                </div>
                <div>
                  <dt>Guide-attributed net</dt>
                  <dd>{money(totalSales(sales))}</dd>
                </div>
                {full ? (
                  <>
                    <div>
                      <dt>Tickets + attributed sales</dt>
                      <dd>{money(combined)}</dd>
                    </div>
                    <div>
                      <dt>Total per booked ticket</dt>
                      <dd>{money(combined === null ? null : combined / s.tickets)}</dd>
                    </div>
                    <div>
                      <dt>Total per session</dt>
                      <dd>{money(combined === null ? null : combined / s.sessions)}</dd>
                    </div>
                  </>
                ) : null}
              </dl>
              <details>
                <summary>Spirit Shop breakdown</summary>
                <dl className="xp-list">
                  <div>
                    <dt>Bottles</dt>
                    <dd>{money(sales.bottles)}</dd>
                  </div>
                  <div>
                    <dt>Merchandise</dt>
                    <dd>{money(sales.merch)}</dd>
                  </div>
                  <div>
                    <dt>Other retail</dt>
                    <dd>{money(sales.shopOther)}</dd>
                  </div>
                </dl>
              </details>
            </>
          )}
        </>
      )}
    </div>
  );
}

export function ExperienceReport({
  data,
  period,
  today = easternDay(new Date()),
}: {
  data: Snapshot | null;
  period: Period;
  today?: string;
}) {
  const bounds = data ? plan(data.today) : null;
  const scope = data?.[period],
    s = scope?.current,
    prior = scope?.prior;
  const ticketNet =
    s && Object.values(s).some((r) => r.sessions)
      ? Object.values(s).reduce((n, r) => n + (r.net ?? 0), 0)
      : null;
  const stale = data && today !== data.today;
  return (
    <div className="analytics-workspace xp-report">
      <PageHeader
        title="Experiences"
        meta={
          data && bounds ? (
            <span>{span(bounds[period].current)} · Compared with the same period last year</span>
          ) : null
        }
        actions={
          data ? (
            <nav className="xp-switch" aria-label="Reporting period">
              {periods.map((v) => (
                <Link
                  key={v}
                  href={'/analytics/experiences?period=' + v}
                  prefetch={false}
                  aria-current={period === v ? 'page' : undefined}
                >
                  {labels[v]}
                </Link>
              ))}
            </nav>
          ) : null
        }
      />
      {!data || !bounds || !s || !prior ? (
        <EmptyState
          title="No experience report yet"
          description="An Echo admin can check the Eventbrite connection and run the initial experience refresh."
        />
      ) : (
        <>
          <div className="xp-note" role="status">
            <strong>
              {stale ? 'Last saved report · ' : ''}
              {data.source === 'snapshot' ? 'Verified snapshot' : 'Updated'} {date(data.today)}
            </strong>
            <span>Eventbrite net sales by event date · Bookings measure reserved spots</span>
          </div>
          <div className="xp-pair">
            <Side s={s.tour} p={prior.tour} tour />
            <Side s={s.byob} p={prior.byob} />
          </div>
          <div className="xp-total">
            <span>
              Private BYOB · {s.private.sessions} {s.private.sessions === 1 ? 'session' : 'sessions'}{' '}
              <strong>{money(s.private.net)}</strong>
            </span>
            <span>
              All tour and BYOB tickets, net <strong>{money(ticketNet)}</strong>
            </span>
          </div>
          <section className="card dashboard-panel">
            <SectionHeading title="Next 30 Days" description={span(bounds.future)} />
            <div className="xp-grid">
              <Capacity label="Tour seats" data={data.upcoming.tour} />
              <Capacity label="BYOB bottling spots" data={data.upcoming.byob} />
              <Capacity label="Companion passes" data={data.upcoming.companions} />
            </div>
            {data.upcoming.hidden > 0 ? (
              <div className="xp-caption">
                {data.upcoming.hidden} {data.upcoming.hidden === 1 ? 'session has' : 'sessions have'} hidden
                ticket classes and {data.upcoming.hidden === 1 ? 'is' : 'are'} excluded.
              </div>
            ) : null}
          </section>
          <section className="card dashboard-panel">
            <SectionHeading title="Public BYOB fill by day of week" />
            {s.byob.sessions > 0 ? (
              <div className="xp-grid">
                {s.byob.byDay.map((v, i) =>
                  v.capacity ? <Capacity key={i} label={days[i]} data={v} /> : null,
                )}
              </div>
            ) : (
              <p className="xp-caption">No public BYOB sessions were offered in this period.</p>
            )}
          </section>
          <section className="card dashboard-panel">
            <SectionHeading
              title="Guide-attributed sales"
              description="Grandview · Orders assigned to the scheduled guide from 15 minutes before to 30 minutes after each session."
            />
            <div className="xp-pair">
              <Sales s={s.tour} label="Distillery Tours" schedule={data.schedule} />
              <Sales s={s.byob} label="Public BYOB" schedule={data.schedule} />
              {s.private.sessions > 0 ? (
                <Sales s={s.private} label="Private BYOB" schedule={data.schedule} />
              ) : null}
            </div>
            <details>
              <summary>How sales are counted</summary>
              <p>
                Only eligible items entered within the window count. An assigned server can differ from the
                person who entered an item. Generic bar tabs and ambiguous matches are excluded. Toast sales
                already appear in the venue totals.
              </p>
              <p>
                Combined amounts require coverage for every booked session. Ticket counts include all classes.
                BYOB fill uses general admission only. Each prepaid pass reserves one tour seat. Groupon
                vouchers, gift certificates and complimentary passes count as Prepaid Passes when booked
                through Eventbrite’s “I Already Have a Tour Pass” option. Ticket sales reflect Eventbrite
                receipts only.
              </p>
            </details>
          </section>
        </>
      )}
    </div>
  );
}
