import React, { useEffect, useState } from 'react';
import { FiAward, FiBriefcase, FiPause, FiPlay, FiSend } from 'react-icons/fi';
import { backers, heroSlides, impactStats } from '../content';
import { Button, Container, CountUp, cx } from '../ui';

const SLIDE_MS = 7000;
const WORD_MS = 2800;

// Last line of the headline cycles through what AARTI turns research into.
const outcomes = ['Indian industry.', 'new start-ups.', 'smart villages.', 'skilled talent.'];

// Government and industry bodies behind AARTI, shown in the hero (IIT Roorkee mark intentionally omitted).
const supporters = backers.filter((b) => b.name !== 'IIT Roorkee');

const SupportedBy = ({ className }) => (
  <div className={cx('flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-lift sm:gap-4', className)}>
    <span className="text-[0.62rem] font-semibold uppercase leading-tight tracking-[0.14em] text-ink-soft">
      Supported
      <br />
      by
    </span>
    {supporters.map((b, i) => (
      <React.Fragment key={b.name}>
        {i > 0 && <span className="h-10 w-px bg-line" aria-hidden />}
        <img src={b.logo} alt={b.name} className="h-9 w-auto min-w-0 max-w-[7.5rem] object-contain sm:h-11 sm:max-w-[9rem]" />
      </React.Fragment>
    ))}
  </div>
);

// Recognitions shown as badges under the call-to-action buttons.
const badges = [
  { icon: FiAward, label: 'First prize', text: 'NSE Social Stock Exchange' },
  { icon: FiBriefcase, label: 'MHI', text: 'Industry Accelerator' },
  { icon: FiSend, label: 'DGCA', text: 'Approved RPTO' },
];

export const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    setReduce(mq.matches);
    const onChange = (e) => setReduce(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduce;
};

const RotatingWord = ({ paused }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setI((n) => (n + 1) % outcomes.length), WORD_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <span className="block">
      <span className="sr-only">{outcomes[0]}</span>
      <span className="grid" aria-hidden>
        {outcomes.map((w, n) => (
          <span
            key={w}
            className={cx(
              'relative w-fit pb-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:1/1]',
              n === i ? 'translate-y-0 opacity-100 blur-0' : n === (i - 1 + outcomes.length) % outcomes.length ? '-translate-y-6 opacity-0 blur-sm' : 'translate-y-6 opacity-0 blur-sm'
            )}
          >
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-sky-brand bg-clip-text italic text-transparent">{w}</span>
            {n === i && (
              <svg className="absolute bottom-0 left-0 h-3 w-full text-gold-400" viewBox="0 0 300 12" fill="none" preserveAspectRatio="none">
                <path
                  d="M2 9 C 60 2, 140 2, 298 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  vectorEffect="non-scaling-stroke"
                  className={paused ? undefined : 'animate-draw'}
                  style={paused ? undefined : { strokeDashoffset: 1 }}
                />
              </svg>
            )}
          </span>
        ))}
      </span>
    </span>
  );
};

