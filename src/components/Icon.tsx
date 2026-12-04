import type { SVGProps } from 'react';

export type IconName =
  | 'museum' | 'sun' | 'moon' | 'monitor'
  | 'technology' | 'medicine' | 'space' | 'environment' | 'transport' | 'society'
  | 'folder' | 'check-circle' | 'sparkles' | 'trophy' | 'close' | 'chevron-start';

/** Hand-drawn, single-color line icons (24x24, stroke-based). No icon library: keeps the app dependency-free. */
const PATHS: Record<IconName, React.ReactNode> = {
  museum: (
    <>
      <path d="M3 10l9-6 9 6" />
      <path d="M4 10h16M3 21h18" />
      <path d="M6 10v11M10.5 10v11M13.5 10v11M18 10v11" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8L6 18M18 6l1.8-1.8" />
    </>
  ),
  moon: <path d="M20.5 13.4A8.5 8.5 0 1 1 10.6 3.5a6.5 6.5 0 0 0 9.9 9.9Z" />,
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
      <path d="M8 20.5h8M12 16.5v4" />
    </>
  ),
  technology: (
    <>
      <rect x="7.5" y="7.5" width="9" height="9" rx="1" />
      <path d="M9.5 2v3.5M12 2v3.5M14.5 2v3.5M9.5 18.5V22M12 18.5V22M14.5 18.5V22M2 9.5h3.5M2 12h3.5M2 14.5h3.5M18.5 9.5H22M18.5 12H22M18.5 14.5H22" />
    </>
  ),
  medicine: (
    <>
      <path d="M8 3c0 4.5 8 4.5 8 9s-8 4.5-8 9" />
      <path d="M16 3c0 4.5-8 4.5-8 9s8 4.5 8 9" />
      <path d="M8.6 7h6.8M8.6 17h6.8M8 12h8" />
    </>
  ),
  space: (
    <>
      <path d="M12 2.5c2.8 2 4.5 5.6 4.5 9 0 2-.8 3.8-1.8 5l-2.7 2.8-2.7-2.8c-1-1.2-1.8-3-1.8-5 0-3.4 1.7-7 4.5-9Z" />
      <circle cx="12" cy="10.5" r="1.8" />
      <path d="M9 17.5l-2.5 3.8M15 17.5l2.5 3.8" />
    </>
  ),
  environment: (
    <>
      <path d="M5 21c0-9 4-15 14-15 0 10-5 14-14 15Z" />
      <path d="M5.5 20.5C8 15 11.5 11.5 17.5 8.5" />
    </>
  ),
  transport: (
    <>
      <rect x="5" y="4" width="14" height="12.5" rx="3" />
      <path d="M5 11.5h14" />
      <circle cx="8.5" cy="14" r=".9" />
      <circle cx="15.5" cy="14" r=".9" />
      <path d="M8.5 16.8L6 20.5M15.5 16.8l2.5 3.7" />
    </>
  ),
  society: (
    <>
      <circle cx="8.5" cy="8" r="3" />
      <circle cx="16" cy="8.5" r="2.6" />
      <path d="M2.5 20.5c0-4 2.8-6.5 6-6.5s6 2.5 6 6.5" />
      <path d="M13 14.4c2.6.3 4.5 2.5 4.5 6.1" />
    </>
  ),
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />,
  'check-circle': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M7.8 12.5l2.6 2.6L16.5 9" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5l1.6 4.4 4.4 1.6-4.4 1.6L12 15.5l-1.6-4.4-4.4-1.6 4.4-1.6L12 3.5Z" />
      <path d="M19 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H5.5a2.5 2.5 0 0 0 2.5 4M16 5h2.5A2.5 2.5 0 0 1 16 9" />
      <path d="M12 12.5v3.5M9 20.5h6M9 18h6v2.5H9Z" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  'chevron-start': <path d="M15 5.5l-6.5 6.5 6.5 6.5" />,
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"
      className={className ? `icon ${className}` : 'icon'} aria-hidden="true" focusable="false"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
