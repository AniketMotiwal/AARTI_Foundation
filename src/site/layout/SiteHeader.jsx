import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiCalendar, FiChevronDown, FiCpu, FiMail, FiMenu, FiMoon, FiPhone, FiSettings, FiSun, FiX, FiZap } from 'react-icons/fi';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { useDarkMode } from '../../context/DarkModeContext';
import { org } from '../content';
import { Container, cx } from '../ui';
import aartiLogo from '../../assets/site/logo-aarti.webp';

const splitTo = (to) => {
  const [path, hash] = to.split('#');
  return { path: path.toLowerCase(), hash };
};

// A link is "current" only for plain page links; in-page #anchors never highlight.
const isCurrent = (to, pathname) => {
  const { path, hash } = splitTo(to);
  return !hash && path === (pathname.toLowerCase().replace(/\/$/, '') || '/');
};

// Dropdowns hold either a flat `children` list or titled `groups` (e.g. Facilities).
const childrenOf = (item) => (item.groups ? item.groups.flatMap((g) => g.children) : item.children || []);

const isGroupActive = (item, pathname) =>
  item.to ? isCurrent(item.to, pathname) : childrenOf(item).some((c) => isCurrent(c.to, pathname));

export const ThemeToggle = ({ className }) => {
  const { darkMode, toggleDarkMode } = useDarkMode();
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={cx('inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors', className)}
      aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
      title={darkMode ? 'Light theme' : 'Dark theme'}
    >
      {darkMode ? <FiSun className="h-[18px] w-[18px]" /> : <FiMoon className="h-[18px] w-[18px]" />}
    </button>
  );
};

const logoTile = (invert) =>
  cx(
    'h-11 w-11 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-[3.75rem] lg:w-[3.75rem]',
    invert ? 'rounded-xl bg-paper p-1' : 'dark:rounded-xl dark:bg-paper dark:p-1'
  );

export const BrandLockup = ({ brand, invert = false, compact = false, collapseLg = false }) => (
  <Link to={brand.to} className="flex min-w-0 items-center gap-3 sm:gap-4" aria-label={compact ? `${brand.title} — home` : undefined}>
    <img src={aartiLogo} alt="" width="60" height="60" className={logoTile(invert)} />
    {!compact && (
      <span className={cx('min-w-0 leading-tight', collapseLg && 'lg:hidden xl:block')}>
        <span className={cx('block whitespace-nowrap font-display text-base font-semibold tracking-tight min-[400px]:text-lg sm:text-xl', invert ? 'text-white' : 'text-ink')}>
          {brand.title}
        </span>
        <span className={cx('block truncate text-[0.66rem] font-medium uppercase tracking-[0.12em] sm:text-[0.7rem] xl:tracking-[0.06em]', invert ? 'text-white/60' : 'text-ink-soft')}>
          {brand.subtitle}
        </span>
      </span>
    )}
  </Link>
);

