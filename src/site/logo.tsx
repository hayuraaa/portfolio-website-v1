/**
 * H as a stem and one pen stroke, sharing the loop of the l's in the greeting.
 * Black and cream, swapped in dark mode.
 * The tab icons are a heavier cut of the same drawing: src/app/icon.svg, favicon.ico, apple-icon.png.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <rect width="64" height="64" rx="20" fill="var(--logo-tile)" />
      <path
        transform="translate(-1.6 .8)"
        d="M19.5 14v36M19.5 38.5C32 37.5 46.5 29 46.5 19.5c0-4.7-2.6-7-5.7-7-4.3 0-6.3 3.8-6.3 9.5v19c0 6.2 2.7 9 6.5 9 2.8 0 5-1.3 7-3.8"
        fill="none"
        stroke="var(--logo-letter)"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
