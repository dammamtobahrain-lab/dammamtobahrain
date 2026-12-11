import Link from 'next/link';
import { MessageCircle, Mail, Clock, Car } from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/config/contact';

const QUICK_LINKS = [
    ['/fare-calculator/', 'Fare Calculator'],
    ['/booking/', 'Book a Ride'],
    ['/services/', 'Our Services'],
    ['/fleet/', 'Our Fleet'],
    ['/locations/', 'All Service Areas'],
    ['/causeway-traffic/', 'Causeway Traffic'],
    ['/drivers/', 'Our Drivers'],
    ['/about-us/', 'About Us'],
    ['/blog/', 'Blog & Guides'],
    ['/destinations/', 'Bahrain Destinations'],
    ['/reviews/', 'Customer Reviews'],
    ['/contact-us/', 'Contact'],
];

const POPULAR_ROUTES = [
    ['/locations/al-khobar/', 'Al Khobar → Bahrain'],
    ['/locations/dammam/', 'Dammam → Bahrain'],
    ['/locations/jubail/', 'Jubail → Bahrain'],
    ['/locations/dhahran/', 'Dhahran → Bahrain'],
    ['/locations/riyadh/', 'Riyadh → Bahrain'],
    ['/locations/dammam-airport/', 'DMM Airport Pickup'],
    ['/locations/qatif/', 'Qatif → Bahrain'],
    ['/locations/hofuf/', 'Hofuf → Bahrain'],
    ['/services/bahrain-to-dammam/', 'Bahrain → Dammam'],
    ['/routes/riyadh-to-bahrain-airport/', 'Riyadh → Bahrain Airport'],
];

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <div className="site-footer-grid">
                    <div>
                        <Link href="/" className="site-footer-logo">
                            <span className="site-logo-mark" aria-hidden="true"><Car size={20} /></span>
                            Dammam to Bahrain
                        </Link>
                        <p className="site-footer-about">
                            Private, door-to-door taxi between Saudi Arabia and Bahrain over the King Fahd Causeway. Fixed quotes, causeway tolls included, pay after you arrive.
                        </p>
                        <Link href={WHATSAPP_URL} className="btn btn-whatsapp site-footer-cta">
                            <MessageCircle size={18} /> Book on WhatsApp
                        </Link>
                    </div>

                    <div>
                        <h3>Quick Links</h3>
                        <ul className="site-footer-list">
                            {QUICK_LINKS.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
                        </ul>
                    </div>

                    <div>
                        <h3>Popular Routes</h3>
                        <ul className="site-footer-list">
                            {POPULAR_ROUTES.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
                        </ul>
                    </div>

                    <div>
                        <h3>Contact</h3>
                        <ul className="site-footer-contact">
                            <li><MessageCircle size={18} /> <span>WhatsApp: {WHATSAPP_DISPLAY}</span></li>
                            <li><Mail size={18} /> <span>booking@dammamtobahrain.com</span></li>
                            <li><Clock size={18} /> <span>Open 24/7</span></li>
                        </ul>
                        <div className="site-footer-social">
                            <Link href="https://www.facebook.com/dammamtobahrain" target="_blank" rel="noopener noreferrer">Facebook</Link>
                            <Link href="https://www.instagram.com/dammamtobahrain" target="_blank" rel="noopener noreferrer">Instagram</Link>
                        </div>
                    </div>
                </div>

                <div className="site-footer-bottom">
                    <span>&copy; {new Date().getFullYear()} Dammam to Bahrain Taxi. All rights reserved.</span>
                    <nav aria-label="Legal">
                        <Link href="/privacy-policy/">Privacy Policy</Link>
                        <Link href="/terms-conditions/">Terms of Service</Link>
                        <Link href="/faq/">FAQ</Link>
                        <Link href="/sitemap.xml">Sitemap</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
