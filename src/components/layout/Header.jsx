import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useDivision } from '../../context/DivisionContext';
import { MQ, useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrollFrame } from '../../hooks/useScrollY';
import { brand, links, nav } from '../../data/content';
import { cn } from '../../lib/cn';
import { Button, Container, Eyebrow, Icon, Link } from '../ui';

export function Header() {
  const isDesktopNav = useMediaQuery(MQ.nav);
  const { goToDivision } = useDivision();
  const { pathname } = useLocation();
  const isCurrent = (href) => href === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useScrollFrame(useCallback(() => setScrolled(window.scrollY > 40), []));

  // Lock page scroll behind the mobile menu; close it when reaching desktop width.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);
  useEffect(() => {
    if (isDesktopNav) setMobileOpen(false);
  }, [isDesktopNav]);

  const toggleRef = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const menu = document.getElementById('mobile-menu');
        const links = Array.from(menu?.querySelectorAll('a[href], button') ?? []);
        const first = links[0];
        const last = links[links.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === toggleRef.current)) {
          e.preventDefault(); last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); toggleRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === toggleRef.current) {
          e.preventDefault(); first?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // collapsed: utility bar slides away. solid: white bar + dark text (not while the navy mobile menu is open).
  const collapsed = scrolled || megaOpen;
  const solid = collapsed && !mobileOpen;
  const lightLogo = !solid;

  const onNavigate = (item) => {
    if (item.href?.endsWith('#expertise')) goToDivision(item.division);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 text-white transition-transform duration-450 ease-brand',
          collapsed && '-translate-y-(--spacing-utility)',
          !solid && 'surface-dark',
        )}
      >
        {/* Utility bar (md+) */}
        <div className="hidden h-utility bg-navy-950 text-xs text-white/70 md:block">
          <Container className="flex h-full items-center justify-between">
            <p className="inline-flex items-center gap-2">
              <Icon name="pin" />
              {brand.location}
            </p>
            <ul className="flex items-center gap-7">
              {nav.utility.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={links.linkedin} newTab aria-label="StratonHunter on LinkedIn" className="flex transition-colors hover:text-white">
                  <Icon name="linkedin" />
                </Link>
              </li>
            </ul>
          </Container>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            'relative h-header border-b transition-[background-color,box-shadow] duration-350 ease-brand',
            mobileOpen && 'border-white/10 bg-navy-900',
            !mobileOpen && solid && 'border-transparent bg-white shadow-[0_1px_0_var(--color-line)]',
            !mobileOpen && !solid && 'border-white/12',
          )}
        >
          <Container className="flex h-full items-center gap-4 xl:gap-8">
            <Link href="/" aria-label={`${brand.name} — home`} className="relative block w-41 flex-none lg:w-44 xl:w-50">
              <img src={brand.logoLight} alt={brand.name} width="200" height="41" className={cn('h-auto w-full transition-opacity duration-300', !lightLogo && 'opacity-0')} />
              <img
                src={brand.logoDark}
                alt=""
                aria-hidden="true"
                width="200"
                height="41"
                className={cn('absolute inset-0 h-auto w-full transition-opacity duration-300', lightLogo && 'opacity-0')}
              />
            </Link>

            <nav aria-label="Primary" className="ml-auto hidden nav:block">
              <ul className="flex items-center gap-1">
                {nav.primary.map((item) =>
                  item.mega ? (
                    <MegaMenuItem key={item.label} item={item} current={isCurrent(item.href)} solid={solid} open={megaOpen} setOpen={setMegaOpen} onNavigate={() => onNavigate(item)} />
                  ) : (
                    <li key={item.label}>
                      <NavLink href={item.href} solid={solid} current={isCurrent(item.href)} onClick={() => onNavigate(item)}>
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <Button href={nav.cta.href} arrow className="hidden flex-none px-4.5 py-3 nav:inline-flex xl:px-5.5 xl:py-3.5">
              {nav.cta.label}
            </Button>

            <MenuToggle ref={toggleRef} open={mobileOpen} dark={solid} onClick={() => setMobileOpen((o) => !o)} />
          </Container>
        </div>
      </header>

      <MobileMenu open={mobileOpen} collapsed={collapsed} onNavigate={(item) => { onNavigate(item); setMobileOpen(false); }} />
    </>
  );
}

/* ---------- Pieces ---------- */

function NavLink({ href, solid, active, current, chevron, className, children, ...rest }) {
  return (
    <Link
      href={href}
      className={cn(
        'group/nl relative inline-flex h-header items-center px-2.5 text-sm font-medium tracking-[-0.005em] transition-colors duration-250 xl:px-3.5',
        solid ? 'text-navy-800' : 'text-white/90',
        chevron && 'pr-6 xl:pr-7',
        className,
      )}
      aria-current={current ? 'page' : undefined}
      {...rest}
    >
      {children}
      {/* underline */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute bottom-6 left-2.5 h-px origin-right scale-x-0 bg-current transition-transform duration-400 ease-out-expo group-hover/nl:origin-left group-hover/nl:scale-x-100 xl:left-3.5',
          chevron ? 'right-6 xl:right-7' : 'right-2.5 xl:right-3.5',
          (active || current) && 'origin-left scale-x-100',
        )}
      />
      {chevron && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute right-2.5 top-1/2 size-1.5 border-r-[1.5px] border-b-[1.5px] border-current transition-transform duration-300 ease-brand xl:right-3.5',
            active ? '-mt-px -rotate-135' : '-mt-1.25 rotate-45',
          )}
        />
      )}
    </Link>
  );
}

