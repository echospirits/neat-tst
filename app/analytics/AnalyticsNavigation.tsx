import Link from 'next/link';
import { analyticsHref, type Filters } from '../../lib/analytics/model';

const views = [
  { id: 'sales', label: 'Sales Overview' },
  { id: 'accounts', label: 'Account Performance' },
  { id: 'activity', label: 'Activity & Effectiveness' },
];

export function AnalyticsNavigation({ filters, social, forecasting, experiences }: {
  experiences?: 'available' | 'current';
  filters?: Filters;
  social: boolean;
  forecasting: boolean;
}) {
  return <nav aria-label="Analytics reports" className="analytics-tabs">
    {views.map(view => <Link key={view.id}
      href={filters ? analyticsHref(filters, { view: view.id, page: 1 }) : `/analytics?view=${view.id}`}
      aria-current={filters?.view === view.id ? 'page' : undefined}
    >{view.label}</Link>)}
    {experiences ? <Link href="/analytics/experiences" aria-current={experiences==='current'?'page':undefined} prefetch={false}>Experiences</Link> : null}
    {social ? <Link href="/analytics/instagram" prefetch={false}>Social Media Analytics</Link> : null}
    {forecasting ? <Link href="/analytics/production">Production Forecasting</Link> : null}
  </nav>;
}
