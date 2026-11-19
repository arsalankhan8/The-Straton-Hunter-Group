import { cn } from '../../lib/cn';

const icons = {
  arrow: {
    viewBox: '0 0 16 16',
    body: <path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
  },
  right: {
    viewBox: '0 0 16 16',
    body: <path d="M2.5 8h11M9 3.5L13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
  },
  check: {
    viewBox: '0 0 16 16',
    body: <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />,
  },
  pin: {
    viewBox: '0 0 16 16',
    body: (
      <>
        <path d="M8 14.5s4.5-4.2 4.5-7.7a4.5 4.5 0 10-9 0c0 3.5 4.5 7.7 4.5 7.7z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="8" cy="6.8" r="1.6" fill="currentColor" />
      </>
    ),
  },
  linkedin: {
    viewBox: '0 0 24 24',
    body: (
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
      />
    ),
  },
};

/** Inline SVG icon. Size with `size-*`, colour with `text-*` (uses currentColor). */
export function Icon({ name, className }) {
  const icon = icons[name];
  return (
    <svg viewBox={icon.viewBox} aria-hidden="true" focusable="false" className={cn('size-3.5 flex-none', className)}>
      {icon.body}
    </svg>
  );
}
