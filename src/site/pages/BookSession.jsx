import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiCpu,
  FiLoader,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
  FiSettings,
  FiZap,
} from 'react-icons/fi';
import { org } from '../content';
import { Container, Section, cx } from '../ui';

/* ------------------------------------------------------------------ */
/* Options                                                             */
/* ------------------------------------------------------------------ */

const orgTypes = [
  { id: 'Educational institution', icon: FiBookOpen, text: 'University, college, school or training institute' },
  { id: 'Industry partner', icon: FiBriefcase, text: 'Company, MSME, OEM, start-up or PSU' },
];

const sessionTypes = [
  { id: 'training', label: 'Training', icon: FiBookOpen, text: 'Hands-on, instructor-led training in one, two or all three labs.' },
  { id: 'visit', label: 'Visit', icon: FiMapPin, text: 'Guided tour covering all three labs, with live demonstrations.' },
];

const labs = [
  {
    id: 'automation',
    label: 'Industrial Automation Lab',
    short: 'Industrial Automation',
    icon: FiSettings,
    keywords: ['PLC', 'SCADA', 'HMI', 'Sensors & Drives'],
  },
  {
    id: 'ifactory',
    label: 'Intelligent Factory (iFactory)',
    short: 'iFactory',
    icon: FiCpu,
    keywords: ['Cobots', 'MES', 'Industrial IoT', 'Digital Twin'],
  },
  {
    id: 'ev',
    label: 'Electric Vehicle Lab',
    short: 'EV Lab',
    icon: FiZap,
    keywords: ['Battery Packs', 'BMS', 'Powertrain', 'Charging'],
  },
];

const groupSizes = ['1–10', '11–25', '26–50', '51–100', '100+'];

const tickerWords = [
  'Industrial Automation', 'PLC & SCADA', 'HMI', 'Intelligent Factory', 'Collaborative Robots', 'Industrial IoT',
  'MES', 'Digital Twin', 'Industry 4.0', 'Electric Vehicles', 'Battery Packs', 'BMS', 'EV Powertrain', 'Charging Infrastructure',
];

// Selected lab ids, kept in the order the labs are listed.
const orderLabs = (ids) => labs.filter((l) => ids.includes(l.id));
const labsText = (ids) => (ids.length === labs.length ? ALL_LABS : orderLabs(ids).map((l) => l.label).join(' + '));
const labsShort = (ids) => (ids.length === labs.length ? 'All three labs' : orderLabs(ids).map((l) => l.short).join(' + '));
const ALL_LABS = 'All three labs — Industrial Automation, iFactory & EV Lab';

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
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : '';

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);

const initialForm = (params) => ({
  orgType: orgTypes[0].id,
  sessionType: pick(params.get('type'), ['training', 'visit'], 'training'),
  labs: params.get('lab') && labs.some((l) => l.id === params.get('lab')) ? [params.get('lab')] : [],
  orgName: '',
  name: '',
  designation: '',
  email: '',
  phone: '',
  participants: groupSizes[1],
  date: '',
  message: '',
});

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

const Step = ({ n, title, hint, children, first = false }) => (
  <fieldset className={cx('min-w-0', !first && 'border-t border-line pt-7 sm:pt-8')}>
    <legend className="sr-only">{title}</legend>
    <div className="mb-4 flex items-start gap-3 sm:mb-5 sm:gap-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-semibold text-white dark:bg-gold-500 dark:text-brand-950 sm:h-9 sm:w-9">
        {n}
      </span>
      <div className="min-w-0 pt-0.5 sm:pt-0">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink sm:text-xl">{title}</h3>
        {hint && <p className="mt-0.5 text-sm text-ink-soft">{hint}</p>}
      </div>
    </div>
    {children}
  </fieldset>
);

