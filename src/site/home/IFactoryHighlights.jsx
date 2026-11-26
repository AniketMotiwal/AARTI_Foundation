import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiStar } from 'react-icons/fi';
import { Button, Container, CountUp, Reveal, cx, formatDate } from '../ui';
import { entryById, highlights, latestReport, organisations, photosFor, reports, totals } from '../cpm/ifactoryReports';

const activitiesPage = '/cpm/ifactory/activities';
const firstReport = reports[reports.length - 1];
const since = `${firstReport.label.split(' ')[0]} ${firstReport.label.split(' ').pop()}`;

const stats = [
  { value: totals.visitors, label: 'Visitors' },
  { value: totals.trainings, label: 'Training sessions' },
  { value: totals.industries, label: 'Industry visits' },
  { value: totals.institutes, label: 'Institutes' },
];

const monthOf = (entryId) => reports.find((r) => [...r.trainings, ...r.visits].some((e) => e.id === entryId));

const AchievementCard = ({ h, featured, wide, delay }) => {
  const entry = entryById(h.entry);
  const photo = photosFor(h.entry)[0];
  const report = monthOf(h.entry);
  const to = report && report.id !== latestReport.id ? `${activitiesPage}?month=${report.id}` : activitiesPage;

  return (
    <Reveal delay={delay} className={cx(featured && 'sm:col-span-2 lg:row-span-2', wide && 'lg:col-span-2')}>
      <Link
        to={to}
        className={cx(
          'group relative flex h-full flex-col justify-end overflow-hidden rounded-3xl bg-brand-900 ring-1 ring-white/10 transition-shadow hover:ring-gold-400/60',
          featured ? 'min-h-[22rem] lg:min-h-0' : 'min-h-[15rem]'
        )}
      >
        {photo && (
          <img
            src={photo.src}
            alt={`${h.title} — ${entry?.org}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/55 to-brand-950/5" aria-hidden />

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-brand-950 shadow-lift">
          <FiStar className="h-3.5 w-3.5 fill-brand-950" aria-hidden />
          Key achievement
        </span>
        <FiArrowUpRight
          className="absolute right-4 top-4 h-9 w-9 rounded-full bg-white/10 p-2 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
          aria-hidden
        />

        <span className={cx('relative block', featured ? 'p-6 sm:p-8' : 'p-5')}>
          {entry && <span className="block text-xs font-semibold uppercase tracking-wider text-white/60">{formatDate(entry.date)}</span>}
          <span className={cx('mt-2 block font-display font-semibold leading-tight text-white', featured ? 'text-2xl sm:text-4xl' : 'text-lg')}>{h.title}</span>
          <span className={cx('mt-3 block font-semibold text-gold-400', featured ? 'text-lg sm:text-xl' : 'text-sm')}>{h.name}</span>
          <span className={cx('block text-white/70', featured ? 'text-sm sm:text-base' : 'text-xs')}>{h.role}</span>
        </span>
      </Link>
    </Reveal>
  );
};

/** Home-page band for the iFactory: running totals, key achievements and who has visited. */
const IFactoryHighlights = () => (
  <section id="ifactory" className="relative overflow-hidden bg-brand-950 py-16 text-white sm:py-20 lg:py-24">
    <div
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{
        backgroundImage:
          'radial-gradient(52rem 28rem at 100% 0%, rgba(18,205,244,0.18), transparent 60%), radial-gradient(40rem 26rem at 0% 100%, rgba(240,175,0,0.16), transparent 60%)',
      }}
      aria-hidden
    />
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px]" aria-hidden />

    <Container className="relative">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            iFactory activities · updated {latestReport.label}
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
            Industry leaders are coming to see <span className="text-gold-400">Industry 4.0</span> at work.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            The iFactory at CPM, IIT Roorkee — India’s MHI-funded smart factory line — hosts CEOs, industry delegations, institutes and defence teams for visits and hands-on training every month.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button to={activitiesPage}>All iFactory activities</Button>
          <Button to="/cpm/ifactory" variant="ghostLight">
            About the iFactory
          </Button>
        </div>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-brand-950/80 px-6 py-7 backdrop-blur">
            <dd className="font-display text-4xl font-semibold leading-none text-white sm:text-5xl">
              <CountUp value={s.value} />
            </dd>
            <dt className="mt-3 text-sm text-white/65">
              {s.label} <span className="text-white/40">since {since}</span>
            </dt>
          </div>
        ))}
      </dl>

      <div className="mt-14 flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl font-semibold sm:text-3xl">Key achievements</h3>
        <Link to={activitiesPage} className="hidden items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300 sm:inline-flex">
          Monthly reports <FiArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:auto-rows-[15rem] lg:grid-cols-4">
        {highlights.map((h, i) => (
          // With 4 cards the second spans two columns so the 4-column grid has no gap.
          <AchievementCard key={h.entry} h={h} featured={i === 0} wide={highlights.length === 4 && i === 1} delay={i * 70} />
        ))}
      </div>
    </Container>

    <div className="relative mt-14 border-y border-white/10 bg-white/[0.03] py-5">
      <p className="sr-only">Organisations that have visited or trained at the iFactory: {organisations.join(', ')}</p>
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]" aria-hidden>
        <div className="flex shrink-0 animate-logo-scroll items-center gap-10 pr-10">
          {[...organisations, ...organisations].map((o, i) => (
            <span key={`${o}-${i}`} className="flex shrink-0 items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-white/70">
              {o}
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default IFactoryHighlights;
