import React from 'react';
import { Link } from 'react-router-dom';
import { jobs, notices, tenders } from '../content';
import { Container, isPast } from '../ui';

// Open calls first (they expire on their own), then the standing notices.
const latestNotices = () => [
  ...jobs.filter((j) => !isPast(j.closes)).map((j) => ({ text: `Now hiring: ${j.title}`, to: '/careers', fresh: true })),
  ...tenders
    .filter((t) => !isPast(t.closes) && t.status !== 'Cancelled')
    .map((t) => ({ text: `Tender: ${t.title}`, to: '/tenders', fresh: true })),
  ...notices,
];

const Item = ({ n, hidden }) => (
  <li className="flex shrink-0 items-center gap-3 pr-10" aria-hidden={hidden || undefined}>
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden />
    {n.fresh && <span className="rounded bg-gold-500 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-brand-950">New</span>}
    <Link to={n.to} tabIndex={hidden ? -1 : undefined} className="whitespace-nowrap text-white/85 transition-colors hover:text-gold-300">
      {n.text}
    </Link>
  </li>
);

/** "Latest" news strip under the header; scrolls continuously and pauses on hover or focus. */
const NoticeTicker = () => {
  const items = latestNotices();
  if (!items.length) return null;
  return (
    <div className="border-b border-white/10 bg-brand-900 text-[0.82rem] text-white" role="region" aria-label="Latest notices">
      <Container className="flex h-10 items-center gap-4">
        <span className="flex shrink-0 items-center gap-2 rounded-full bg-gold-500 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-brand-950">
          Latest
        </span>
        <div className="group relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <ul className="flex w-max animate-ticker group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
            {items.map((n) => (
              <Item key={n.text} n={n} />
            ))}
            {items.map((n) => (
              <Item key={`dup-${n.text}`} n={n} hidden />
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default NoticeTicker;
