import React, { useRef, useState } from 'react';
import { about, purposeTabs } from '../content';
import { icons } from '../icons';
import { Section, SectionHeading, TextLink, cx } from '../ui';

const tabs = [
  { id: 'values', label: 'Our Values' },
  { id: 'vision', label: 'Our Vision' },
  { id: 'mission', label: 'Our Mission' },
];

const valueIcons = ['zap', 'leaf', 'cpu', 'shield', 'users'];

const Values = () => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {about.values.map((v, i) => {
      const Icon = icons[valueIcons[i]];
      return (
        <li key={v.title} className={cx('flex gap-4 rounded-2xl border border-line bg-surface p-4', i === about.values.length - 1 && 'sm:col-span-2')}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-brand-950">
            {Icon && <Icon className="h-5 w-5" aria-hidden />}
          </span>
          <span>
            <span className="block font-display text-base font-semibold leading-snug text-ink">{v.title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{v.text}</span>
          </span>
        </li>
      );
    })}
  </ul>
);

const Vision = () => (
  <blockquote className="relative pl-6">
    <span className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-1 rounded-full bg-gradient-to-b from-gold-500 to-sky-brand" aria-hidden />
    <p className="font-display text-xl leading-relaxed text-ink sm:text-2xl">{about.vision}</p>
  </blockquote>
);

const Mission = () => (
  <ol className="space-y-4">
    {about.mission.map((m, i) => (
      <li key={m} className="flex gap-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-semibold text-white dark:bg-gold-500 dark:text-brand-950">
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="pt-1.5 leading-relaxed text-ink">{m}</span>
      </li>
    ))}
  </ol>
);

const panels = { values: Values, vision: Vision, mission: Mission };

/** Home page "Our Values / Our Vision / Our Mission" tabs, each with its own photograph. */
const Purpose = ({ heading } = {}) => {
  const [active, setActive] = useState('values');
  const tabRefs = useRef({});
  const Panel = panels[active];
  const activeTab = tabs.find((t) => t.id === active);

  // Arrow keys move between tabs, as in a native tab control.
  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length].id;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section tone="muted" id="purpose">
      {heading || <SectionHeading eyebrow="Our purpose" title="What drives AARTI" align="center" />}

      <div className="mb-10 flex justify-center">
        <div role="tablist" aria-label="Values, vision and mission" onKeyDown={onKeyDown} className="inline-flex rounded-full border border-line bg-surface p-1.5 shadow-card">
          {tabs.map((t) => {
            const selected = t.id === active;
            return (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[t.id] = el)}
                id={`purpose-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="purpose-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.id)}
                className={cx(
                  'whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 sm:px-7',
                  selected
                    ? 'bg-brand-700 text-white shadow-sm dark:bg-gold-500 dark:text-brand-950'
                    : 'text-ink-soft hover:text-ink'
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="relative overflow-hidden rounded-3xl bg-brand-950 shadow-lift lg:col-span-6">
          <div className="relative aspect-[3/2]">
            {tabs.map((t) => (
              <img
                key={t.id}
                src={purposeTabs[t.id].image}
                alt={t.id === active ? purposeTabs[t.id].imageAlt : ''}
                aria-hidden={t.id !== active || undefined}
                loading="lazy"
                className={cx(
                  'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out',
                  t.id === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                )}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/10 to-transparent" aria-hidden />
            <p key={active} className="absolute bottom-6 left-6 animate-fade-in font-display text-3xl font-semibold text-white sm:text-4xl">
              {activeTab.label}
            </p>
          </div>
        </div>

        <div id="purpose-panel" role="tabpanel" aria-labelledby={`purpose-tab-${active}`} key={active} className="animate-fade-in lg:col-span-6">
          <p className="eyebrow mb-5">{purposeTabs[active].lead}</p>
          <Panel />
          <TextLink to={`/about#${active}`} className="mt-8">
            Read more on the About page
          </TextLink>
        </div>
      </div>
    </Section>
  );
};

export default Purpose;
