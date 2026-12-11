import Link from 'next/link';
import serviceData from '@/data/serviceData';
import PageFAQ from '@/components/sections/PageFAQ';
import ComparisonTable from '@/components/sections/ComparisonTable';
import ExpertInsight from '@/components/sections/ExpertInsight';
import TrustBar from '@/components/sections/TrustBar';
import UrgencyBanner from '@/components/sections/UrgencyBanner';
import LastUpdated from '@/components/sections/LastUpdated';
import LocalMarketData from '@/components/sections/LocalMarketData';
import SchemaMarkup from '@/components/sections/SchemaMarkup';
import RelatedGuide from '@/components/sections/RelatedGuide';
import LeadForm from '@/components/LeadForm';
import { WHATSAPP_URL } from '@/config/contact';

export const metadata = {
    title: serviceData['khobar-to-bahrain'].metaTitle,
    description: serviceData['khobar-to-bahrain'].metaDescription,
};

export default function KhobarToBahrainPage() {
    const data = serviceData['khobar-to-bahrain'];

    return (
        <div className="section">
            <div className="container">
                <h1 className="section-title">SERVICE: {data.title}</h1>

                <div className="content-grid-responsive">

                    <div className="content-main-col">
                        <p className="lead-text">
                            {data.description}
                        </p>

                        <div style={{ margin: '2rem 0' }}>
                            <LeadForm defaultPickup="Al Khobar, Saudi Arabia" defaultDestination="Bahrain" title="Get Your Khobar to Bahrain Quote" />
                        </div>

                        <hr className="divider" />

                        <div
                            className="long-text-content"
                            dangerouslySetInnerHTML={{ __html: data.longText }}
                        />

                        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                            <Link href={WHATSAPP_URL} className="btn btn-primary btn-large">
                                BOOK ON WHATSAPP
                            </Link>
                        </div>
                    </div>

                    <div className="content-sidebar-col">
                        <div className="sticky-sidebar">
                            <h3 className="sidebar-title">SERVICE HIGHLIGHTS</h3>
                            <ul className="sidebar-list">
                                {data.features.map((feature, i) => (
                                    <li key={i}><strong>&#10003;</strong> {feature}</li>
                                ))}
                            </ul>
                            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                                <Link href={WHATSAPP_URL} className="btn btn-primary btn-full-width">
                                    BOOK ON WHATSAPP
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>

                {/* SEO Authority Sections */}
                <LocalMarketData data={data.marketData} cityName="Al Khobar" />

                <ComparisonTable
                    title="Vehicle Options"
                    headers={data.comparison.headers}
                    rows={data.comparison.rows}
                    highlightRow={data.comparison.highlightRow}
                />

                <ExpertInsight text={data.expertOpinion} cityName="Al Khobar" />

                <PageFAQ faqs={data.faqs} />

                <div style={{ maxWidth: '640px', margin: '3rem auto' }}>
                    <LeadForm defaultPickup="Al Khobar, Saudi Arabia" defaultDestination="Bahrain" title="Ready to Book? Get Your Quote" />
                </div>

                <RelatedGuide />

                <UrgencyBanner message={data.urgency.message} slots={data.urgency.slots} />

                <TrustBar clientsServed={data.socialProof.clientsServed} />

                <LastUpdated date={data.lastUpdated} />

                <SchemaMarkup
                    type="service"
                    data={{
                        serviceName: data.title,
                        serviceDescription: data.metaDescription,
                        faqs: data.faqs,
                        breadcrumbs: [
                            { name: 'Home', href: '/' },
                            { name: 'Services', href: '/services/' },
                            { name: 'Khobar to Bahrain', href: '/services/khobar-to-bahrain/' },
                        ],
                    }}
                />
            </div>
        </div>
    );
}
