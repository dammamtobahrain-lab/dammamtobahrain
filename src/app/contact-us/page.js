import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import TrustBar from '@/components/sections/TrustBar';
import SchemaMarkup from '@/components/sections/SchemaMarkup';
import LastUpdated from '@/components/sections/LastUpdated';
import PageFAQ from '@/components/sections/PageFAQ';
import { WHATSAPP_URL } from '@/config/contact';

export const metadata = {
    title: "Contact Us | 24/7 Support | Dammam to Bahrain Taxi",
    description: "Contact Dammam to Bahrain Taxi. 24/7 WhatsApp support, email booking desk, and Al Khobar headquarters. Instant response for all transport inquiries.",
};

const contactFaqs = [
    {
        question: "How quickly do you respond to booking requests?",
        answer: "We respond to all booking requests within 15 minutes during business hours (6 AM - 12 AM). WhatsApp messages receive the fastest response. Email inquiries are typically answered within 1 hour."
    },
    {
        question: "Can I modify or cancel my booking?",
        answer: "Yes. Modifications and cancellations are free up to 24 hours before your scheduled pickup. Within 24 hours, a partial fee may apply. Contact us via WhatsApp or email to make changes."
    },
    {
        question: "Do you offer corporate accounts?",
        answer: "Yes. We offer dedicated corporate accounts with monthly invoicing, priority booking, and volume discounts. Contact us at info@dammamtobahrain.com to set up a corporate account for your company."
    },
];

export default function ContactUs() {
    return (
        <>
            <SchemaMarkup type="home" data={{
                breadcrumbs: [
                    { name: 'Home', href: '/' },
                    { name: 'Contact Us', href: '/contact-us/' },
                ],
                faqs: contactFaqs,
            }} />

            <PageHero
                title="Get in Touch"
                subtitle="24/7 Support for all your transport needs. We are here to assist you."
                label="CONTACT US"
            />
            <div className="section">
                <div className="container">

                    <div className="responsive-grid-equal" style={{ gap: '4rem' }}>

                        <div style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: '1.65', color: 'var(--color-text-main)' }}>
                            <p>
                                We value clear, direct communication. Whether you have a specific inquiry about a route, need to modify an existing reservation, or simply wish to speak with a representative, we are at your disposal.
                            </p>
                            <p>
                                Our office operates 24 hours a day, 7 days a week, 365 days a year. We monitor all channels continuously to ensure no client is left waiting.
                            </p>

                            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '1.8rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', color: 'var(--color-text-main)' }}>Headquarters</h3>
                            <p style={{ marginTop: '1rem' }}>
                                King Fahd Road<br />
                                Al Khobar 31952<br />
                                Kingdom of Saudi Arabia
                            </p>

                            <h3 style={{ fontFamily: 'Arial, sans-serif', textTransform: 'uppercase', marginTop: '2rem', borderBottom: '1px solid #000', paddingBottom: '5px' }}>Direct Lines</h3>
                            <p style={{ marginTop: '1rem' }}>
                                <strong>General Inquiries:</strong><br />
                                <span style={{ fontFamily: 'Courier New, monospace' }}>info@dammamtobahrain.com</span>
                            </p>
                            <p style={{ marginTop: '1rem' }}>
                                <strong>Booking Desk:</strong><br />
                                <span style={{ fontFamily: 'Courier New, monospace' }}>booking@dammamtobahrain.com</span>
                            </p>

                            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '1.8rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', color: 'var(--color-text-main)' }}>WhatsApp Support</h3>
                            <p style={{ marginTop: '1rem' }}>
                                For immediate assistance, please click the button below to chat with our operations team.
                            </p>
                            <a href={WHATSAPP_URL} className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-block', borderRadius: '0' }}>
                                OPEN WHATSAPP CHAT
                            </a>
                        </div>

                        <div style={{ background: 'var(--color-primary)', color: 'white', padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>
                            <h2 style={{ fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '1.2rem', color: 'white', fontSize: '1.3rem', letterSpacing: '0.05em' }}>Quick Booking via WhatsApp</h2>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1rem', lineHeight: '1.6', opacity: '0.9' }}>
                                We have moved to a direct WhatsApp booking system for faster responses and real-time coordination. Our team is available 24/7.
                            </p>
                            <a href={WHATSAPP_URL} className="btn btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', background: '#25D366', borderColor: '#25D366' }}>
                                CHAT ON WHATSAPP
                            </a>
                        </div>

                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="section" style={{ background: '#fafafa', padding: '4rem 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <PageFAQ faqs={contactFaqs} cityName="Contact" />
                </div>
            </div>

            {/* Trust Bar */}
            <TrustBar clientsServed="500+" />

            {/* Last Updated */}
            <div className="container">
                <LastUpdated date="February 19, 2026" />
            </div>
        </>
    );
}
