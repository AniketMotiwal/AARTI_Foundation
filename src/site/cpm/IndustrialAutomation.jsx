import React from 'react';
import { FiArrowRight, FiBookOpen, FiBriefcase, FiCalendar, FiCpu, FiMapPin, FiMonitor, FiRadio, FiSettings, FiSliders, FiUsers } from 'react-icons/fi';
import { Button, Container, Reveal, Section, SectionHeading, cx } from '../ui';
import VisitsSection from '../VisitsSection';

// Copy for the Industrial Automation Lab (OMRON) at CPM.
// Keep claims general until the lab team confirms equipment, numbers and photos.
const topics = [
  { icon: FiCpu, title: 'PLC programming', text: 'Ladder logic and structured programming on industrial controllers — from first rung to a working sequence.' },
  { icon: FiMonitor, title: 'SCADA & HMI', text: 'Build operator screens, alarms and dashboards that monitor and control a live process.' },
  { icon: FiRadio, title: 'Sensors & instrumentation', text: 'Proximity, photoelectric and process sensors — wiring, configuration and troubleshooting.' },
  { icon: FiSliders, title: 'Drives & motion control', text: 'Motors, drives and motion sequences that move material through an automated cell.' },
  { icon: FiSettings, title: 'Industrial networking', text: 'Connect controllers, HMIs and devices so data flows from the machine to the control room.' },
  { icon: FiCpu, title: 'Link to the iFactory', text: 'Apply automation skills on the Intelligent Factory line next door — the same concepts at plant scale.' },
];

const flow = [
  { label: 'Sensors', note: 'Sense the process' },
  { label: 'PLC', note: 'Decide and control' },
  { label: 'Drives', note: 'Move the machine' },
  { label: 'HMI / SCADA', note: 'Monitor and operate' },
];

const audiences = [
  { icon: FiBookOpen, title: 'Students & faculty', text: 'Engineering and diploma students, faculty development programmes and academic batches.' },
  { icon: FiBriefcase, title: 'Industry & MSMEs', text: 'Upskilling for maintenance, controls and production engineers moving towards Industry 4.0.' },
  { icon: FiUsers, title: 'Government & defence', text: 'Customised exposure and training programmes for public-sector and defence teams.' },
];

const keywords = ['PLC', 'SCADA', 'HMI', 'Sensors', 'Drives', 'Motion Control', 'Industrial Networking', 'Industry 4.0'];

export const CpmIndustrialAutomation = () => (
  <>
    {/* Hero — no lab photos yet, so a typographic hero with a control-loop graphic */}
    <section className="relative overflow-hidden bg-brand-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ backgroundImage: 'radial-gradient(52rem 28rem at 90% 0%, rgba(18,205,244,0.25), transparent 60%), radial-gradient(40rem 24rem at 0% 110%, rgba(240,175,0,0.2), transparent 60%)' }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" aria-hidden />
      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <div>
          <p className="eyebrow mb-6 animate-fade-in !text-gold-400">Industrial Automation Lab · OMRON · CPM, IIT Roorkee</p>
          <h1 className="animate-fade-in font-display text-[2.4rem] font-semibold leading-[1.06] tracking-tight [animation-delay:80ms] sm:text-6xl">
            Learn the automation that runs modern plants.
          </h1>
          <p className="mt-6 max-w-xl animate-fade-in text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
            A hands-on lab built with OMRON industrial automation technology at the Centre for Precision Manufacturing — PLC programming, SCADA and HMI, sensors, drives and industrial networking, right next to the Intelligent Factory (iFactory).
          </p>
          <div className="mt-9 flex animate-fade-in flex-wrap gap-3 [animation-delay:240ms]">
            <Button to="/book-session?lab=automation&type=training">Book training</Button>
            <Button to="/book-session?type=visit" variant="ghostLight">
              Book a lab visit
            </Button>
          </div>
        </div>

        <div className="animate-fade-in rounded-3xl border border-white/10 bg-white/[0.04] p-6 [animation-delay:200ms] sm:p-8" aria-label="How an automated process is controlled">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">The control loop you’ll build</p>
          <ol className="mt-6 grid gap-3">
            {flow.map((s, i) => (
              <li key={s.label} className="flex items-center gap-4">
                <span className={cx('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-semibold', i % 2 ? 'bg-sky-brand text-brand-950' : 'bg-gold-500 text-brand-950')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3">
                  <span className="block font-semibold">{s.label}</span>
                  <span className="block text-sm text-white/60">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
      <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-sky-brand" aria-hidden />
    </section>

    <Section id="topics" className="scroll-mt-24">
      <SectionHeading
        eyebrow="What you learn"
        title="From a single sensor to a connected cell."
        lead="Training is practical and equipment-led: participants wire, program, test and troubleshoot real industrial hardware."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 50} className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 dark:bg-white/5 dark:text-gold-400">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{text}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-2">
        {keywords.map((k) => (
          <span key={k} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:bg-white/10 dark:text-gold-300">
            {k}
          </span>
        ))}
      </div>
    </Section>

    <Section tone="surface">
      <SectionHeading eyebrow="Who it’s for" title="Built for learners and industry alike." />
      <div className="grid gap-5 md:grid-cols-3">
        {audiences.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl border border-line bg-page p-6">
            <Icon className="h-6 w-6 text-brand-700 dark:text-gold-400" aria-hidden />
            <h3 className="mt-4 font-semibold text-ink">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
          </div>
        ))}
      </div>
    </Section>

    <VisitsSection lab="industrial-automation" title="Visits & training at the Industrial Automation Lab" lead="Training batches and visitors at the lab." />

    <Section>
      <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-700 px-6 py-12 text-white sm:px-12 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">Train your team in industrial automation.</h2>
          <p className="mt-3 text-white/80">Institutions and industry partners can book a training batch here — or a guided visit covering all three labs.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/book-session?lab=automation&type=training" icon={null}>
            <FiCalendar className="h-4 w-4" aria-hidden /> Book training
          </Button>
          <Button to="/cpm/ifactory" variant="ghostLight" icon={null}>
            <FiMapPin className="h-4 w-4" aria-hidden /> See the iFactory <FiArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </div>
    </Section>
  </>
);