const UtilityBar = ({ site }) => (
  <div className={cx('bg-brand-950 text-[0.8rem] text-white/70', !site.parent && 'hidden lg:block')}>
    <Container className="flex h-9 items-center justify-between gap-4">
      {site.parent ? (
        <Link to="/" className="inline-flex items-center gap-2 font-medium text-white/85 hover:text-gold-400">
          <FiArrowLeft className="h-3.5 w-3.5" aria-hidden />
          <span>
            AARTI Foundation<span className="hidden sm:inline"> · Industry Accelerator of IIT Roorkee</span>
          </span>
        </Link>
      ) : (
        <p>
          {org.tagline} <span className="mx-2 text-white/30">·</span> {org.legal}
        </p>
      )}
      <div className="hidden items-center gap-5 lg:flex">
        <a href={`mailto:${org.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
          <FiMail className="h-3.5 w-3.5" aria-hidden /> {org.email}
        </a>
        <a href={`tel:${org.phoneHref}`} className="inline-flex items-center gap-1.5 hover:text-white">
          <FiPhone className="h-3.5 w-3.5" aria-hidden /> {org.phone}
        </a>
        <span className="h-4 w-px bg-white/20" aria-hidden />
        <a href={org.social.x} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="AARTI on X">
          <FaXTwitter className="h-3.5 w-3.5" />
        </a>
        <a href={org.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white" aria-label="AARTI on LinkedIn">
          <FaLinkedinIn className="h-3.5 w-3.5" />
        </a>
      </div>
    </Container>
  </div>
);

const navItemClass = (active) =>
  cx(
    'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[0.9rem] font-medium transition-colors xl:px-2 xl:text-[0.86rem]',
    active ? 'text-brand-700 dark:text-gold-400' : 'text-ink hover:bg-muted'
  );

// Highlighted top-level tab (e.g. iFactory) — gold pill with a live dot.
const highlightClass = (active) =>
  cx(
    'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-2 text-[0.9rem] font-semibold transition-colors xl:gap-1 xl:px-2 xl:text-[0.86rem]',
    active
      ? 'border-gold-500 bg-gold-500 text-brand-950'
      : 'border-gold-500/60 bg-gold-50 text-brand-800 hover:bg-gold-100 dark:bg-gold-500/10 dark:text-gold-300 dark:hover:bg-gold-500/20'
  );

const LiveDot = () => (
  <span className="relative flex h-2 w-2" aria-hidden>
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-500 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-600" />
  </span>
);

// One colour per Facilities column: Intelligent Factory, Industrial Automation, Electric Vehicle.
const groupAccents = [
  { Icon: FiCpu, bar: 'from-gold-500 via-gold-400 to-amber-300', chip: 'bg-gold-500 text-brand-950', kicker: 'text-gold-700 dark:text-gold-400', hover: 'hover:text-gold-700 dark:hover:text-gold-400', book: 'bg-gold-500 text-brand-950 hover:bg-gold-400' },
  { Icon: FiSettings, bar: 'from-sky-brand via-cyan-400 to-blue-500', chip: 'bg-sky-brand text-brand-950', kicker: 'text-sky-700 dark:text-sky-300', hover: 'hover:text-sky-700 dark:hover:text-sky-300', book: 'bg-sky-brand text-brand-950 hover:bg-cyan-300' },
  { Icon: FiZap, bar: 'from-emerald-500 via-emerald-400 to-lime-300', chip: 'bg-emerald-500 text-white', kicker: 'text-emerald-700 dark:text-emerald-300', hover: 'hover:text-emerald-700 dark:hover:text-emerald-300', book: 'bg-emerald-500 text-white hover:bg-emerald-400' },
];

// Rotating rainbow border for highlighted tabs; stops for reduced-motion users.
const RunningBorder = ({ children, className }) => (
  <span className={cx('relative inline-flex overflow-hidden rounded-full p-[2px] shadow-[0_0_18px_-4px_rgba(240,175,0,0.55)]', className)}>
    <span
      aria-hidden
      className="absolute inset-[-250%] animate-spin bg-[conic-gradient(from_0deg,#F0AF00,#12CDF4,#8B5CF6,#EC4899,#10B981,#F0AF00)] [animation-duration:3.2s] motion-reduce:animate-none"
    />
    {children}
  </span>
);

const DesktopDropdown = ({ item, active }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const closeTimer = useRef(null);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onClick = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const enter = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div ref={ref} className={item.groups ? undefined : 'relative'} onMouseEnter={enter} onMouseLeave={leave}>
      {item.highlight ? (
        <RunningBorder>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className={cx(
              'relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-[0.45rem] text-[0.9rem] font-semibold transition-colors xl:text-[0.86rem]',
              active || open ? 'bg-gold-500 text-brand-950' : 'bg-gold-50 text-brand-800 hover:bg-gold-100 dark:bg-brand-950 dark:text-gold-300 dark:hover:bg-brand-900'
            )}
          >
            <LiveDot />
            {item.label}
            <FiChevronDown className={cx('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
          </button>
        </RunningBorder>
      ) : (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={navItemClass(active)}>
          {item.label}
          <FiChevronDown className={cx('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
        </button>
      )}
      <div
        className={cx(
          'absolute left-1/2 z-50 -translate-x-1/2 transition duration-150',
          // Grouped menus are centred on the header bar; the top padding bridges the gap below the button.
          item.groups ? 'top-[calc(100%-1.75rem)] w-[min(54rem,calc(100vw-2rem))] pt-9' : 'top-full w-80 pt-3',
          open ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'
        )}
      >
        {item.groups ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lift">
            <div className="h-1 bg-gradient-to-r from-gold-500 via-sky-brand to-emerald-500" aria-hidden />
            {/* Subgrid keeps headers, dividers and buttons on the same lines across all columns */}
            <div className="grid grid-cols-3 grid-rows-[auto_1fr] gap-x-3 p-3">
              {item.groups.map((g, i) => {
                const a = groupAccents[i % groupAccents.length];
                const links = g.children.filter((c) => !c.to.startsWith('/book-session'));
                const book = g.children.find((c) => c.to.startsWith('/book-session'));
                return (
                  <div key={g.title} className="group/col row-span-2 grid grid-rows-subgrid overflow-hidden rounded-xl bg-muted/60 transition-colors hover:bg-muted">
                    <Link to={g.to} className="relative block px-4 pb-3 pt-4">
                      <span className={cx('absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r opacity-70 transition-opacity group-hover/col:opacity-100', a.bar)} aria-hidden />
                      <span className="flex items-center gap-2.5">
                        <span className={cx('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover/col:scale-110', a.chip)}>
                          <a.Icon className="h-4 w-4" aria-hidden />
                        </span>
                        <span className={cx('text-[0.68rem] font-bold uppercase tracking-[0.12em]', a.kicker)}>{g.kicker}</span>
                      </span>
                      <span className="mt-3 block font-display text-[1.08rem] font-semibold leading-tight text-ink">{g.title}</span>
                      {g.note && <span className="mt-1.5 block text-[0.78rem] leading-snug text-ink-soft">{g.note}</span>}
                    </Link>
                    <div className="flex flex-col border-t border-line px-2 pb-2 pt-1.5">
                      <ul className="mb-3">
                        {links.map((c) => (
                          <li key={c.to}>
                            <Link to={c.to} className={cx('group/link flex items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface', a.hover)}>
                              {c.label}
                              <FiArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover/link:translate-x-0 group-hover/link:opacity-100" aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {book && (
                        <Link to={book.to} className={cx('mt-auto flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold shadow-sm transition-colors', a.book)}>
                          <FiCalendar className="h-4 w-4" aria-hidden />
                          {book.label}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
        <ul className="rounded-2xl border border-line bg-surface p-2 shadow-lift">
          {item.children.map((c) => (
            <li key={c.to}>
              <Link to={c.to} className="block rounded-xl px-4 py-3 transition-colors hover:bg-muted">
                <span className="block text-sm font-semibold text-ink">{c.label}</span>
                {c.note && <span className="mt-0.5 block text-[0.8rem] text-ink-soft">{c.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
        )}
      </div>
    </div>
  );
};

const MobileMenu = ({ site, open, onClose }) => {
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const rowClass = 'block rounded-xl px-3 py-3 font-medium text-ink hover:bg-muted';

  return createPortal(
    <div className={cx('fixed inset-0 z-[100] transition-[visibility] duration-300 lg:hidden', open ? 'visible' : 'pointer-events-none invisible')}>
      <div
        className={cx('absolute inset-0 bg-brand-950/60 backdrop-blur-sm transition-opacity', open ? 'opacity-100' : 'opacity-0')}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={cx(
          'absolute inset-y-0 right-0 flex w-[min(22rem,100vw)] flex-col bg-surface shadow-lift transition-transform duration-300 ease-out',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <BrandLockup brand={site.brand} compact />
          <button type="button" onClick={onClose} className="rounded-full p-2 text-ink hover:bg-muted" aria-label="Close menu">
            <FiX className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {!site.parent && (
            <Link to="/" onClick={onClose} className={rowClass}>
              Home
            </Link>
          )}
          {site.nav.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                onClick={onClose}
                className={item.highlight ? 'my-1 flex items-center gap-2.5 rounded-xl border border-gold-500/60 bg-gold-50 px-3 py-3 font-semibold text-brand-800 dark:bg-gold-500/10 dark:text-gold-300' : rowClass}
              >
                {item.highlight && <LiveDot />}
                {item.label}
                {item.badge && <span className="ml-auto text-xs font-semibold uppercase tracking-wider text-gold-700 dark:text-gold-400">{item.badge}</span>}
              </Link>
            ) : (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                  aria-expanded={expanded === item.label}
                  className={cx(
                    'flex w-full items-center justify-between rounded-xl px-3 py-3 text-ink hover:bg-muted',
                    item.highlight ? 'my-1 border border-gold-500/60 bg-gold-50 font-semibold text-brand-800 dark:bg-gold-500/10 dark:text-gold-300' : 'font-medium'
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    {item.highlight && <LiveDot />}
                    {item.label}
                    {item.highlight && <span className="rounded-full bg-gradient-to-r from-gold-500 via-sky-brand to-emerald-500 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-brand-950">3 labs</span>}
                  </span>
                  <FiChevronDown className={cx('h-4 w-4 transition-transform', expanded === item.label && 'rotate-180')} />
                </button>
                {expanded === item.label && item.groups && (
                  <div className="mb-2 ml-3 space-y-3 border-l border-line pl-3">
                    {item.groups.map((g) => (
                      <div key={g.title}>
                        <p className="px-3 pt-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-gold-700 dark:text-gold-400">{g.title}</p>
                        <ul>
                          {g.children.map((c) => (
                            <li key={c.to}>
                              <Link to={c.to} onClick={onClose} className="block rounded-lg px-3 py-2 text-[0.95rem] text-ink-soft hover:bg-muted hover:text-ink">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                {expanded === item.label && !item.groups && (
                  <ul className="mb-2 ml-3 border-l border-line pl-3">
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} onClick={onClose} className="block rounded-lg px-3 py-2.5 text-[0.95rem] text-ink-soft hover:bg-muted hover:text-ink">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          )}
          <Link to={site.cta.to} onClick={onClose} className={rowClass}>
            {site.cta.label}
          </Link>
          {site.parent && (
            <Link to="/" onClick={onClose} className="mt-4 flex items-center gap-2 rounded-xl border border-line px-3 py-3 font-medium text-ink hover:bg-muted">
              <FiArrowLeft className="h-4 w-4" /> AARTI Foundation home
            </Link>
          )}
        </nav>
        <div className="space-y-2 border-t border-line px-5 py-5 text-sm text-ink-soft">
          <a href={`mailto:${org.email}`} className="flex items-center gap-2 hover:text-ink">
            <FiMail className="h-4 w-4" /> {org.email}
          </a>
          <a href={`tel:${org.phoneHref}`} className="flex items-center gap-2 hover:text-ink">
            <FiPhone className="h-4 w-4" /> {org.phone}
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
};

const SiteHeader = ({ site }) => {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => setMenuOpen(false), [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <UtilityBar site={site} />
      <header
        className={cx(
          'sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300',
          scrolled ? 'border-line bg-surface/90 shadow-card backdrop-blur-md' : 'border-transparent bg-surface'
        )}
      >
        <Container className="relative flex h-[4.25rem] items-center justify-between gap-4 sm:h-20 lg:h-[5.5rem]">
          <BrandLockup brand={site.brand} collapseLg />

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {site.nav.map((item) =>
              item.children || item.groups ? (
                <DesktopDropdown key={item.label} item={item} active={isGroupActive(item, pathname)} />
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={item.highlight ? highlightClass(isGroupActive(item, pathname)) : navItemClass(isGroupActive(item, pathname))}
                >
                  {item.highlight && !item.noDot && <LiveDot />}
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle className="text-ink hover:bg-muted" />
            <Link
              to={site.cta.to}
              className="hidden whitespace-nowrap rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 dark:bg-gold-500 dark:text-brand-950 dark:hover:bg-gold-400 xl:inline-flex"
            >
              {site.cta.short || site.cta.label}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-muted lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <FiMenu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>
      <MobileMenu site={site} open={menuOpen} onClose={closeMenu} />
    </>
  );
};

export default SiteHeader;
