import Link from 'next/link';
import { notFound } from 'next/navigation';
import locationData from '@/data/locationData';
import PageHero from '@/components/ui/PageHero';
import LocalMarketData from '@/components/sections/LocalMarketData';
import LocalGuide from '@/components/sections/LocalGuide';
import PageFAQ from '@/components/sections/PageFAQ';
import ComparisonTable from '@/components/sections/ComparisonTable';
import RelatedGuide from '@/components/sections/RelatedGuide';
import ExpertInsight from '@/components/sections/ExpertInsight';
import TrustBar from '@/components/sections/TrustBar';
import UrgencyBanner from '@/components/sections/UrgencyBanner';
import LastUpdated from '@/components/sections/LastUpdated';
import NearbyAreas from '@/components/sections/NearbyAreas';
import SchemaMarkup from '@/components/sections/SchemaMarkup';
import { WHATSAPP_URL } from '@/config/contact';
import { OG_IMAGE } from '@/config/site';
import FareTable from '@/components/sections/FareTable';
import { FARES, fromFare, fareSentence } from '@/config/fares';

export function generateStaticParams() {
    return Object.keys(locationData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const location = locationData[slug];
    if (!location) return { title: 'Location Not Found' };

    const cityName = location.title.split(' TO ')[0] || location.title;

    return {
        title: location.metaTitle || `${location.title} | Premium Transport Service`,
        description: location.metaDescription || location.description,
        keywords: [
            `taxi ${cityName.toLowerCase()} to bahrain`,
            `${cityName.toLowerCase()} bahrain transfer`,
            `${cityName.toLowerCase()} causeway taxi`,
            'saudi bahrain taxi',
            'king fahd causeway taxi',
            'private car bahrain',
        ],
        alternates: {
            canonical: `/locations/${slug}/`,
        },
        openGraph: {
            title: location.metaTitle || location.title,
            description: location.metaDescription || location.description,
            url: `https://dammamtobahrain.com/locations/${slug}/`,
            type: 'article',
            images: [OG_IMAGE],
        },
    };
}

export default async function LocationPage({ params }) {
    const { slug } = await params;
    const location = locationData[slug];

    if (!location) {
        notFound();
    }

    const cityName = location.title.replace(/ TO BAHRAIN.*| TO SAUDI.*| SERVICE AREA.*/, '').replace('GUIDE: ', '').replace('DESTINATION: ', '');
    const displayCity = cityName.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    const hasFare = Boolean(FARES[slug]);
    const startFare = fromFare(slug);
    // Price FAQ answers were made generic when prices were hidden; restore a real answer where a fare is published.
    const priceAnswer = hasFare ? `${fareSentence(slug)} Message us on WhatsApp to confirm the final price for your pickup address and travel time.` : null;
    const faqs = (location.faqs || []).map((q) => (
        hasFare && /customized, all-inclusive rates|Contact via WhatsApp for a quote|fare available on request|rates start\./.test(q.answer)
            ? { ...q, answer: priceAnswer }
            : q
    ));
    // Make sure every priced route answers the price question first.
    if (hasFare && !faqs.some((q) => /\bSAR\b/.test(q.answer) && /price|fare|cost|much/i.test(q.question))) {
        faqs.unshift({ question: `How much is a taxi from ${displayCity} to Bahrain?`, answer: priceAnswer });
    }

    return (
        <>
            {/* Schema Markup */}
            <SchemaMarkup
                type="location"
                data={{
                    coordinates: location.coordinates,
                    faqs,
                    breadcrumbs: [
                        { name: 'Home', href: '/' },
                        { name: 'Locations', href: '/locations/' },
                        { name: displayCity, href: `/locations/${slug}/` },
                    ],
                    areaServed: [
                        { '@type': 'City', name: displayCity },
                        { '@type': 'City', name: 'Bahrain' },
                    ],
                }}
            />

            {/* Hero Section */}
            <PageHero
                title={location.title}
                subtitle={location.description}
                label="SERVICE AREA"
                ctaText="Get a Quote on WhatsApp"
                ctaLink={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, I'd like a quote for a taxi from ${location.sidebarStats?.origin || displayCity} to Bahrain.`)}`}
                facts={{ ...location.sidebarStats, fare: startFare ? `From ${startFare} SAR` : undefined }}
            />

            {/* Trust Bar */}
            <TrustBar />

            {/* Main Content Section */}
            <div className="section">
                <div className="container">
                    <div className="content-layout">

                        {/* Main Content */}
                        <div>
                            <div className="content-main">
                                <p style={{ fontSize: '0.95rem', marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', color: 'var(--color-primary)', lineHeight: '1.6' }}>
                                    {location.description}
                                </p>

                                {hasFare && (
                                    <FareTable slugs={[slug]} title={`${displayCity} to Bahrain Taxi Fares`} />
                                )}

                                {/* Long Form Content */}
                                <div
                                    style={{ fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '2rem' }}
                                    dangerouslySetInnerHTML={{ __html: location.longText }}
                                />

                                {/* Service Highlights */}
                                <h3 style={{ borderBottom: '2px solid var(--color-primary)', paddingBottom: '10px', display: 'inline-block', marginBottom: '1.5rem', textTransform: 'uppercase', fontSize: '1.1rem' }}>
                                    Service Highlights
                                </h3>
                                <ul className="feature-list">
                                    {location.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>

                                {/* Expert Insight */}
                                <ExpertInsight
                                    text={location.expertOpinion}
                                    cityName={displayCity}
                                />

                                {/* Urgency Banner */}
                                <UrgencyBanner
                                    cityName={displayCity}
                                    message={location.urgency?.message}
                                />

                                {/* CTA */}
                                <div style={{ textAlign: 'center', borderTop: '1px solid var(--color-primary)', paddingTop: '2rem', marginTop: '2rem' }}>
                                    <p style={{ marginBottom: '1rem', fontStyle: 'italic' }}>Ready to travel? Secure your booking today.</p>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
                                        Private door-to-door service · No hidden fees · Free cancellation up to 24hrs
                                    </p>
                                    <Link href={WHATSAPP_URL} className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                                        BOOK ON WHATSAPP
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="content-sidebar">
                            <div>
                                <h3 style={{ borderBottom: '1px solid var(--color-primary)', paddingBottom: '10px', marginBottom: '1rem', fontSize: '1rem', textTransform: 'uppercase' }}>
                                    ROUTE STATS
                                </h3>
                                <ul style={{ listStyle: 'none', lineHeight: '2.2' }}>
                                    <li><strong>Origin:</strong> {location.sidebarStats?.origin || displayCity}</li>
                                    <li><strong>Dest:</strong> {location.sidebarStats?.destination || 'Bahrain'}</li>
                                    <li><strong>Distance:</strong> {location.sidebarStats?.distance}</li>
                                    <li><strong>Time:</strong> {location.sidebarStats?.time}</li>
                                    {startFare && <li><strong>Price:</strong> from {startFare} SAR</li>}
                                    <li>
                                        <Link
                                            href={`${WHATSAPP_URL}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20taxi%20from%20${encodeURIComponent(location.sidebarStats?.origin || displayCity)}%20to%20Bahrain.`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ display: 'inline-block', background: '#25D366', color: 'white', padding: '6px 16px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', textDecoration: 'none' }}
                                        >
                                            Get Quote
                                        </Link>
                                    </li>
                                </ul>
                                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                                    <Link href={WHATSAPP_URL} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem', width: '100%', display: 'block' }}>
                                        BOOK ON WHATSAPP
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Market Data Stats */}
            <div className="section" style={{ background: '#fafafa', padding: '4rem 0' }}>
                <div className="container">
                    <LocalMarketData data={location.marketData} cityName={displayCity} />
                </div>
            </div>

            {/* Nearby Areas */}
            {location.nearbyAreas && location.nearbyAreas.length > 0 && (
                <div className="section" style={{ padding: '3.5rem 0' }}>
                    <div className="container">
                        <NearbyAreas areas={location.nearbyAreas} cityName={displayCity} />
                    </div>
                </div>
            )}

            {/* Local Guide */}
            <div className="section" style={{ padding: '0 0 3.5rem' }}>
                <div className="container">
                    <LocalGuide
                        landmarks={location.landmarks}
                        neighborhoods={location.neighborhoods}
                        highways={location.highways}
                        cityName={displayCity}
                        seasonalDemand={location.seasonalDemand}
                        regulations={location.regulations}
                    />
                </div>
            </div>

            {/* Comparison Table */}
            {location.comparison && (
                <div className="section" style={{ background: '#fafafa', padding: '4rem 0' }}>
                    <div className="container">
                        <ComparisonTable
                            cityName={displayCity}
                            title={`How ${displayCity} Compares to Nearby Routes`}
                            headers={location.comparison.headers}
                            rows={location.comparison.rows}
                            highlightRow={location.comparison.highlightRow}
                        />
                    </div>
                </div>
            )}

            {/* FAQ Section */}
            {faqs.length > 0 && (
                <div className="section" style={{ background: '#fafafa', padding: '4rem 0' }}>
                    <div className="container" style={{ maxWidth: '800px' }}>
                        <PageFAQ faqs={faqs} cityName={displayCity} />
                    </div>
                </div>
            )}

            <RelatedGuide />

            {/* Last Updated */}
            <div className="container">
                <LastUpdated date={location.lastUpdated} />
            </div>
        </>
    );
}