function MegaMenuItem({ item, current, solid, open, setOpen, onNavigate }) {
  const isDesktopNav = useMediaQuery(MQ.nav);
  const closeTimer = useRef();
  const itemRef = useRef(null);
  const triggerRef = useRef(null);

  const show = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = () => setOpen(false);

  return (
    <li
      ref={itemRef}
      onMouseEnter={() => isDesktopNav && show()}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(hide, 160);
      }}
      onBlur={(e) => {
        if (!itemRef.current.contains(e.relatedTarget)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          hide();
          triggerRef.current?.focus();
        }
      }}
    >
      <NavLink
        ref={triggerRef}
        href={item.href}
        solid={solid}
        chevron
        active={open}
        current={current}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={(e) => {
          e.preventDefault();
          if (open) hide();
          else show();
        }}
      >
        {item.label}
      </NavLink>

      <div
        role="group"
        aria-label={item.label}
        className={cn(
          'absolute inset-x-0 top-full mx-auto grid w-[min(100%_-_var(--spacing-gutter)*2,var(--container-shell))] grid-cols-[1fr_1.3fr] gap-16 rounded-b-md bg-white px-12 py-10 text-ink-2 shadow-card [--focus-ring:var(--color-green-600)]',
          'transition-[opacity,translate,visibility] duration-300 ease-brand',
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <div>
          <Eyebrow className="mb-4">{item.label}</Eyebrow>
          <p className="font-display text-h5 font-medium text-navy-800">{item.mega.intro}</p>
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-8">
          {item.mega.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => {
                  hide();
                  onNavigate();
                }}
                className="group/ml flex items-center justify-between border-b border-line py-4 font-medium text-navy-800 transition-colors hover:text-green-700"
              >
                {link.label}
                <span aria-hidden="true" className="-translate-x-1.5 text-green-600 opacity-0 transition duration-300 ease-brand group-hover/ml:translate-x-0 group-hover/ml:opacity-100">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MenuToggle({ ref, open, dark, onClick }) {
  const bar = 'absolute left-3.25 h-[1.6px] w-5.5 rounded-full bg-current transition-[top,rotate,opacity] duration-350 ease-brand';
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-controls="mobile-menu"
      aria-expanded={open}
      className={cn('relative -mr-3 ml-auto size-12 nav:hidden', dark ? 'text-navy-800' : 'text-white')}
    >
      <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      <span aria-hidden="true" className={cn(bar, open ? 'top-[23px] rotate-45' : 'top-4')} />
      <span aria-hidden="true" className={cn(bar, 'top-[23px]', open && 'opacity-0')} />
      <span aria-hidden="true" className={cn(bar, open ? 'top-[23px] -rotate-45' : 'top-[30px]')} />
    </button>
  );
}

function MobileMenu({ open, collapsed, onNavigate }) {
  return (
    <div
      id="mobile-menu"
      className={cn(
        'surface-dark fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-navy-900 pt-6 pb-12 text-white nav:hidden',
        collapsed ? 'top-header' : 'top-[calc(var(--spacing-utility)+var(--spacing-header))]',
        'transition-[opacity,translate,visibility] duration-350 ease-brand',
        open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0',
      )}
    >
      <Container as="nav" aria-label="Mobile">
        <ul>
          {nav.primary.map((item) => (
            <li key={item.label} className="border-b border-white/10">
              <Link
                href={item.href}
                onClick={() => onNavigate(item)}
                className="flex items-center justify-between py-5 font-display text-h3 font-medium"
              >
                {item.label}
                <span aria-hidden="true" className="text-lead text-lime-400">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6">
          <Button href={nav.cta.href} block arrow onClick={() => onNavigate(nav.cta)}>
            {nav.cta.label}
          </Button>
          <p className="text-center text-sm text-white/60">{brand.location}</p>
        </div>
      </Container>
    </div>
  );
}
