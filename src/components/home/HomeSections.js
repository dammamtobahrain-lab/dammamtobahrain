import Image from 'next/image';
import Link from 'next/link';
import {
    ArrowRight, BadgeCheck, Briefcase, Car, Clock, CreditCard, GraduationCap, Hotel,
    MapPin, MessageCircle, PawPrint, Plane, Route, ShieldCheck, Stamp, TreePalm, Users,
} from 'lucide-react';
import LeadForm from '@/components/LeadForm';
import { WHATSAPP_URL } from '@/config/contact';
import { fromFare } from '@/config/fares';
import heroImage from '../../../public/images/hero.png';

const quoteLink = (text) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

/* ---------------- Hero ---------------- */
export function HomeHero() {
    return (
        <section className="h-section h-hero">
            <Image
                src={heroImage}
                alt="Private taxi crossing the King Fahd Causeway from Saudi Arabia to Bahrain"
                fill
                priority
                sizes="100vw"
                placeholder="blur"
                className="h-hero-img"
            />
            <div className="h-hero-overlay" aria-hidden="true" />
            <div className="container h-hero-grid">
                <div className="h-hero-copy">
                    <span className="h-eyebrow h-eyebrow-light"><Route size={15} /> Saudi Arabia ⇄ Bahrain · 24/7</span>
                    <h1>Saudi Arabia to Bahrain Taxi, Private Transfer &amp; Chauffeur Service</h1>
                    <p className="h-hero-sub">
                        Door-to-door private rides from Dammam, Al Khobar and Dhahran to anywhere in Bahrain over the King Fahd Causeway. Fixed quote on WhatsApp, causeway toll included, pay after you arrive.
                    </p>
                    <div className="h-hero-actions">
                        <Link
                            href={quoteLink('Hi, I\'d like a quote for a taxi from Dammam to Bahrain. Pickup: [], Destination: [], Date: [], Time: [], Passengers: []')}
                            className="btn btn-whatsapp btn-lg"
                            data-track="quote_start"
                            data-track-label="Hero Primary WhatsApp CTA"
                        >
                            <MessageCircle size={20} /> Get a Quote on WhatsApp
                        </Link>
                        <Link href="/fare-calculator/" className="btn btn-light btn-lg" data-track="quote_start" data-track-label="Hero Check Price CTA">
                            Check Prices
                        </Link>
                    </div>
                    <ul className="h-hero-points">
                        <li><ShieldCheck size={18} /> Private vehicle, no sharing</li>
                        <li><MapPin size={18} /> Door-to-door pickup</li>
                        <li><Clock size={18} /> Available 24/7</li>
                    </ul>
                </div>
                <div className="h-hero-form">
                    <LeadForm defaultPickup="Dammam, Saudi Arabia" defaultDestination="Bahrain" title="Get Your Instant Quote" />
                </div>
            </div>
        </section>
    );
}

/* ---------------- Trust strip ---------------- */
const TRUST = [
    { icon: CreditCard, title: 'Pay after arrival', text: 'No prepayment. Cash, or card +15% VAT.' },
    { icon: BadgeCheck, title: 'Causeway toll included', text: 'One fixed price, no extras.' },
    { icon: Plane, title: 'Flight monitoring', text: 'Free on DMM & BAH pickups.' },
    { icon: Users, title: 'Professional drivers', text: 'Experienced on the causeway.' },
];