const Hero = () => {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const playing = !userPaused && !reduce;

  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, playing]);

  // Only download the visible slide and the next one; the first preload waits until the page has settled.
  const [mounted, setMounted] = useState(() => new Set([0]));
  useEffect(() => {
    const t = setTimeout(
      () => setMounted((s) => new Set([...s, index, (index + 1) % heroSlides.length])),
      index === 0 ? 2500 : 0
    );
    return () => clearTimeout(t);
  }, [index]);

  const slide = heroSlides[index];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-950 text-white" aria-label="Introduction">
        {/* Ambient backdrop: a soft, blurred copy of the current photo plus glow and grid */}
        {mounted.has(index) && (
          <img
            key={`bg-${slide.src}`}
            src={slide.srcSm}
            alt=""
            aria-hidden
            className="absolute inset-0 -z-30 h-full w-full scale-110 animate-fade-in object-cover opacity-25 blur-3xl"
          />
        )}
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(110deg,rgba(3,8,52,0.98)_0%,rgba(3,8,52,0.9)_45%,rgba(3,8,52,0.75)_100%)]" aria-hidden />
        <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[34rem] w-[34rem] animate-drift rounded-full bg-gold-500/20 blur-[120px]" aria-hidden />
        <div className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[38rem] w-[38rem] animate-drift rounded-full bg-sky-brand/20 blur-[130px] [animation-delay:-11s]" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,black,transparent)]"
          aria-hidden
        />

        <Container className="relative grid items-center gap-12 pb-32 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-36 lg:pt-20">
          {/* Left: message */}
          <div className="min-w-0">
            <p className="mb-7 inline-flex w-fit animate-fade-in items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pl-2 pr-4 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-gold-300 backdrop-blur-sm sm:text-xs sm:tracking-[0.16em]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-400" />
              </span>
              Industry Accelerator of IIT Roorkee
            </p>

            <h1 className="animate-fade-in font-display text-[2.45rem] font-semibold leading-[1.05] tracking-tight [animation-delay:80ms] sm:text-6xl lg:text-[3.3rem] xl:text-[4rem]">
              Where IIT Roorkee research becomes
              <RotatingWord paused={reduce} />
            </h1>

            <p className="mt-6 max-w-xl animate-fade-in text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
              AARTI — Automotive and Allied Research and Technology Innovation — takes deep-tech from lab to market:
              accelerating start-ups, solving industry problems and building the skills behind a self-reliant India.
            </p>

            <div className="mt-8 flex animate-fade-in flex-wrap gap-3 [animation-delay:240ms]">
              <Button to="/about" className="shadow-[0_10px_40px_-10px_rgba(240,175,0,0.7)]">
                Discover AARTI
              </Button>
              <Button to="/contact" variant="ghostLight" className="backdrop-blur-sm">
                Partner with us
              </Button>
              <Button to="/cpm" variant="ghostLight" className="backdrop-blur-sm">
                Explore CPM
              </Button>
            </div>

            <ul className="mt-9 flex animate-fade-in flex-wrap gap-3 [animation-delay:320ms]">
              {badges.map(({ icon: Icon, label, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] py-2 pl-2 pr-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold-500 text-brand-950">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-300">{label}</span>
                    <span className="block text-sm font-medium text-white">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: clear photo slider in a frame */}
          <div className="min-w-0 animate-fade-in [animation-delay:200ms]">
            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-gradient-to-br from-gold-500/40 via-transparent to-sky-brand/40 blur-xl" aria-hidden />
              <figure className="relative overflow-hidden rounded-[1.75rem] bg-brand-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15">
                <div className="relative aspect-[4/3]">
                  {heroSlides.map((s, i) =>
                    mounted.has(i) ? (
                      <img
                        key={s.src}
                        src={s.src}
                        srcSet={`${s.srcSm} 828w, ${s.src} 1920w`}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        alt={s.caption}
                        // React 18 doesn't know fetchPriority yet; the lowercase attribute passes through to the DOM
                        // eslint-disable-next-line react/no-unknown-property
                        fetchpriority={i === 0 ? 'high' : 'low'}
                        decoding={i === 0 ? 'sync' : 'async'}
                        style={s.position ? { objectPosition: s.position } : undefined}
                        className={cx(
                          'absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out',
                          i === index ? 'opacity-100' : 'opacity-0',
                          i === index && playing && 'animate-hero-zoom'
                        )}
                      />
                    ) : null
                  )}

                  {slide.tag && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-gold-500 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand-950 shadow-lg">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-950/60 motion-reduce:hidden" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-950" />
                      </span>
                      {slide.tag}
                    </span>
                  )}

                </div>
                {/* Caption, progress and pause — below the photo */}
                <figcaption className="border-t border-white/10 bg-brand-900/95 px-5 py-4 sm:px-6">
                  <p className="text-sm font-medium leading-snug text-white sm:text-[0.95rem]" aria-live="polite">
                    {slide.caption}
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    {heroSlides.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Show photo ${i + 1}: ${s.caption}`}
                        aria-current={i === index}
                        className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                      >
                        <span
                          className={cx('absolute inset-y-0 left-0 rounded-full bg-gold-400', i === index ? 'w-full' : i < index ? 'w-full opacity-50' : 'w-0')}
                          style={i === index && playing ? { animation: `loading-progress ${SLIDE_MS}ms linear` } : undefined}
                        />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setUserPaused((p) => !p)}
                      className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/30 text-white/90 hover:bg-white/15"
                      aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                    >
                      {playing ? <FiPause className="h-3.5 w-3.5" /> : <FiPlay className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </figcaption>
              </figure>
            </div>
            <SupportedBy className="mx-auto mt-6 w-fit max-w-full lg:ml-auto lg:mr-0" />
          </div>
        </Container>
      </section>

      {/* Muted backdrop so the stats card blends into the News section below */}
      <div className="flow-root bg-muted">
        <Container className="relative z-10 -mt-16 lg:-mt-20">
          <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-lift lg:grid-cols-4">
            {impactStats.map((s, i) => (
              <div
                key={s.label}
                className={cx(
                  'group relative flex flex-col gap-2 p-5 transition-colors sm:p-7',
                  i % 2 === 1 && 'border-l border-line',
                  i > 1 && 'border-t border-line lg:border-t-0',
                  i === 2 && 'lg:border-l'
                )}
              >
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-gold-500 to-sky-brand transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                <dt className="order-2 text-[0.82rem] leading-snug text-ink-soft sm:text-sm">{s.label}</dt>
                <dd className="order-1 font-display text-4xl font-semibold text-brand-700 dark:text-gold-400 sm:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </>
  );
};

export default Hero;
