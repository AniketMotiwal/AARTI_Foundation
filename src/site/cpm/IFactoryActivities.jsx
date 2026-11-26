import React, { useCallback, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCamera,
  FiClipboard,
  FiExternalLink,
  FiImage,
  FiUsers,
} from 'react-icons/fi';
import { Lightbox } from '../home/HomeSections';
import { Button, CountUp, PageHeader, Reveal, Section, SectionHeading, cx, formatDate } from '../ui';
import { org } from '../content';
import { cpmHome } from './content';
import { latestReport, photosFor, reports, totals, upcoming } from './ifactoryReports';

const requestLink = `mailto:${org.email}?subject=${encodeURIComponent('iFactory visit / training request')}`;

const statDefs = [
  { key: 'trainings', label: 'Training sessions', icon: FiBookOpen },
  { key: 'visitors', label: 'Visitors', icon: FiUsers },
  { key: 'industries', label: 'Industry visits', icon: FiBriefcase },
  { key: 'institutes', label: 'Educational institutes', icon: FiAward },
  { key: 'assessments', label: 'Maturity assessments', icon: FiClipboard },
];

const sectorStyles = {
  Academia: 'bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-200',
  Industry: 'bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-brand-100',
  Government: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200',
  Defence: 'bg-gold-100 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300',
};

const SectorTag = ({ sector }) => (
  <span className={cx('inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider', sectorStyles[sector])}>
    {sector}
  </span>
);

const StatTiles = ({ summary, invert = false, animate = false }) => (
  <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
    {statDefs.map(({ key, label, icon: Icon }, i) => (
      <div
        key={key}
        className={cx(
          'rounded-2xl p-5',
          invert ? 'border border-white/10 bg-white/[0.05]' : 'border border-line bg-surface',
          i === statDefs.length - 1 && 'col-span-2 sm:col-span-1'
        )}
      >
        <dt className={cx('flex items-center gap-2 text-xs font-semibold uppercase tracking-wider', invert ? 'text-white/60' : 'text-ink-soft')}>
          <Icon className={cx('h-4 w-4', invert ? 'text-gold-400' : 'text-brand-500 dark:text-gold-400')} aria-hidden />
          {label}
        </dt>
        <dd className={cx('mt-3 font-display text-4xl font-semibold leading-none', invert ? 'text-white' : 'text-ink')}>
          {animate ? <CountUp value={summary[key]} /> : <span className="tabular-nums">{summary[key]}</span>}
        </dd>
      </div>
    ))}
  </dl>
);

