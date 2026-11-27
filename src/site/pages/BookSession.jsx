import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiClock,
  FiCpu,
  FiLayers,
  FiLoader,
  FiMail,
  FiMapPin,
  FiSend,
  FiShield,
  FiUsers,
  FiZap,
} from 'react-icons/fi';
import { FaRobot } from 'react-icons/fa6';
import { org } from '../content';
import { Container, Section, SectionHeading, cx } from '../ui';
import ifactoryImg from '../../assets/site/cpm-cobot.webp';
import evLabImg from '../../assets/site/evlab-1.webp';

/* ------------------------------------------------------------------ */
/* Options                                                             */
/* ------------------------------------------------------------------ */

const sessionTypes = [
  { id: 'training', label: 'Training', icon: FiBookOpen, text: 'Hands-on, instructor-led programme on live industrial equipment.' },
  { id: 'visit', label: 'Visit', icon: FiMapPin, text: 'Guided tour of the lab with live demonstrations for your group.' },
];

const labs = [
  {
    id: 'ifactory',
    label: 'Smart Factory & Industrial Automation Lab',
    short: 'iFactory',
    note: 'CPM · MHI Smart Factory Emulation Platform',
    icon: FaRobot,
    image: ifactoryImg,
    keywords: ['PLC & SCADA', 'Cobots', 'Industrial IoT', 'MES', 'Digital Twin', 'Machine Vision'],
    topics: [
      'PLC programming',
      'SCADA & HMI',
      'Industrial IoT & sensors',
      'Collaborative robots (cobots)',
      'MES & digital traceability',
      'Digital twin & simulation',
      'Machine vision & quality',
      'Lean & Industry 4.0',
    ],
  },
  {
    id: 'ev',
    label: 'Electric Vehicle Lab',
    short: 'EV Lab',
    note: 'EV Multiskilling Lab · sponsored by ICICI Foundation',
    icon: FiZap,
    image: evLabImg,
    keywords: ['Battery Packs', 'BMS', 'Powertrain', 'Charging', 'EV Diagnostics', 'HIL Simulation'],
    topics: [
      'EV fundamentals',
      'Battery pack assembly',
      'Battery management systems (BMS)',
      'Cell testing & characterisation',
      'Motor & powertrain',
      'Charging infrastructure',
      'EV diagnostics & servicing',
      'Simulation & hardware-in-the-loop',
    ],
  },
];

const labChoices = [...labs.map((l) => ({ id: l.id, label: l.short, note: l.label })), { id: 'both', label: 'Both labs', note: 'Combined iFactory + EV Lab session' }];

const orgTypes = [
  { id: 'Educational organisation', icon: FiBookOpen, text: 'University, college, school or training institute' },
  { id: 'Industrial partner', icon: FiBriefcase, text: 'Company, MSME, OEM or start-up' },
  { id: 'Government / Defence', icon: FiShield, text: 'Ministry, PSU, armed forces or public body' },
  { id: 'Other', icon: FiUsers, text: 'NGO, association or individual group' },
];

const trainingDurations = ['Half day', '1 day', '2–3 days', '1 week', 'Custom programme'];
const visitFormats = ['Guided tour (1–2 hours)', 'Tour + live demonstration', 'Half-day exposure visit'];
const groupSizes = ['1–10', '11–25', '26–50', '51–100', '100+'];

const tickerWords = [
  'Industry 4.0', 'PLC & SCADA', 'Collaborative Robots', 'Industrial IoT', 'Digital Twin', 'MES', 'Machine Vision',
  'Battery Packs', 'BMS', 'EV Powertrain', 'Charging Infrastructure', 'Hardware-in-the-Loop', 'Smart Manufacturing', 'E-Mobility',
];

const highlights = [
  { icon: FiCpu, title: 'Live industrial equipment', text: 'Train on a working smart-factory line and full-scale EV rigs.' },
  { icon: FiUsers, title: 'Expert instructors', text: 'Sessions led by IIT Roorkee faculty, engineers and industry partners.' },
  { icon: FiLayers, title: 'Tailored to your group', text: 'Programmes shaped for students, faculty, engineers or defence teams.' },
  { icon: FiCheckCircle, title: 'Certificate of participation', text: 'Training participants receive an AARTI · IIT Roorkee certificate.' },
];

