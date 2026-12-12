import Link from 'next/link';
import { WHATSAPP_URL } from '@/config/contact';
import PageHero from '@/components/ui/PageHero';
import FareTable from '@/components/sections/FareTable';
import { AIRPORT_ROUTES } from '@/config/fares';

export const metadata = {
    title: 'Dammam to Bahrain Taxi Prices | Fares From 350 SAR',
    description: 'Saudi Arabia to Bahrain taxi prices: Khobar from 350 SAR, Dammam from 400 SAR, Jubail from 500 SAR, Riyadh from 1,250 SAR. Causeway toll included.',
    alternates: { canonical: '/fare-calculator/' },
};

const routes = [
    { from: 'Al Khobar', time: '45-60 min' },
    { from: 'Dhahran', time: '40-55 min' },
    { from: 'Dammam City', time: '55-70 min' },
    { from: 'Dammam Airport (DMM)', time: '75-90 min' },
    { from: 'Qatif', time: '55-70 min' },
    { from: 'Abqaiq', time: '70-85 min' },
    { from: 'Ras Tanura', time: '80-100 min' },
    { from: 'Jubail', time: '90-115 min' },
    { from: 'Hofuf (Al-Ahsa)', time: '2-2.5 hrs' },
    { from: 'Safaniya', time: '2.5-3 hrs' },
    { from: 'Khafji', time: '3-3.5 hrs' },
    { from: 'Riyadh', time: '4-5 hrs' },
    { from: 'Al Kharj', time: '3.5-4.5 hrs' },
    { from: 'Jeddah', time: '5-6 hrs' },
];