/** One training session or visit, with its photos. */
const ActivityCard = ({ entry, kind, delay }) => {
  const caption = `${entry.org} · ${formatDate(entry.date)}`;
  const photos = useMemo(() => photosFor(entry.id, caption), [entry.id, caption]);
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + photos.length) % photos.length), [photos.length]);

  return (
    <Reveal as="article" delay={delay} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      {photos.length > 0 ? (
        <div className="relative">
          <button type="button" onClick={() => setOpen(0)} className="group block aspect-[16/10] w-full overflow-hidden bg-muted" aria-label={`Open photos: ${entry.org}`}>
            <img src={photos[0].src} alt={caption} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          </button>
          {photos.length > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-1.5">
              {photos.slice(1, 4).map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setOpen(i + 1)}
                  className="relative h-11 w-11 overflow-hidden rounded-lg ring-2 ring-white/90 sm:h-12 sm:w-12"
                  aria-label={`Open photo ${i + 2} of ${photos.length}: ${entry.org}`}
                >
                  <img src={p.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            <FiCamera className="h-3.5 w-3.5" aria-hidden />
            {photos.length} photo{photos.length > 1 ? 's' : ''}
          </span>
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-700 to-brand-950 text-white/70">
          <FiImage className="h-8 w-8" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wider">{entry.drive ? 'Photos in the album' : 'Photos to be added'}</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-gold-400">
            <FiCalendar className="h-4 w-4" aria-hidden />
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
          </span>
          <span className="text-line" aria-hidden>
            •
          </span>
          <SectorTag sector={entry.sector} />
        </div>
        <h4 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">{entry.org}</h4>
        <ul className="mt-2 space-y-1 text-sm leading-relaxed text-ink-soft">
          {entry.people.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm font-semibold text-ink">
            <FiUsers className="h-4 w-4 text-ink-soft" aria-hidden />
            {entry.participants} {kind === 'training' ? (entry.participants === 1 ? 'participant' : 'participants') : entry.participants === 1 ? 'visitor' : 'visitors'}
          </span>
          {entry.drive && (
            <a
              href={entry.drive}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-500 dark:text-gold-400 dark:hover:text-gold-300"
            >
              Full photo album
              <FiExternalLink className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
      </div>
      {open !== null && createPortal(<Lightbox items={photos} index={open} onClose={close} onStep={step} />, document.body)}
    </Reveal>
  );
};

const ActivityGroup = ({ title, icon: Icon, items, kind }) =>
  items.length > 0 && (
    <div className="mt-14">
      <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold text-ink">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-brand-950">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        {title}
        <span className="rounded-full bg-muted px-2.5 py-0.5 font-sans text-sm font-semibold text-ink-soft">{items.length}</span>
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((e, i) => (
          <ActivityCard key={e.id} entry={e} kind={kind} delay={(i % 3) * 60} />
        ))}
      </div>
    </div>
  );

/** The month's activities in the same row-per-activity form as the submitted report. */
const ReportTable = ({ report }) => {
  const rows = [
    ...report.trainings.map((e) => ({ ...e, type: 'Training' })),
    ...report.visits.map((e) => ({ ...e, type: 'Visit' })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="mt-14">
      <h3 className="mb-6 flex items-center gap-3 font-display text-2xl font-semibold text-ink">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-brand-950">
          <FiClipboard className="h-5 w-5" aria-hidden />
        </span>
        Report table — {report.label}
      </h3>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[46rem] text-left text-sm">
          <thead className="bg-brand-700 text-white dark:bg-brand-900">
            <tr>
              {['Sr.', 'Date', 'Type', 'Organisation', 'Visitors / delegation', 'Persons', 'Photographs'].map((h) => (
                <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r, i) => (
              <tr key={r.id} className="align-top odd:bg-page/60">
                <td className="px-4 py-3 tabular-nums text-ink-soft">{i + 1}</td>
                <td className="whitespace-nowrap px-4 py-3 text-ink">{formatDate(r.date)}</td>
                <td className="px-4 py-3">
                  <span
                    className={cx(
                      'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      r.type === 'Training' ? 'bg-gold-100 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300' : 'bg-brand-50 text-brand-700 dark:bg-white/10 dark:text-brand-100'
                    )}
                  >
                    {r.type}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold text-ink">{r.org}</td>
                <td className="px-4 py-3 text-ink-soft">{r.people.join('; ')}</td>
                <td className="px-4 py-3 tabular-nums text-ink">{r.participants}</td>
                <td className="px-4 py-3">
                  {r.drive ? (
                    <a href={r.drive} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-gold-400">
                      Album <FiExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-ink-soft">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-line bg-muted/60">
            <tr>
              <td colSpan={5} className="px-4 py-3 text-right font-semibold text-ink">
                Total visitors
              </td>
              <td className="px-4 py-3 font-semibold tabular-nums text-ink">{rows.reduce((s, r) => s + r.participants, 0)}</td>
              <td />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        Maturity assessments this period: <strong className="text-ink">{report.summary.assessments === 0 ? 'none' : report.summary.assessments}</strong>
      </p>
    </div>
  );
};

const Upcoming = () => (
  <Section tone="surface" id="upcoming">
    <SectionHeading
      eyebrow="Coming up"
      title="Upcoming trainings, events & visits"
      lead="Planned sessions at the iFactory, IIT Roorkee. This list is refreshed every month."
    />
    {upcoming.length > 0 ? (
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {upcoming.map((u) => (
          <li key={u.id} className="flex gap-4 rounded-2xl border border-line bg-page p-5">
            <span className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-700 text-white">
              <span className="text-xs font-semibold uppercase">{new Date(`${u.date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</span>
              <span className="font-display text-2xl font-semibold leading-none">{new Date(`${u.date}T00:00:00`).getDate()}</span>
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-gold-400">{u.type}</p>
              <p className="mt-1 font-semibold text-ink">{u.title}</p>
              {u.participants && <p className="mt-1 text-sm text-ink-soft">{u.participants} participants expected</p>}
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-dashed border-brand-300 bg-page p-8 dark:border-white/20 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300">
            <FiCalendar className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <p className="font-display text-xl font-semibold text-ink">Next sessions are being scheduled.</p>
            <p className="mt-1 max-w-xl text-ink-soft">
              Confirmed trainings, events, visits and maturity assessments will be listed here. Institutions and industry teams can book a slot now.
            </p>
          </div>
        </div>
        <Button to={requestLink} variant="navy" icon="external">
          Book a session
        </Button>
      </div>
    )}
  </Section>
);

export const CpmIFactoryActivities = () => {
  const [params, setParams] = useSearchParams();
  const active = reports.find((r) => r.id === params.get('month')) || latestReport;

  const select = (id) => {
    const next = new URLSearchParams(params);
    if (id === latestReport.id) next.delete('month');
    else next.set('month', id);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageHeader
        eyebrow="iFactory · Monthly activity report"
        title="iFactory Activities"
        lead="Trainings, industry and institutional visits, and maturity assessments at the iFactory — the Smart Factory Emulation Platform at CPM, IIT Roorkee. Updated every month."
        home={cpmHome}
        crumbs={[{ label: 'iFactory', to: '/cpm/ifactory' }]}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button to="#reports">See {latestReport.label}</Button>
          <Button to="#upcoming" variant="ghostLight">
            Upcoming
          </Button>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-gold-400" aria-hidden />
            Last updated: {latestReport.label}
          </span>
        </div>
      </PageHeader>

      <Section tone="navy" className="!py-14 sm:!py-16">
        <p className="eyebrow mb-6 !text-gold-400">
          Since {reports[reports.length - 1].label.split(' ')[0]} {reports[reports.length - 1].label.split(' ').pop()} · all reports combined
        </p>
        <StatTiles summary={totals} invert animate />
      </Section>

      <Upcoming />

      <Section id="reports">
        <SectionHeading
          eyebrow="Monthly reports"
          title="What happened at the iFactory"
          lead="Select a month to see every training session and visit, with names, dates and photographs."
        />

        <div role="tablist" aria-label="Report month" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {reports.map((r) => {
            const selected = r.id === active.id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="report-panel"
                onClick={() => select(r.id)}
                className={cx(
                  'inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors',
                  selected
                    ? 'border-brand-700 bg-brand-700 text-white dark:border-gold-500 dark:bg-gold-500 dark:text-brand-950'
                    : 'border-line bg-surface text-ink hover:bg-muted'
                )}
              >
                {r.short}
                {r.id === latestReport.id && (
                  <span className={cx('rounded-full px-1.5 text-[0.65rem] uppercase tracking-wider', selected ? 'bg-white/20' : 'bg-gold-100 text-gold-800 dark:bg-gold-500/15 dark:text-gold-300')}>
                    Latest
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div id="report-panel" role="tabpanel" key={active.id} className="mt-10 animate-fade-in">
          <h3 className="mb-5 font-display text-3xl font-semibold text-ink">{active.label}</h3>
          <StatTiles summary={active.summary} />

          {active.achievements.length > 0 && (
            <div className="mt-10 rounded-3xl bg-brand-950 p-7 text-white sm:p-9">
              <p className="eyebrow mb-5 !text-gold-400">Key achievements</p>
              <ol className="grid gap-4 md:grid-cols-2">
                {active.achievements.map((a, i) => (
                  <li key={a} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500 font-display text-sm font-semibold text-brand-950">{i + 1}</span>
                    <span className="leading-relaxed text-white/85">{a}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <ActivityGroup title="Training sessions" icon={FiBookOpen} items={active.trainings} kind="training" />
          <ActivityGroup title="Visits" icon={FiUsers} items={active.visits} kind="visit" />
          <ReportTable report={active} />
        </div>
      </Section>

      <Section tone="muted">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-700 px-6 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Bring your team to the iFactory.</h2>
            <p className="mt-3 text-white/80">Colleges, industry and government teams can request a guided visit, a hands-on training session or a maturity assessment.</p>
          </div>
          <Button to={requestLink} icon="external">
            Request a visit
          </Button>
        </div>
      </Section>
    </>
  );
};