const nextSteps = [
  { icon: FiSend, title: 'You submit the request', text: 'It reaches the AARTI team instantly.' },
  { icon: FiMail, title: 'We confirm by email', text: 'Usually within 2–3 working days.' },
  { icon: FiCalendar, title: 'Your session is scheduled', text: 'Date, agenda and logistics are shared.' },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const field =
  'mt-2 block w-full rounded-xl border border-line bg-page px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-soft/60 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:border-gold-400 dark:focus:ring-gold-400/20';

const todayIso = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const prettyDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '—';

const pickParam = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

const makeEmptyForm = (params) => ({
  sessionType: pickParam(params.get('type'), ['training', 'visit'], 'training'),
  lab: pickParam(params.get('lab'), ['ifactory', 'ev', 'both'], 'ifactory'),
  orgType: orgTypes[0].id,
  orgName: '',
  sector: '',
  city: '',
  name: '',
  designation: '',
  email: '',
  phone: '',
  participants: groupSizes[1],
  date: '',
  altDate: '',
  duration: trainingDurations[1],
  visitFormat: visitFormats[0],
  topics: [],
  message: '',
});

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

const StepHeading = ({ n, title, hint }) => (
  <div className="mb-5 flex items-start gap-4">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-semibold text-white dark:bg-gold-500 dark:text-brand-950">
      {n}
    </span>
    <div>
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      {hint && <p className="mt-0.5 text-sm text-ink-soft">{hint}</p>}
    </div>
  </div>
);

const ChoiceCard = ({ selected, onClick, icon: Icon, title, text, className }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={cx(
      'group relative flex h-full w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5',
      selected
        ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-600/20 dark:border-gold-400 dark:bg-gold-500/10 dark:ring-gold-400/20'
        : 'border-line bg-page hover:border-brand-300 hover:bg-muted',
      className
    )}
  >
    {Icon && (
      <span
        className={cx(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors',
          selected ? 'bg-brand-700 text-white dark:bg-gold-500 dark:text-brand-950' : 'bg-muted text-brand-700 dark:text-gold-400'
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
    )}
    <span className="min-w-0">
      <span className="block font-semibold text-ink">{title}</span>
      {text && <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{text}</span>}
    </span>
    <span
      className={cx(
        'absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border transition-colors',
        selected ? 'border-brand-700 bg-brand-700 text-white dark:border-gold-500 dark:bg-gold-500 dark:text-brand-950' : 'border-line'
      )}
      aria-hidden
    >
      {selected && <FiCheck className="h-3 w-3" />}
    </span>
  </button>
);

const Chip = ({ selected, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={cx(
      'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors',
      selected
        ? 'border-brand-700 bg-brand-700 text-white dark:border-gold-500 dark:bg-gold-500 dark:text-brand-950'
        : 'border-line bg-page text-ink hover:border-brand-300 hover:bg-muted'
    )}
  >
    {selected && <FiCheck className="h-3.5 w-3.5" aria-hidden />}
    {children}
  </button>
);

const Label = ({ children, optional, className }) => (
  <span className={cx('text-sm font-medium text-ink', className)}>
    {children}
    {optional ? <span className="font-normal text-ink-soft"> (optional)</span> : <span className="text-rose-600 dark:text-rose-400"> *</span>}
  </span>
);

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const Hero = () => (
  <header className="relative overflow-hidden bg-brand-950 text-white">
    <div
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{
        backgroundImage:
          'radial-gradient(56rem 30rem at 85% -10%, rgba(18,205,244,0.28), transparent 60%), radial-gradient(40rem 26rem at -5% 110%, rgba(240,175,0,0.24), transparent 60%)',
      }}
      aria-hidden
    />
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]" aria-hidden />

    <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p className="eyebrow mb-5 animate-fade-in !text-gold-400">Book a session · AARTI Foundation, IIT Roorkee</p>
        <h1 className="animate-fade-in font-display text-4xl font-semibold leading-[1.08] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-6xl">
          Train or visit at our <span className="text-gold-400">Industry 4.0</span> &amp; <span className="text-sky-brand">EV</span> labs.
        </h1>
        <p className="mt-6 max-w-xl animate-fade-in text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
          Bring your students, engineers or team to the Smart Factory &amp; Industrial Automation Lab (iFactory) and the Electric Vehicle Lab at IIT Roorkee — for hands-on training or a guided visit.
        </p>
        <div className="mt-8 flex animate-fade-in flex-wrap gap-3 [animation-delay:240ms]">
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-[0.95rem] font-semibold text-brand-950 shadow-sm transition-colors hover:bg-gold-400"
          >
            <FiCalendar className="h-4 w-4" aria-hidden /> Book your session
          </a>
          <a href="#labs" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/10">
            Explore the labs
          </a>
        </div>
        <dl className="mt-10 grid max-w-lg animate-fade-in grid-cols-3 gap-4 [animation-delay:320ms]">
          {[
            ['2', 'Advanced labs'],
            ['500+', 'Trainees skilled'],
            ['15+', 'Industry partners'],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <dt className="order-2 mt-1 text-xs text-white/65 sm:text-sm">{l}</dt>
              <dd className="order-1 font-display text-2xl font-semibold text-gold-400 sm:text-3xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative hidden animate-fade-in [animation-delay:200ms] sm:block">
        <div className="grid grid-cols-2 gap-4">
          {labs.map((lab, i) => (
            <figure key={lab.id} className={cx('overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lift', i === 1 && 'mt-12')}>
              <img src={lab.image} alt={lab.label} className="aspect-[4/5] w-full object-cover" loading="eager" />
              <figcaption className="flex items-center gap-2 px-4 py-3 text-sm font-semibold">
                <lab.icon className={cx('h-4 w-4', i === 0 ? 'text-gold-400' : 'text-sky-brand')} aria-hidden />
                {lab.short}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Container>

    {/* Technology ticker */}
    <div className="relative border-t border-white/10 bg-white/[0.03] py-4" aria-hidden>
      <div className="flex w-max animate-ticker gap-3 motion-reduce:animate-none">
        {[...tickerWords, ...tickerWords].map((w, i) => (
          <span key={`${w}-${i}`} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/85">
            <span className={cx('h-1.5 w-1.5 rounded-full', i % 2 ? 'bg-sky-brand' : 'bg-gold-400')} />
            {w}
          </span>
        ))}
      </div>
    </div>
    <div className="h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-sky-brand" aria-hidden />
  </header>
);

/* ------------------------------------------------------------------ */
/* Lab cards                                                           */
/* ------------------------------------------------------------------ */

const LabCards = ({ onPick }) => (
  <Section id="labs" tone="surface">
    <SectionHeading eyebrow="Choose your lab" title="Two labs. Real industrial hardware." lead="Pick a lab below to pre-fill your booking — or choose both for a combined programme." />
    <div className="grid gap-6 lg:grid-cols-2">
      {labs.map((lab, i) => (
        <article key={lab.id} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-page shadow-card transition-shadow hover:shadow-lift">
          <div className="relative overflow-hidden">
            <img src={lab.image} alt={lab.label} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/10 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3 text-white">
              <span className={cx('flex h-11 w-11 items-center justify-center rounded-xl', i === 0 ? 'bg-gold-500 text-brand-950' : 'bg-sky-brand text-brand-950')}>
                <lab.icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold leading-tight sm:text-2xl">{lab.label}</h3>
                <p className="text-sm text-white/75">{lab.note}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <div className="flex flex-wrap gap-2">
              {lab.keywords.map((k) => (
                <span key={k} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:bg-white/10 dark:text-gold-300">
                  {k}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => onPick(lab.id, 'training')} className="inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 dark:bg-gold-500 dark:text-brand-950 dark:hover:bg-gold-400">
                <FiBookOpen className="h-4 w-4" aria-hidden /> Book training
              </button>
              <button type="button" onClick={() => onPick(lab.id, 'visit')} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand-300 hover:bg-muted">
                <FiMapPin className="h-4 w-4" aria-hidden /> Book a visit
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>

    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {highlights.map(({ icon: Icon, title, text }) => (
        <div key={title} className="rounded-2xl border border-line bg-page p-5">
          <Icon className="h-6 w-6 text-brand-700 dark:text-gold-400" aria-hidden />
          <h3 className="mt-3 font-semibold text-ink">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
        </div>
      ))}
    </div>
  </Section>
);

/* ------------------------------------------------------------------ */
/* Booking form                                                        */
/* ------------------------------------------------------------------ */

const labName = (id) => (id === 'both' ? 'Both — iFactory + EV Lab' : labs.find((l) => l.id === id)?.label);

const BookingForm = ({ form, setForm }) => {
  const [status, setStatus] = useState({ state: 'idle', note: '' });
  const [sent, setSent] = useState(null);
  const minDate = useMemo(todayIso, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const update = (key) => (e) => set(key, e.target.value);
  const toggleTopic = (t) => setForm((f) => ({ ...f, topics: f.topics.includes(t) ? f.topics.filter((x) => x !== t) : [...f.topics, t] }));

  const isTraining = form.sessionType === 'training';
  const typeLabel = isTraining ? 'Training' : 'Visit';
  const topicGroups = form.lab === 'both' ? labs : labs.filter((l) => l.id === form.lab);

  const chooseLab = (id) =>
    setForm((f) => {
      const allowed = (id === 'both' ? labs : labs.filter((l) => l.id === id)).flatMap((l) => l.topics);
      return { ...f, lab: id, topics: f.topics.filter((t) => allowed.includes(t)) };
    });

  // Delivered to org.contactFormEmail through FormSubmit — same pipeline as the Contact page.
  // Keys are human-readable because FormSubmit's "table" template prints them as row labels.
  const submit = async (e) => {
    e.preventDefault();
    if (e.target.elements._honey.value) return;
    setStatus({ state: 'sending', note: '' });
    const payload = {
      'Request type': `${typeLabel} session`,
      Lab: labName(form.lab),
      'Organisation type': form.orgType,
      'Organisation name': form.orgName,
      'Industry / department': form.sector || '—',
      'City / location': form.city || '—',
      'Contact person': form.name,
      Designation: form.designation || '—',
      email: form.email,
      Phone: form.phone,
      'Number of participants': form.participants,
      'Preferred date': prettyDate(form.date),
      'Alternate date': form.altDate ? prettyDate(form.altDate) : '—',
      [isTraining ? 'Training duration' : 'Visit format']: isTraining ? form.duration : form.visitFormat,
      'Topics of interest': form.topics.length ? form.topics.join(', ') : 'Open to recommendation',
      'Additional notes': form.message || '—',
      'Submitted on': new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' }),
      _subject: `[Book a Session] ${typeLabel} · ${form.lab === 'both' ? 'iFactory + EV Lab' : labs.find((l) => l.id === form.lab).short} — ${form.orgName}`,
      _template: 'table',
      _captcha: 'false',
      _autoresponse: `Thank you for your ${typeLabel.toLowerCase()} request for the ${labName(form.lab)} at IIT Roorkee. The AARTI Foundation team has received it and will confirm the schedule by email within 2–3 working days. — AARTI Foundation, IIT Roorkee`,
    };
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${org.contactFormEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Submission failed');
      setSent({ ...form });
      setStatus({ state: 'sent', note: '' });
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      setStatus({ state: 'error', note: err.message });
    }
  };

  if (status.state === 'sent' && sent) {
    return (
      <div role="status" className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
          <FiCheckCircle className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-3xl font-semibold text-ink">Request received — thank you!</h2>
        <p className="mt-2 max-w-xl text-ink-soft">
          Your {sent.sessionType} request for <strong className="text-ink">{labName(sent.lab)}</strong> has been sent to the AARTI team. We’ll confirm the schedule at{' '}
          <strong className="text-ink">{sent.email}</strong> within 2–3 working days.
        </p>
        <dl className="mt-8 grid gap-4 rounded-2xl border border-line bg-page p-5 sm:grid-cols-3">
          {[
            ['Organisation', sent.orgName],
            ['Preferred date', prettyDate(sent.date)],
            ['Participants', sent.participants],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{k}</dt>
              <dd className="mt-1 font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => {
            setStatus({ state: 'idle', note: '' });
            setForm((f) => ({ ...f, date: '', altDate: '', topics: [], message: '' }));
          }}
          className="mt-8 text-sm font-semibold text-brand-700 hover:underline dark:text-gold-400"
        >
          Book another session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-9">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {/* 1 — Session type */}
      <fieldset>
        <legend className="sr-only">Session type</legend>
        <StepHeading n="1" title="What would you like to book?" />
        <div className="grid gap-3 sm:grid-cols-2">
          {sessionTypes.map((t) => (
            <ChoiceCard key={t.id} selected={form.sessionType === t.id} onClick={() => set('sessionType', t.id)} icon={t.icon} title={t.label} text={t.text} />
          ))}
        </div>
      </fieldset>

      {/* 2 — Lab */}
      <fieldset className="mt-10">
        <legend className="sr-only">Lab</legend>
        <StepHeading n="2" title="Which lab?" />
        <div className="grid gap-3 sm:grid-cols-3">
          {labChoices.map((l) => (
            <ChoiceCard key={l.id} selected={form.lab === l.id} onClick={() => chooseLab(l.id)} title={l.label} text={l.note} className="!p-4" />
          ))}
        </div>
      </fieldset>

      {/* 3 — Organisation */}
      <fieldset className="mt-10">
        <legend className="sr-only">Organisation</legend>
        <StepHeading n="3" title="About your organisation" hint="Are you an educational organisation or an industrial partner?" />
        <div className="grid gap-3 sm:grid-cols-2">
          {orgTypes.map((o) => (
            <ChoiceCard key={o.id} selected={form.orgType === o.id} onClick={() => set('orgType', o.id)} icon={o.icon} title={o.id} text={o.text} />
          ))}
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <Label>Organisation name</Label>
            <input required value={form.orgName} onChange={update('orgName')} className={field} autoComplete="organization" placeholder="e.g. ABC Institute of Technology / XYZ Motors Pvt. Ltd." />
          </label>
          <label className="block">
            <Label optional>{form.orgType === 'Educational organisation' ? 'Department / programme' : 'Industry / sector'}</Label>
            <input
              value={form.sector}
              onChange={update('sector')}
              className={field}
              placeholder={form.orgType === 'Educational organisation' ? 'e.g. Mechanical Engg., B.Tech 3rd year' : 'e.g. Automotive components'}
            />
          </label>
          <label className="block">
            <Label optional>City / location</Label>
            <input value={form.city} onChange={update('city')} className={field} autoComplete="address-level2" placeholder="e.g. Dehradun, Uttarakhand" />
          </label>
        </div>
      </fieldset>

      {/* 4 — Contact */}
      <fieldset className="mt-10">
        <legend className="sr-only">Contact person</legend>
        <StepHeading n="4" title="Contact person" hint="We’ll send the confirmation here." />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <Label>Full name</Label>
            <input required value={form.name} onChange={update('name')} className={field} autoComplete="name" />
          </label>
          <label className="block">
            <Label optional>Designation</Label>
            <input value={form.designation} onChange={update('designation')} className={field} autoComplete="organization-title" placeholder="e.g. Training & Placement Officer" />
          </label>
          <label className="block">
            <Label>Email</Label>
            <input required type="email" value={form.email} onChange={update('email')} className={field} autoComplete="email" />
          </label>
          <label className="block">
            <Label>Phone / WhatsApp</Label>
            <input
              required
              type="tel"
              inputMode="tel"
              pattern="[0-9+()\-\s]{7,20}"
              title="Enter a valid phone number"
              value={form.phone}
              onChange={update('phone')}
              className={field}
              autoComplete="tel"
              placeholder="+91 98765 43210"
            />
          </label>
        </div>
      </fieldset>

      {/* 5 — Session details */}
      <fieldset className="mt-10">
        <legend className="sr-only">Session details</legend>
        <StepHeading n="5" title={`${typeLabel} details`} hint="Pick your preferred dates — we’ll confirm the closest available slot." />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <Label>Preferred date</Label>
            <input required type="date" min={minDate} value={form.date} onChange={update('date')} className={field} />
          </label>
          <label className="block">
            <Label optional>Alternate date</Label>
            <input type="date" min={form.date || minDate} value={form.altDate} onChange={update('altDate')} className={field} />
          </label>
        </div>

        <div className="mt-6">
          <Label>Number of participants</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {groupSizes.map((g) => (
              <Chip key={g} selected={form.participants === g} onClick={() => set('participants', g)}>
                {g}
              </Chip>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Label>{isTraining ? 'Training duration' : 'Visit format'}</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {(isTraining ? trainingDurations : visitFormats).map((d) => {
              const key = isTraining ? 'duration' : 'visitFormat';
              return (
                <Chip key={d} selected={form[key] === d} onClick={() => set(key, d)}>
                  {d}
                </Chip>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <Label optional>Topics of interest</Label>
          {topicGroups.map((g) => (
            <div key={g.id} className="mt-3">
              {topicGroups.length > 1 && <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">{g.short}</p>}
              <div className="flex flex-wrap gap-2">
                {g.topics.map((t) => (
                  <Chip key={t} selected={form.topics.includes(t)} onClick={() => toggleTopic(t)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
          ))}
        </div>

        <label className="mt-6 block">
          <Label optional>Anything else we should know?</Label>
          <textarea
            rows={4}
            value={form.message}
            onChange={update('message')}
            className={field}
            placeholder="Learning goals, participant background, accommodation or transport needs…"
          />
        </label>
      </fieldset>

      {status.state === 'error' && (
        <p role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200">
          Sorry, the request couldn’t be sent right now. Please try again, or{' '}
          <a href={`mailto:${org.email}?subject=${encodeURIComponent(`${typeLabel} request — ${form.orgName}`)}`} className="font-semibold underline">
            email us directly
          </a>
          .
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          Fields marked <span className="text-rose-600 dark:text-rose-400">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-[0.95rem] font-semibold text-brand-950 shadow-sm transition-colors hover:bg-gold-400 disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === 'sending' ? (
            <>
              <FiLoader className="h-4 w-4 animate-spin" aria-hidden /> Sending request…
            </>
          ) : (
            <>
              <FiSend className="h-4 w-4" aria-hidden /> Submit {typeLabel.toLowerCase()} request
            </>
          )}
        </button>
      </div>
    </form>
  );
};

/* ------------------------------------------------------------------ */
/* Live summary sidebar                                                */
/* ------------------------------------------------------------------ */

const Summary = ({ form }) => {
  const rows = [
    ['Session', form.sessionType === 'training' ? 'Training' : 'Visit'],
    ['Lab', labName(form.lab)],
    ['Organisation', form.orgName || '—'],
    ['Type', form.orgType],
    ['Date', form.date ? prettyDate(form.date) : '—'],
    ['Group size', form.participants],
    [form.sessionType === 'training' ? 'Duration' : 'Format', form.sessionType === 'training' ? form.duration : form.visitFormat],
  ];
  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-3xl bg-brand-950 text-white shadow-lift">
        <div className="border-b border-white/10 px-6 py-5">
          <p className="eyebrow !text-gold-400">Your request</p>
          <p className="mt-1 text-sm text-white/65">Updates as you fill the form.</p>
        </div>
        <dl className="divide-y divide-white/10 px-6">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-4 py-3 text-sm">
              <dt className="shrink-0 text-white/60">{k}</dt>
              <dd className="text-right font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        {form.topics.length > 0 && (
          <div className="border-t border-white/10 px-6 py-4">
            <p className="text-sm text-white/60">Topics</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {form.topics.map((t) => (
                <span key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="rounded-3xl border border-line bg-surface p-6">
        <p className="eyebrow mb-4">What happens next</p>
        <ol className="space-y-4">
          {nextSteps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-white/5 dark:text-gold-400">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-ink">{title}</p>
                <p className="text-sm text-ink-soft">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm text-ink-soft">
          <FiClock className="h-4 w-4 shrink-0" aria-hidden />
          Lab hours: Mon–Fri, 9:30 am – 5:30 pm
        </div>
        <a href={`tel:${org.phoneHref}`} className="mt-2 flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline dark:text-gold-400">
          Questions? Call {org.phone}
        </a>
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const BookSession = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => makeEmptyForm(params));

  const pickLab = (lab, sessionType) => {
    const allowed = labs.find((l) => l.id === lab).topics;
    setForm((f) => ({ ...f, lab, sessionType, topics: f.topics.filter((t) => allowed.includes(t)) }));
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Hero />
      <LabCards onPick={pickLab} />
      <Section id="book" className="scroll-mt-24">
        <SectionHeading eyebrow="Booking form" title="Book your session" lead="Five quick steps. Your request goes straight to the AARTI Foundation team at IIT Roorkee." />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BookingForm form={form} setForm={setForm} />
          </div>
          <div className="lg:col-span-4">
            <Summary form={form} />
          </div>
        </div>
      </Section>
    </>
  );
};

export default BookSession;