export function TrustStrip() {
    return (
        <section className="h-section h-trust" aria-label="Why book with us">
            <div className="container h-trust-grid">
                {TRUST.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="h-trust-item">
                        <span className="h-icon"><Icon size={22} /></span>
                        <div>
                            <strong>{title}</strong>
                            <span>{text}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ---------------- Routes ---------------- */
const DIRECTIONS = [
    { name: 'Dammam → Bahrain', desc: 'Dammam, Khobar & Dhahran pickup', href: '/locations/dammam/', tag: 'Most booked' },
    { name: 'Bahrain → Dammam', desc: 'Manama, Juffair & Seef pickup', href: '/services/bahrain-to-dammam/', tag: 'Return trip' },
    { name: 'Dammam Airport (DMM) → Bahrain', desc: 'Flight tracking & meet-and-greet', href: '/services/dammam-airport-to-bahrain/', tag: 'Airport' },
    { name: 'Bahrain Airport (BAH) → Dammam', desc: 'Flight tracking & meet-and-greet', href: '/services/bahrain-airport-to-dammam/', tag: 'Airport' },
];

const CITY_ROUTES = [
    { name: 'Al Khobar to Bahrain', slug: 'al-khobar', time: '45 min' },
    { name: 'Dammam to Bahrain', slug: 'dammam', time: '55 min' },
    { name: 'Dhahran to Bahrain', slug: 'dhahran', time: '40 min' },
    { name: 'Jubail to Bahrain', slug: 'jubail', time: '1.5 hrs' },
    { name: 'Qatif to Bahrain', slug: 'qatif', time: '60 min' },
    { name: 'Hofuf to Bahrain', slug: 'hofuf', time: '2 hrs' },
    { name: 'Riyadh to Bahrain', slug: 'riyadh', time: '4.5-5 hrs' },
    { name: 'DMM Airport Transfer', slug: 'dammam-airport', time: '75 min' },
];

export function RoutesSection() {
    return (
        <section className="h-section h-routes" id="routes">
            <div className="container">
                <div className="h-head">
                    <span className="h-eyebrow">Routes</span>
                    <h2>We cover both sides of the causeway</h2>
                    <p>Pick your direction for timings, pickup areas and a fixed quote. Tolls and fuel are always included.</p>
                </div>

                <div className="h-direction-grid">
                    {DIRECTIONS.map((d) => (
                        <Link key={d.name} href={d.href} className="h-direction" data-track="route_selected" data-track-label={d.name}>
                            <span className="h-tag">{d.tag}</span>
                            <h3>{d.name}</h3>
                            <p>{d.desc}</p>
                            <span className="h-link">View route <ArrowRight size={16} /></span>
                        </Link>
                    ))}
                </div>

                <h3 className="h-subhead">Popular pickup cities</h3>
                <div className="h-city-grid">
                    {CITY_ROUTES.map((r) => (
                        <Link key={r.slug} href={`/locations/${r.slug}/`} className="h-city">
                            <span className="h-city-icon"><MapPin size={18} /></span>
                            <span className="h-city-name">{r.name}</span>
                            <span className="h-city-meta">
                                <span className="h-city-time"><Clock size={14} /> {r.time}</span>
                                {fromFare(r.slug) && <span className="h-city-fare">from {fromFare(r.slug).toLocaleString('en-US')} SAR</span>}
                            </span>
                        </Link>
                    ))}
                </div>
                <div className="h-center">
                    <Link href="/locations/" className="btn btn-outline">See all pickup locations <ArrowRight size={18} /></Link>
                </div>
            </div>
        </section>
    );
}

/* ---------------- How it works ---------------- */
const STEPS = [
    { title: 'Send your trip details', text: 'Tell us pickup, destination, date and passengers on WhatsApp or with the quote form.' },
    { title: 'Get a fixed quote', text: 'We reply with one all-inclusive price: vehicle, fuel and causeway toll. No surprises later.' },
    { title: 'Ride door-to-door', text: 'Your driver picks you up, handles the crossing with you and drops you at the door. Pay on arrival.' },
];

export function HowItWorks() {
    return (
        <section className="h-section h-steps">
            <div className="container">
                <div className="h-head">
                    <span className="h-eyebrow">How it works</span>
                    <h2>Book your crossing in three steps</h2>
                </div>
                <ol className="h-steps-grid">
                    {STEPS.map((s, i) => (
                        <li key={s.title} className="h-step">
                            <span className="h-step-num">{i + 1}</span>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </li>
                    ))}
                </ol>
                <div className="h-center">
                    <Link href={WHATSAPP_URL} className="btn btn-whatsapp btn-lg" data-track="quote_start" data-track-label="How It Works CTA">
                        <MessageCircle size={20} /> Start on WhatsApp
                    </Link>
                </div>
            </div>
        </section>
    );
}

/* ---------------- Fleet ---------------- */
const FLEET = [
    { name: 'Toyota Camry', type: 'Executive sedan', pax: '3 passengers', bags: '2 large bags', href: '/fleet/camry/' },
    { name: 'Lexus ES', type: 'Luxury sedan', pax: '3 passengers', bags: '2 large bags', href: '/fleet/lexus/' },
    { name: 'GMC Yukon XL', type: 'Family SUV', pax: '6-7 passengers', bags: '6+ large bags', href: '/fleet/gmc-yukon/' },
    { name: 'Hyundai Staria', type: 'Group van', pax: '7 passengers', bags: '4-5 large bags', href: '/fleet/hyundai-staria/' },
];

export function FleetSection() {
    return (
        <section className="h-section h-fleet">
            <div className="container">
                <div className="h-head">
                    <span className="h-eyebrow">Our fleet</span>
                    <h2>The right car for every trip</h2>
                    <p>Clean, air-conditioned private vehicles. Child seats available on request.</p>
                </div>
                <div className="h-fleet-grid">
                    {FLEET.map((v) => (
                        <Link key={v.name} href={v.href} className="h-vehicle">
                            <span className="h-vehicle-icon"><Car size={28} /></span>
                            <span className="h-vehicle-type">{v.type}</span>
                            <h3>{v.name}</h3>
                            <ul>
                                <li><Users size={16} /> {v.pax}</li>
                                <li><Briefcase size={16} /> {v.bags}</li>
                            </ul>
                            <span className="h-link">View details <ArrowRight size={16} /></span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ---------------- Services ---------------- */
const SERVICES = [
    { icon: Plane, name: 'Airport transfers', text: 'DMM and BAH pickups with flight tracking.', href: '/services/airport-transfers/' },
    { icon: Briefcase, name: 'Business travel', text: 'Punctual executive rides and receipts.', href: '/services/business-meetings/' },
    { icon: Users, name: 'Family taxi', text: 'Spacious SUVs and free child seats.', href: '/services/family-taxi/' },
    { icon: Stamp, name: 'Visa run', text: 'Same-day round trip to Bahrain and back.', href: '/services/visa-run/' },
    { icon: Hotel, name: 'Hotel transfers', text: 'Lobby to lobby, luggage handled.', href: '/services/hotel-transfers/' },
    { icon: TreePalm, name: 'Weekend getaway', text: 'Relaxed rides for your Bahrain weekend.', href: '/services/weekend-getaway/' },
    { icon: GraduationCap, name: 'Student transport', text: 'Safe regular rides for students.', href: '/services/student-transport/' },
    { icon: PawPrint, name: 'Pet transport', text: 'Cats and dogs, permits arranged.', href: '/services/pet-transport/' },
];

export function ServicesSection() {
    return (
        <section className="h-section h-services">
            <div className="container">
                <div className="h-head">
                    <span className="h-eyebrow">Services</span>
                    <h2>Private transfers for every reason to cross</h2>
                </div>
                <div className="h-service-grid">
                    {SERVICES.map(({ icon: Icon, name, text, href }) => (
                        <Link key={href} href={href} className="h-service">
                            <span className="h-icon"><Icon size={22} /></span>
                            <h3>{name}</h3>
                            <p>{text}</p>
                        </Link>
                    ))}
                </div>
                <div className="h-center">
                    <Link href="/services/" className="btn btn-outline">All services <ArrowRight size={18} /></Link>
                </div>
            </div>
        </section>
    );
}

/* ---------------- Final CTA ---------------- */
export function FinalCta() {
    return (
        <section className="h-section h-final">
            <div className="container">
                <div className="h-final-box">
                    <div>
                        <h2>Ready to cross to Bahrain?</h2>
                        <p>Send your pickup, date and passengers. We reply with a fixed, all-inclusive quote.</p>
                    </div>
                    <div className="h-final-actions">
                        <Link href={WHATSAPP_URL} className="btn btn-whatsapp btn-lg" data-track="quote_start" data-track-label="Final CTA WhatsApp">
                            <MessageCircle size={20} /> Get a Quote on WhatsApp
                        </Link>
                        <Link href="/fare-calculator/" className="btn btn-light btn-lg">Check Prices</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
