import type { ReactNode } from 'react'

const glyphs = {
  brand: (
    <>
      <path
        d="M9 2a7 7 0 0 1 0 14H2l5-5h2a2 2 0 1 0 0-4H4l5-5Z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m5 14 5-5" stroke="#fff9f3" strokeWidth="1.1" />
    </>
  ),
  compass: (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <path d="m11.8 6.2-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5Z" />
    </>
  ),
  flask: (
    <path d="M7 2.5h4m-3.5 0v5L4 13.2a1.5 1.5 0 0 0 1.3 2.3h7.4a1.5 1.5 0 0 0 1.3-2.3l-3.5-5.7v-5M6 11h6" />
  ),
  book: (
    <>
      <path d="M9 5a6.2 6.2 0 0 0-6.5-1v10a6.2 6.2 0 0 1 6.5 1 6.2 6.2 0 0 1 6.5-1V4A6.2 6.2 0 0 0 9 5Z" />
      <path d="M9 5v10" />
    </>
  ),
  data: (
    <>
      <ellipse cx="9" cy="4.5" rx="6" ry="2.5" />
      <path d="M3 4.5v4.4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V4.5M3 9v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V9" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="4.5" height="4.5" rx=".5" />
      <rect x="10.5" y="3" width="4.5" height="4.5" rx=".5" />
      <rect x="3" y="10.5" width="4.5" height="4.5" rx=".5" />
      <rect x="10.5" y="10.5" width="4.5" height="4.5" rx=".5" />
    </>
  ),
  map: (
    <path d="m2.5 4 4.3-1.6 4.4 1.7 4.3-1.6v11.4l-4.3 1.6-4.4-1.7-4.3 1.6V4Zm4.3-1.6v11.4m4.4-9.7v11.4" />
  ),
  search: (
    <>
      <circle cx="7.7" cy="7.7" r="4.4" />
      <path d="m11 11 3.7 3.7" />
    </>
  ),
  chevron: <path d="m7 4.5 4.5 4.5L7 13.5" />,
  down: <path d="m5 7 4 4 4-4" />,
  north: <path d="m9 2.5 4.7 12-4.7-3-4.7 3 4.7-12Z" />,
  road: (
    <>
      <path d="M6.5 2.5 3 15.5m8.5-13L15 15.5m-6-13V5m0 2.7v2.5m0 2.7v2.6" />
    </>
  ),
  pin: (
    <>
      <path d="M14 7.5c0 3.7-5 7.5-5 7.5s-5-3.8-5-7.5a5 5 0 0 1 10 0Z" />
      <circle cx="9" cy="7.5" r="1.6" />
    </>
  ),
  layers: <path d="m9 3 6.5 3.6L9 10.2 2.5 6.6 9 3Zm-6.5 6.5L9 13.1l6.5-3.6m-13 3L9 16l6.5-3.5" />,
  expand: <path d="M2 7V2h5m4 0h5v5m0 4v5h-5m-4 0H2v-5" />,
  shrink: <path d="M2 6h4V2m6 0v4h4m0 6h-4v4m-6 0v-4H2" />,
  link: <path d="M6.5 6.5l2-2a4 4 0 116 5.3l-2 2M11.5 11.5l-2 2a4 4 0 11-6-5.3l2-2M6.5 11.5l5-5" />,
  pause: <path d="M6 4v10m6-10v10" strokeWidth="3" />,
  play: <path d="m6 3.7 8 5.3-8 5.3V3.7Z" fill="currentColor" strokeWidth="1" />,
  stop: <rect x="4.3" y="4.3" width="9.4" height="9.4" rx="1" fill="currentColor" />,
  undo: <path d="M3 8h7.5a4 4 0 0 1 0 8M3 8l3.5-3.5M3 8l3.5 3.5" />,
  redo: <path d="M15 8H7.5a4 4 0 0 0 0 8M15 8l-3.5-3.5M15 8l-3.5 3.5" />,
  reset: (
    <>
      <path d="M3.5 6.5A6 6 0 1 1 3 11M3.5 3.5v3.8h3.8" />
    </>
  ),
  compare: (
    <>
      <rect x="3" y="4" width="12" height="10" rx="1.25" />
      <path d="M9 4v10m-3-7h.01M12 11h.01" />
    </>
  ),
  info: (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <path d="M9 8.1v4m0-6.3h.01" />
    </>
  ),
  block: (
    <>
      <circle cx="9" cy="9" r="6.4" />
      <path d="m4.5 4.5 9 9" />
    </>
  ),
  check: <path d="m4.5 9 3 3 6-6" />,
  clock: (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <path d="M9 5.5v4l2.5 1.5" />
    </>
  ),
  close: <path d="m5 5 8 8m0-8-8 8" />,
  external: (
    <path d="M10 3h5v5m0-5-6 6m5 1v4.5a.5.5 0 0 1-.5.5H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4" />
  ),
  menu: <path d="M3.5 9h.01M9 9h.01m5.5 0h.01" strokeWidth="2.5" />,
  download: <path d="M9 2.5v9m-3.5-3.5 3.5 3.5L12.5 8M3 12v3h12v-3" />,
  upload: <path d="M9 11.5v-9M5.5 6 9 2.5 12.5 6M3 12v3h12v-3" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof glyphs

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {glyphs[name]}
    </svg>
  )
}
