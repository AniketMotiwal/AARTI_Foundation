// Institutional variant of the AARTI home page (/institutional): brand-first hero,
// news up front, an ecosystem diagram and the board — the "official" feel of an IIT body.
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiCheckCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import {
  about,
  backers,
  board,
  centreTiles,
  ecosystem,
  focusAreas,
  heroSlides,
  impactStats,
  management,
  newsEvents,
  org,
} from '../content';
import { icons } from '../icons';
import { Button, Container, CountUp, Reveal, Section, cx } from '../ui';
import { Partners } from '../home/HomeSections';
import Purpose from '../home/Purpose';
import aartiLogo from '../../assets/site/logo-aarti.webp';

/* ---------------------------------------------------------------- */

/** Section title in the institutional style: small navy label with a gold rule, bold sans heading. */
const Heading = ({ label, title, lead, center = false, invert = false, action }) => (
  <div className={cx('mb-10 flex flex-col gap-6', center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between')}>
    <div className={cx('max-w-2xl', center && 'mx-auto')}>
      <p className={cx('flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em]', center && 'justify-center', invert ? 'text-gold-400' : 'text-brand-700 dark:text-gold-400')}>
        {label}
        <span className="h-0.5 w-14 rounded-full bg-gold-500" aria-hidden />
      </p>
      <h2 className={cx('mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl', invert ? 'text-white' : 'text-ink')}>{title}</h2>
      {lead && <p className={cx('mt-3 text-base leading-relaxed', invert ? 'text-white/70' : 'text-ink-soft')}>{lead}</p>}
    </div>
    {action}
  </div>
);

const TricolourRule = () => (
  <div className="flex h-1.5" aria-hidden>
    <span className="flex-1 bg-[#FF9933]" />
    <span className="flex-1 bg-white" />
    <span className="flex-1 bg-[#138808]" />
  </div>
);

/* ---------------------------------------------------------------- */

const supporters = backers.filter((b) => b.name !== 'IIT Roorkee');

const BrandHero = () => (
  <section className="relative isolate overflow-hidden bg-brand-950 text-white" aria-label="AARTI Foundation">
    <img
      src={heroSlides[0].src}
      srcSet={`${heroSlides[0].srcSm} 828w, ${heroSlides[0].src} 1920w`}
      sizes="100vw"
      alt=""
      aria-hidden
      // eslint-disable-next-line react/no-unknown-property
      fetchpriority="high"
      className="absolute inset-0 -z-20 h-full w-full animate-hero-zoom object-cover"
    />
    <div
      className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(3,8,52,0.95)_0%,rgba(3,8,52,0.82)_45%,rgba(3,8,52,0.45)_100%)]"
      aria-hidden
    />

    <Container className="grid grid-cols-1 items-center gap-12 py-14 sm:py-20 lg:min-h-[640px] lg:grid-cols-12">
      <div className="min-w-0 animate-fade-in lg:col-span-6">
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-paper p-2 shadow-lift ring-4 ring-gold-500/70 sm:h-32 sm:w-32">
            <img src={aartiLogo} alt="AARTI Foundation logo" className="h-full w-full object-contain" />
          </span>
          <div className="min-w-0">
            <h1 className="text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
              AARTI <span className="text-gold-400">Foundation</span>
            </h1>
            <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-sm sm:tracking-[0.18em]">Industry Accelerator · IIT Roorkee</p>
          </div>
        </div>
        <p className="mt-8 max-w-xl text-lg font-medium leading-relaxed text-white/90 sm:text-xl">{org.expansion}</p>
        <p className="mt-3 max-w-xl leading-relaxed text-white/70">
          A Section 8 company taking Indian innovation from the lab to the factory floor — accelerating start-ups,
          solving industry problems and building the skills behind a self-reliant India.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/about">About AARTI</Button>
          <Button to="/contact" variant="ghostLight">
            Partner with us
          </Button>
        </div>
      </div>

      <div className="min-w-0 animate-fade-in [animation-delay:150ms] lg:col-span-6">
        <div className="flex w-fit max-w-full items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-lift sm:gap-4 sm:px-5 lg:ml-auto">
          <span className="text-[0.62rem] font-bold uppercase leading-tight tracking-[0.14em] text-ink-soft">
            Supported
            <br />
            by
          </span>
          {supporters.map((b, i) => (
            <React.Fragment key={b.name}>
              {i > 0 && <span className="h-10 w-px bg-line" aria-hidden />}
              <img src={b.logo} alt={b.name} className="h-9 w-auto max-w-[7.5rem] object-contain sm:h-11 sm:max-w-[9rem]" />
            </React.Fragment>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          {centreTiles.map((c) => (
            <li key={c.code}>
              <Link to={c.to} className="group block overflow-hidden rounded-2xl bg-paper shadow-lift transition-transform duration-300 hover:-translate-y-1">
                <span className="block aspect-[16/10] overflow-hidden">
                  <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="flex items-center justify-between gap-2 border-t-4 border-gold-500 bg-brand-900 px-3 py-2.5 text-white">
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{c.code}</span>
                    <span className="block truncate text-[0.7rem] text-white/70">{c.name}</span>
                  </span>
                  <FiArrowUpRight className="h-4 w-4 shrink-0 text-gold-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
    <TricolourRule />
  </section>
);

/* ---------------------------------------------------------------- */

const NewsCard = ({ item }) => {
  const Icon = icons.award;
  return (
    <Link to={item.to} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-page shadow-card transition-shadow hover:shadow-lift">
      <span className="relative block aspect-[4/3] overflow-hidden bg-brand-900">
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <span className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,rgba(240,175,0,0.25),transparent_60%)] text-gold-400">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper p-2">
              <img src={aartiLogo} alt="" className="h-full w-full object-contain" />
            </span>
            <Icon className="h-5 w-5" aria-hidden />
          </span>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-950">{item.tag}</span>
      </span>
      <span className="flex flex-1 flex-col border-t-4 border-brand-700 p-5 dark:border-gold-500">
        {item.date && <span className="text-xs font-semibold text-ink-soft">{item.date}</span>}
        <span className="mt-1 font-bold leading-snug text-ink">{item.title}</span>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700 dark:text-gold-400">
          Read more <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
};

const NewsEvents = () => {
  const track = useRef(null);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.9, behavior: 'smooth' });
  const arrow = 'flex h-11 w-11 items-center justify-center rounded-full border border-line bg-page text-ink transition-colors hover:border-brand-700 hover:bg-brand-700 hover:text-white';
  return (
    <Section tone="surface" id="news">
      <Heading
        label="News & Events"
        title="Latest from AARTI"
        action={
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} className={arrow} aria-label="Previous news">
              <FiChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} className={arrow} aria-label="Next news">
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>
        }
      />
      <ul ref={track} className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {newsEvents.map((n) => (
          <li key={n.title} className="w-[82%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
            <NewsCard item={n} />
          </li>
        ))}
      </ul>
    </Section>
  );
};

/* ---------------------------------------------------------------- */

/** AARTI at the centre, stakeholders around it, joined by flowing dashed lines. */
const EcosystemDiagram = () => {
  const n = ecosystem.length;
  const nodes = ecosystem.map((e, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { ...e, x: 50 + 37 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
  });
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-hidden rounded-3xl bg-brand-950 shadow-lift">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(240,175,0,0.18),transparent_55%)]" aria-hidden />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="37" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="0.3" />
        {nodes.map((p) => (
          <line key={p.label} x1="50" y1="50" x2={p.x} y2={p.y} stroke="#FAC12E" strokeOpacity="0.55" strokeWidth="0.35" strokeDasharray="1 1" className="animate-dash-flow motion-reduce:animate-none" />
        ))}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold-500/20 [animation-duration:2.5s] motion-reduce:hidden" aria-hidden />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-paper p-[12%] shadow-lift ring-4 ring-gold-500">
          <img src={aartiLogo} alt="AARTI Foundation" className="h-full w-full object-contain" />
        </span>
      </div>
      <ul>
        {nodes.map((p) => {
          const Icon = icons[p.icon];
          return (
            <li key={p.label} className="absolute flex w-[22%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper text-brand-700 shadow-card ring-2 ring-gold-500/60 sm:h-12 sm:w-12">
                {Icon && <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />}
              </span>
              <span className="mt-1.5 text-[0.58rem] font-semibold leading-tight text-white sm:text-xs">{p.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const WhoWeAre = () => (
  <Section id="about">
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <Heading label="About us" title="Who we are" />
        <div className="space-y-4 leading-relaxed text-ink-soft">
          {about.intro.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
          {focusAreas.map((f) => (
            <li key={f.slug}>
              <Link to={f.to} className="group flex items-center gap-2.5 font-semibold text-ink hover:text-brand-700 dark:hover:text-gold-400">
                <FiCheckCircle className="h-5 w-5 shrink-0 text-gold-600" aria-hidden />
                {f.title}
              </Link>
            </li>
          ))}
        </ul>
        <Button to="/about" variant="navy" className="mt-9">
          More about AARTI
        </Button>
      </Reveal>
      <Reveal delay={120}>
        <EcosystemDiagram />
      </Reveal>
    </div>
  </Section>
);

/* ---------------------------------------------------------------- */

const ImpactBand = () => (
  <section className="bg-brand-900 py-14 text-white" aria-label="Impact">
    <Container>
      <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
        {impactStats.map((s) => (
          <div key={s.label} className="border-l-4 border-gold-500 pl-5">
            <dd className="text-4xl font-extrabold text-gold-400 sm:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </dd>
            <dt className="mt-2 text-sm leading-snug text-white/75">{s.label}</dt>
          </div>
        ))}
      </dl>
    </Container>
  </section>
);

const OurCentres = () => (
  <Section tone="surface">
    <Heading label="Centres" title="Labs and centres of excellence" lead="Where AARTI's programmes, training and research happen at IIT Roorkee." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {centreTiles.map((c, i) => (
        <Reveal key={c.code} delay={i * 70}>
          <Link to={c.to} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-page shadow-card transition-shadow hover:shadow-lift">
            <span className="block aspect-[4/3] overflow-hidden">
              <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </span>
            <span className="flex flex-1 flex-col border-t-4 border-gold-500 p-5">
              <span className="text-xl font-extrabold text-brand-700 dark:text-gold-400">{c.code}</span>
              <span className="mt-1 text-sm text-ink-soft">{c.name}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-ink">
                Visit <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  </Section>
);

const BoardGrid = () => {
  const people = [...board, ...management];
  return (
    <Section id="board">
      <Heading center label="Team" title="Board & leadership" />
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
        {people.map((p, i) => (
          <Reveal as="li" key={p.name} delay={i * 50}>
            <Link to="/team" className="group flex h-full flex-col items-center overflow-hidden rounded-2xl border border-line bg-surface text-center shadow-card transition-shadow hover:shadow-lift">
              <span className="mt-6 block h-28 w-28 overflow-hidden rounded-full bg-paper ring-4 ring-gold-500/70 sm:h-36 sm:w-36">
                <img src={p.img} alt={`Portrait of ${p.name}`} loading="lazy" className="h-full w-full object-cover object-top" />
              </span>
              <span className="mt-5 w-full flex-1 bg-brand-900 px-3 py-4 text-white">
                <span className="block font-bold text-gold-400 sm:text-lg">{p.name}</span>
                <span className="mt-0.5 block text-xs font-semibold uppercase tracking-wider text-white">{p.role}</span>
                <span className="mt-1 block text-xs leading-snug text-white/70">{p.affiliation}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Button to="/team" variant="outline">
          View the full team
        </Button>
      </div>
    </Section>
  );
};

/* ---------------------------------------------------------------- */

const HomeInstitutional = () => (
  <>
    <BrandHero />
    <NewsEvents />
    <WhoWeAre />
    <ImpactBand />
    <Purpose heading={<Heading center label="Our purpose" title="Values, vision & mission" />} />
    <OurCentres />
    <BoardGrid />
    <Partners />
  </>
);

export default HomeInstitutional;
