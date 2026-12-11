'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Car, MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/config/contact';

const NAV_LINKS = [
  { href: '/services/', label: 'Services' },
  { href: '/locations/', label: 'Routes' },
  { href: '/fleet/', label: 'Fleet' },
  { href: '/fare-calculator/', label: 'Prices' },
  { href: '/causeway-traffic/', label: 'Causeway Traffic' },
  { href: '/services/bahrain-to-dammam/', label: 'Bahrain → Dammam' },
];

const MOBILE_EXTRA = [
  { href: '/drivers/', label: 'Our Drivers' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/blog/', label: 'Travel Guides' },
  { href: '/contact-us/', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const current = (href) => (pathname === href || pathname === href.replace(/\/$/, '') ? 'page' : undefined);
  const close = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="site-logo" onClick={close} aria-label="Dammam to Bahrain Taxi, home">
          <span className="site-logo-mark" aria-hidden="true"><Car size={20} strokeWidth={2.25} /></span>
          <span>
            Dammam to Bahrain
            <small>Private Taxi · 24/7</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>{l.label}</Link>
          ))}
        </nav>

        <div className="site-header-cta">
          <Link
            href={WHATSAPP_URL}
            className="btn btn-whatsapp"
            data-track="quote_start"
            data-track-label="Navbar Book Now"
          >
            <MessageCircle size={18} /> <span className="btn-label">WhatsApp Quote</span>
          </Link>
          <button
            type="button"
            className="site-menu-btn"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="site-mobile-menu" aria-label="Mobile">
          <Link href="/" onClick={close}>Home</Link>
          {[...NAV_LINKS, ...MOBILE_EXTRA].map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)}>{l.label}</Link>
          ))}
          <Link href={WHATSAPP_URL} className="btn btn-whatsapp" onClick={close}>
            <MessageCircle size={18} /> Get a Quote on WhatsApp
          </Link>
        </nav>
      )}
    </header>
  );
}