const ChoiceCard = ({ selected, onClick, icon: Icon, title, text, children, multi = false }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={cx(
      'relative grid h-full w-full grid-cols-[auto_1fr] items-start gap-x-4 rounded-2xl border p-4 pr-10 text-left transition-all sm:flex sm:flex-col sm:p-5 sm:pr-5',
      selected
        ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-600/20 dark:border-gold-400 dark:bg-gold-500/10 dark:ring-gold-400/20'
        : 'border-line bg-page hover:border-brand-300 hover:bg-muted'
    )}
  >
    <span
      className={cx(
        'row-span-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors',
        selected ? 'bg-brand-700 text-white dark:bg-gold-500 dark:text-brand-950' : 'bg-muted text-brand-700 dark:text-gold-400'
      )}
    >
      <Icon className="h-5 w-5" aria-hidden />
    </span>
    <span className="block self-center font-semibold leading-snug text-ink sm:mt-4 sm:self-auto sm:pr-6">{title}</span>
    {text && <span className="col-start-2 mt-1 block text-sm leading-snug text-ink-soft">{text}</span>}
    {children}
    <span
      className={cx(
        'absolute right-4 top-4 flex h-5 w-5 items-center justify-center border transition-colors',
        multi ? 'rounded-md' : 'rounded-full',
        selected ? 'border-brand-700 bg-brand-700 text-white dark:border-gold-500 dark:bg-gold-500 dark:text-brand-950' : 'border-line'
      )}
      aria-hidden
    >
      {selected && <FiCheck className="h-3 w-3" />}
    </span>
  </button>
);

