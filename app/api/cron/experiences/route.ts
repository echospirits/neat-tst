import { timingSafeEqual } from 'node:crypto';
import { isSideEffectEnabled, getAppEnvironment } from '../../../../lib/appEnvironment';
import { refreshExperiences } from '../../../../lib/experiences/service';
import { isExperienceRefreshHour } from '../../../../lib/experiences/model';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 300;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const actual = new TextEncoder().encode(request.headers.get('authorization') ?? '');
  const expected = new TextEncoder().encode('Bearer ' + secret);
  if (!secret || actual.length !== expected.length || !timingSafeEqual(actual, expected))
    return new Response(null, { status: 401 });
  const now = new Date();
  if (
    getAppEnvironment() !== 'production' ||
    !isSideEffectEnabled('cron') ||
    process.env.EXPERIENCES_SYNC_ENABLED !== 'true' ||
    !isExperienceRefreshHour(now)
  )
    return Response.json({ skipped: true });
  try {
    return Response.json(await refreshExperiences(now));
  } catch {
    return Response.json(
      { error: 'Experience refresh failed. Check the source connections.' },
      { status: 503 },
    );
  }
}
