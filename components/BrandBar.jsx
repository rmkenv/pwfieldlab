'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND, MODULES } from '../lib/brand';
import './brand-bar.css';

export function WrenchMark() {
  return (
    <svg className="pw-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#e8a317" />
      <g transform="rotate(45 32 32)" fill="#1f4e79">
        <path d="M22 7h19v7H30v4h-8z" />
        <path d="M22 22h15v7h-3v26a4 4 0 0 1-8 0V29h-4z" />
        <path d="M37 14h4v10h-4z" />
      </g>
    </svg>
  );
}

export default function BrandBar() {
  const pathname = usePathname();
  return (
    <header className="pw-bar">
      <Link className="pw-lockup" href="/workspace">
        <WrenchMark />
        <span>{BRAND.product} <b>{BRAND.component}</b></span>
      </Link>
      <nav aria-label="Training modules">
        {MODULES.map((m) => (
          <Link key={m.href} href={m.href} aria-current={pathname === m.href ? 'page' : undefined}>{m.label}</Link>
        ))}
      </nav>
      {BRAND.productUrl && <a className="pw-product" href={BRAND.productUrl}>Open {BRAND.product} ↗</a>}
    </header>
  );
}