const Label = ({ children, optional }) => (
  <span className="text-sm font-medium text-ink">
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

    <Container className="relative py-12 sm:py-16 lg:py-20">
      <p className="eyebrow mb-5 animate-fade-in !text-gold-400">Book a session · AARTI Foundation, IIT Roorkee</p>
      <h1 className="max-w-4xl animate-fade-in font-display text-[2.1rem] font-semibold leading-[1.1] tracking-tight [animation-delay:80ms] sm:text-5xl lg:text-6xl">
        Book a <span className="text-gold-400">training</span> or <span className="text-sky-brand">visit</span> at our labs.
      </h1>
      <p className="mt-6 max-w-2xl animate-fade-in text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">
        Open to educational institutions and industry partners. Train hands-on in one of our three labs, or visit all of them on a guided tour.
      </p>
      <div className="mt-8 grid max-w-4xl animate-fade-in gap-3 [animation-delay:240ms] sm:grid-cols-3">
        {labs.map((l, i) => (
          <div key={l.id} className="flex min-h-[3.5rem] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
            <l.icon className={cx('h-5 w-5 shrink-0', i === 2 ? 'text-sky-brand' : 'text-gold-400')} aria-hidden />
            <span className="text-sm font-semibold leading-tight">{l.label}</span>
          </div>
        ))}
      </div>
    </Container>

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
/* Form                                                                */
/* ------------------------------------------------------------------ */

const BookingForm = () => {
  const [params] = useSearchParams();
  const [form, setForm] = useState(() => initialForm(params));
  const [status, setStatus] = useState({ state: 'idle', note: '' });
  const [sent, setSent] = useState(null);
  const minDate = useMemo(todayIso, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const update = (key) => (e) => set(key, e.target.value);

  const isTraining = form.sessionType === 'training';
  const typeLabel = isTraining ? 'Training' : 'Visit';
  const labText = isTraining ? labsText(form.labs) : ALL_LABS;
  const needsLab = isTraining && form.labs.length === 0;
  const allSelected = form.labs.length === labs.length;
  const toggleLab = (id) => {
    setForm((f) => ({ ...f, labs: f.labs.includes(id) ? f.labs.filter((x) => x !== id) : [...f.labs, id] }));
    setStatus({ state: 'idle', note: '' });
  };
  const toggleAll = () => {
    setForm((f) => ({ ...f, labs: f.labs.length === labs.length ? [] : labs.map((l) => l.id) }));
    setStatus({ state: 'idle', note: '' });
  };

  // Delivered to org.contactFormEmail through FormSubmit — same inbox as the Contact page.
  // Keys are human-readable because FormSubmit's "table" template prints them as row labels.
  const submit = async (e) => {
    e.preventDefault();
    if (e.target.elements._honey.value) return;
    if (needsLab) {
      setStatus({ state: 'error', note: 'lab' });
      document.getElementById('step-lab')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setStatus({ state: 'sending', note: '' });
    const shortLab = isTraining ? labsShort(form.labs) : 'All three labs';
    const payload = {
      'Request type': `${typeLabel} session`,
      [isTraining ? (form.labs.length > 1 ? `Training labs (${form.labs.length})` : 'Training lab') : 'Labs to visit']: labText,
      'Organisation type': form.orgType,
      'Organisation name': form.orgName,
      'Contact person': form.name,
      Designation: form.designation || '—',
      email: form.email,
      Phone: form.phone,
      'Number of participants': form.participants,
      'Preferred date': form.date ? prettyDate(form.date) : 'Flexible',
      Message: form.message || '—',
      'Submitted on': new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' }),
      _subject: `[Book a Session] ${typeLabel} · ${shortLab} — ${form.orgName}`,
      _template: 'table',
      _captcha: 'false',
      _autoresponse: `Thank you for your ${typeLabel.toLowerCase()} request (${labText}) at IIT Roorkee. The AARTI Foundation team has received it and will confirm the schedule by email within 2–3 working days. — AARTI Foundation, IIT Roorkee`,
    };
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${org.contactFormEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Submission failed');
      setSent({ ...form, labText });
      setStatus({ state: 'sent', note: '' });
      document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
      setStatus({ state: 'error', note: err.message });
    }
  };

  if (status.state === 'sent' && sent) {
    return (
      <div role="status" className="rounded-3xl border border-line bg-surface p-6 text-center shadow-card sm:p-12">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
          <FiCheckCircle className="h-8 w-8" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-3xl font-semibold text-ink">Request received — thank you!</h2>
        <p className="mx-auto mt-3 max-w-lg text-ink-soft">
          Your {sent.sessionType} request for <strong className="text-ink">{sent.labText}</strong> has reached the AARTI team. We’ll confirm the schedule at{' '}
          <strong className="text-ink">{sent.email}</strong> within 2–3 working days.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus({ state: 'idle', note: '' });
            setForm((f) => ({ ...f, date: '', message: '' }));
          }}
          className="mt-8 text-sm font-semibold text-brand-700 hover:underline dark:text-gold-400"
        >
          Book another session
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-muted/60 px-5 py-5 sm:px-10">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-[1.75rem]">Booking form</h2>
          <p className="mt-0.5 text-sm text-ink-soft">Takes about 2 minutes · 4 quick steps</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden /> Free for institutions &amp; partners
        </span>
      </div>
      <div className="space-y-7 p-5 sm:space-y-8 sm:p-10">
      <Step first n="1" title="Who are you?" hint="Are you from an educational institution or an industry partner?">
        <div className="grid gap-3 sm:grid-cols-2">
          {orgTypes.map((o) => (
            <ChoiceCard key={o.id} selected={form.orgType === o.id} onClick={() => set('orgType', o.id)} icon={o.icon} title={o.id} text={o.text} />
          ))}
        </div>
      </Step>

      <Step n="2" title="Training or visit?">
        <div className="grid gap-3 sm:grid-cols-2">
          {sessionTypes.map((t) => (
            <ChoiceCard key={t.id} selected={form.sessionType === t.id} onClick={() => set('sessionType', t.id)} icon={t.icon} title={t.label} text={t.text} />
          ))}
        </div>
      </Step>

      {isTraining ? (
        <Step n="3" title="Which labs do you want training in?" hint="Select one, two or all three labs.">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-medium text-ink-soft">
              {form.labs.length === 0 ? 'No lab selected yet' : `${form.labs.length} of ${labs.length} labs selected`}
            </span>
            <button
              type="button"
              onClick={toggleAll}
              aria-pressed={allSelected}
              className={cx(
                'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors',
                allSelected
                  ? 'border-brand-700 bg-brand-700 text-white dark:border-gold-500 dark:bg-gold-500 dark:text-brand-950'
                  : 'border-line bg-page text-ink hover:border-brand-300 hover:bg-muted'
              )}
            >
              {allSelected ? <FiCheck className="h-4 w-4" aria-hidden /> : null}
              {allSelected ? 'All three selected' : 'Select all three'}
            </button>
          </div>
          <div id="step-lab" className="grid scroll-mt-32 gap-3 md:grid-cols-3">
            {labs.map((l) => (
              <ChoiceCard key={l.id} multi selected={form.labs.includes(l.id)} onClick={() => toggleLab(l.id)} icon={l.icon} title={l.label}>
                <span className="col-start-2 mt-3 flex flex-wrap gap-1.5">
                  {l.keywords.map((k) => (
                    <span key={k} className="rounded-full bg-surface px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-line dark:text-gold-300">
                      {k}
                    </span>
                  ))}
                </span>
              </ChoiceCard>
            ))}
          </div>
          {status.state === 'error' && status.note === 'lab' && (
            <p role="alert" className="mt-3 text-sm font-medium text-rose-700 dark:text-rose-300">
              Please select at least one lab for your training.
            </p>
          )}
        </Step>
      ) : (
        <Step n="3" title="Your visit covers all three labs">
          <div className="grid gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-5 dark:border-gold-400/30 dark:bg-gold-500/10 md:grid-cols-3">
            {labs.map((l) => (
              <span key={l.id} className="flex items-center gap-2 text-sm font-semibold text-ink">
                <FiCheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-300" aria-hidden />
                {l.label}
              </span>
            ))}
          </div>
        </Step>
      )}

      <Step n="4" title="Your details" hint="We’ll send the confirmation to this email.">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <Label>{form.orgType === 'Educational institution' ? 'Institution name' : 'Company name'}</Label>
            <input
              required
              value={form.orgName}
              onChange={update('orgName')}
              className={field}
              autoComplete="organization"
              placeholder={form.orgType === 'Educational institution' ? 'e.g. ABC Institute of Technology' : 'e.g. XYZ Motors Pvt. Ltd.'}
            />
          </label>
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
          <label className="block">
            <Label>Number of participants</Label>
            <select value={form.participants} onChange={update('participants')} className={field}>
              {groupSizes.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <Label optional>Preferred date</Label>
            <input type="date" min={minDate} value={form.date} onChange={update('date')} className={field} />
          </label>
          <label className="block sm:col-span-2">
            <Label optional>Message</Label>
            <textarea rows={3} value={form.message} onChange={update('message')} className={field} placeholder="Anything we should know — learning goals, participant background, timings…" />
          </label>
        </div>
      </Step>

      {status.state === 'error' && status.note !== 'lab' && (
        <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200">
          Sorry, the request couldn’t be sent right now. Please try again, or{' '}
          <a href={`mailto:${org.email}?subject=${encodeURIComponent(`${typeLabel} request — ${form.orgName}`)}`} className="font-semibold underline">
            email us directly
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          Fields marked <span className="text-rose-600 dark:text-rose-400">*</span> are required.
        </p>
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 sm:w-auto text-[0.95rem] font-semibold text-brand-950 shadow-sm transition-colors hover:bg-gold-400 disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === 'sending' ? (
            <>
              <FiLoader className="h-4 w-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              <FiSend className="h-4 w-4" aria-hidden /> Submit {typeLabel.toLowerCase()} request
            </>
          )}
        </button>
      </div>
      </div>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
    </form>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const BookSession = () => (
  <>
    <Hero />
    <Section id="book" className="scroll-mt-24 !py-10 sm:!py-16 lg:!py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <BookingForm />
        </div>
        <aside className="grid gap-5 sm:grid-cols-2 lg:sticky lg:top-28 lg:col-span-4 lg:grid-cols-1 lg:self-start">
          <div className="rounded-3xl bg-brand-950 p-6 text-white shadow-lift">
            <p className="eyebrow mb-4 !text-gold-400">What happens next</p>
            <ol className="space-y-4">
              {[
                [FiSend, 'You submit the request', 'It reaches the AARTI team instantly.'],
                [FiMail, 'We confirm by email', 'Usually within 2–3 working days.'],
                [FiCalendar, 'Your session is scheduled', 'Date, agenda and logistics are shared.'],
              ].map(([Icon, title, text]) => (
                <li key={title} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-6 text-sm">
            <p className="font-semibold text-ink">Questions?</p>
            <a href={`tel:${org.phoneHref}`} className="mt-3 flex items-center gap-2 text-ink-soft hover:text-ink">
              <FiPhone className="h-4 w-4" aria-hidden /> {org.phone}
            </a>
            <a href={`mailto:${org.email}`} className="mt-2 flex items-center gap-2 text-ink-soft hover:text-ink">
              <FiMail className="h-4 w-4" aria-hidden /> {org.email}
            </a>
          </div>
        </aside>
      </div>
    </Section>
  </>
);

export default BookSession;
