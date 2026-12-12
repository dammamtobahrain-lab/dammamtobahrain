import Image from "next/image";
import Link from "next/link";
import { MessageCircle, MapPin, Clock, Route, Tag } from "lucide-react";
import { WHATSAPP_URL } from '@/config/contact';
import heroImage from '../../../public/images/hero.png';

// Shared hero for inner pages: same photo + navy overlay look as the homepage.
// Props:
// - title: H1 text
// - subtitle: supporting text
// - label: small eyebrow label (e.g. "SERVICE AREA")
// - ctaText / ctaLink: primary button (green WhatsApp style when it links to WhatsApp)
// - facts: optional quick facts, e.g. { distance: '~65 KM', time: '~55-70 min', origin: 'Dammam' }
export default function PageHero({
    title,
    subtitle,
    label = "PRIVATE TRANSFERS",
    ctaText = "Get a Quote on WhatsApp",
    ctaLink = WHATSAPP_URL,
    facts,
}) {
    const isWhatsApp = typeof ctaLink === 'string' && ctaLink.startsWith(WHATSAPP_URL);
    const factItems = facts ? [
        facts.origin && { icon: MapPin, text: `From ${facts.origin}` },
        facts.distance && { icon: Route, text: facts.distance.replace(/KM$/i, 'km') },
        facts.time && { icon: Clock, text: facts.time },
        facts.fare && { icon: Tag, text: facts.fare },
    ].filter(Boolean) : [];

    return (
        <section className="page-hero">
            <Image
                src={heroImage}
                alt=""
                fill
                priority
                sizes="100vw"
                placeholder="blur"
                className="page-hero-img"
            />
            <div className="page-hero-overlay" aria-hidden="true" />
            <div className="container page-hero-inner">
                <span className="page-hero-label">{label}</span>
                <h1>{title}</h1>
                {subtitle && <p className="page-hero-sub">{subtitle}</p>}

                {factItems.length > 0 && (
                    <ul className="page-hero-facts">
                        {factItems.map(({ icon: Icon, text }) => (
                            <li key={text}><Icon size={16} /> {text}</li>
                        ))}
                    </ul>
                )}

                <div className="page-hero-actions">
                    <Link
                        href={ctaLink}
                        className={`btn btn-lg ${isWhatsApp ? 'btn-whatsapp' : 'btn-light'}`}
                        data-track="quote_start"
                        data-track-label={`Page Hero: ${ctaText}`}
                    >
                        {isWhatsApp && <MessageCircle size={20} />} {ctaText}
                    </Link>
                    <Link href="/fare-calculator/" className="btn btn-lg page-hero-secondary">
                        Check Prices
                    </Link>
                </div>
            </div>
        </section>
    );
}
