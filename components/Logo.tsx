import Link from "next/link";

export function MarkForward({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Finoveda forward ledger mark">
      <rect x="3" y="3" width="42" height="42" rx="13" fill="currentColor" />
      <path d="M14.5 34V14.5H30M14.5 24H26" fill="none" stroke="var(--mark-ink, #fff)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="m25 34 9-9m0 0h-6.2m6.2 0v6.2" fill="none" stroke="var(--mark-pop, #b9d2ff)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MarkConverge({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Finoveda convergence mark">
      <circle cx="24" cy="24" r="21" fill="currentColor" />
      <path d="M11 14.5h6.5c5.5 0 7 3 7 9.5s2.7 9.5 8.2 9.5H37M11 24h13.5M11 33.5h6.5c4.2 0 6.5-2.2 6.5-6.5" fill="none" stroke="var(--mark-ink, #0a255f)" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="35.5" cy="33.5" r="3.5" fill="var(--mark-pop, #3f6fff)" />
    </svg>
  );
}

export function MarkOrbit({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="Finoveda orbit mark">
      <rect x="3" y="3" width="42" height="42" rx="21" fill="currentColor" />
      <path d="M13.5 27.5c2.8 7.1 13.1 9.3 19.1 3.5 5.8-5.6 3.4-15.6-4.4-17.8" fill="none" stroke="var(--mark-pop, #82adff)" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 31V17h11M18 23.5h8" fill="none" stroke="var(--mark-ink, #fff)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="28.5" cy="13.3" r="3" fill="var(--mark-ink, #fff)" />
    </svg>
  );
}

export const Mark = MarkForward;

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className={`logo ${inverted ? "logo--inverted" : ""}`} aria-label="Finoveda home">
      <MarkForward />
      <span>finoveda</span>
    </Link>
  );
}