export default function GetQuotePage() {
    return (
        <>
            <PageHero
                label="Prices"
                title="Saudi Arabia to Bahrain Taxi Prices"
                subtitle="Starting fares per vehicle, one way, with the causeway toll included. Tell us your pickup address and date for your fixed price on WhatsApp."
            />

            <div className="section" style={{ background: '#f9f9f9' }}>
                <div className="container" style={{ maxWidth: '800px' }}>

                    <FareTable title="Starting Fares to Bahrain" />
                    <p style={{ fontSize: '0.85rem', color: '#555', margin: '-1rem 0 2rem' }}>
                        Travelling from Bahrain? The same fares apply in the other direction. Other pickup cities and Dammam Airport (DMM) transfers are quoted on WhatsApp.
                    </p>

                    <FareTable routes={AIRPORT_ROUTES} title="Bahrain Airport (BAH) Fares" />

                    {/* Main CTA Card */}
                    <div style={{ background: 'white', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 30px rgba(0,0,0,0.08)', border: '1px solid #eee', textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.75rem' }}>Get Your Price in 60 Seconds</h2>
                        <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '480px', margin: '0 auto 1.5rem' }}>
                            Send us a WhatsApp message with your pickup city, vehicle preference, and number of passengers — we'll reply with a fixed price immediately.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link
                                href={`${WHATSAPP_URL}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20taxi%20to%20Bahrain.%20Pickup%3A%20%5BYour%20City%5D%2C%20Vehicle%3A%20%5BSedan%2FSUV%2FVan%5D%2C%20Passengers%3A%20%5BNumber%5D%2C%20Date%3A%20%5BDate%5D`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: 'white', padding: '14px 32px', borderRadius: '8px', fontWeight: '800', textDecoration: 'none', fontSize: '1rem' }}
                                data-track="quote_start"
                                data-track-label="Fare Calculator Main CTA"
                            >
                                GET QUOTE ON WHATSAPP
                            </Link>
                        </div>
                        <p style={{ marginTop: '1.25rem', fontSize: '0.8rem' }}>
                            Traveling the other way? <Link href="/services/bahrain-to-dammam/" style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'underline' }}>Get a Bahrain to Dammam quote →</Link>
                        </p>
                    </div>

                    {/* What affects price */}
                    <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '1.25rem' }}>What Affects Your Price</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
                            {[
                                'Pickup location', 'Destination', 'Vehicle type', 'Passenger count',
                                'One-way or return', 'Waiting time', 'Special requirements',
                            ].map(factor => (
                                <div key={factor} style={{ background: '#f9f9f9', borderRadius: '8px', padding: '0.75rem 1rem', fontSize: '0.8rem', fontWeight: '600', color: '#333' }}>
                                    {factor}
                                </div>
                            ))}
                        </div>
                        <p style={{ marginTop: '1rem', marginBottom: 0, fontSize: '0.85rem', color: '#555' }}>
                            The table above shows starting fares; these factors decide your final price. Tell us your details on WhatsApp and we'll reply with a single fixed price, all-inclusive.
                        </p>
                    </div>

                    {/* What to include */}
                    <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '1.25rem' }}>What to Include in Your Quote Request</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                            {[
                                { num: '1', label: 'Pickup City', example: 'e.g. Al Khobar, Jubail, Riyadh' },
                                { num: '2', label: 'Vehicle Type', example: 'Sedan, SUV, or Van' },
                                { num: '3', label: 'Passengers', example: 'Number of travelers' },
                                { num: '4', label: 'Travel Date', example: 'Date & preferred time' },
                            ].map(item => (
                                <div key={item.num} style={{ background: '#f9f9f9', borderRadius: '12px', padding: '1.25rem' }}>
                                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#0b2545', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.8rem', marginBottom: '0.75rem' }}>{item.num}</div>
                                    <div style={{ fontWeight: '700', fontSize: '0.875rem', marginBottom: '0.25rem' }}>{item.label}</div>
                                    <div style={{ fontSize: '0.75rem', color: '#777' }}>{item.example}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Guarantees */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                        {[
                            { icon: '🔒', title: 'Fixed Price', desc: 'The quote you receive is the final price. No surprises.' },
                            { icon: '🛣️', title: 'Toll Included', desc: '25 SAR causeway toll is included in every quote.' },
                            { icon: '↩️', title: 'Round Trip', desc: 'Book both ways together and save on the total.' },
                            { icon: '🕐', title: 'Free Cancellation', desc: 'Cancel up to 24 hours before pickup, no charge.' },
                        ].map(c => (
                            <div key={c.title} style={{ background: 'white', border: '1px solid #eee', borderRadius: '12px', padding: '1.25rem' }}>
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{c.icon}</div>
                                <div style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.25rem' }}>{c.title}</div>
                                <div style={{ fontSize: '0.8rem', color: '#666' }}>{c.desc}</div>
                            </div>
                        ))}
                    </div>

                    {/* Route List */}
                    <div style={{ background: 'white', border: '1px solid #eee', borderRadius: '16px', padding: '2rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1.5rem', textTransform: 'uppercase' }}>Routes We Cover — Request a Quote for Any City</h2>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                                <thead>
                                    <tr style={{ borderBottom: '2px solid #0b2545' }}>
                                        <th style={{ textAlign: 'left', padding: '10px 12px', fontWeight: '800', fontSize: '0.7rem', textTransform: 'uppercase' }}>From → Bahrain</th>
                                        <th style={{ textAlign: 'center', padding: '10px 12px', fontWeight: '800', fontSize: '0.7rem', textTransform: 'uppercase' }}>Est. Duration</th>
                                        <th style={{ textAlign: 'center', padding: '10px 12px', fontWeight: '800', fontSize: '0.7rem', textTransform: 'uppercase' }}>Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {routes.map((r, i) => (
                                        <tr key={r.from} style={{ borderBottom: '1px solid #f0f0f0', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                            <td style={{ padding: '10px 12px', fontWeight: '600' }}>{r.from}</td>
                                            <td style={{ padding: '10px 12px', textAlign: 'center', color: '#555' }}>{r.time}</td>
                                            <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                                                <Link
                                                    href={`${WHATSAPP_URL}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20taxi%20from%20${encodeURIComponent(r.from)}%20to%20Bahrain.`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{ display: 'inline-block', background: '#25D366', color: 'white', padding: '5px 14px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: '700', textDecoration: 'none' }}
                                                >
                                                    Get Quote
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div style={{ background: '#0b2545', color: 'white', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
                        <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Don't See Your City?</h3>
                        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem', fontSize: '0.875rem' }}>We cover 47+ locations. Send us a message for a custom quote on any route.</p>
                        <Link href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', background: '#25D366', color: 'white', padding: '12px 28px', borderRadius: '8px', fontWeight: '800', textDecoration: 'none' }}>
                            GET CUSTOM QUOTE
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
