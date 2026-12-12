import Link from 'next/link';
import TrustBar from '@/components/sections/TrustBar';
import ExpertInsight from '@/components/sections/ExpertInsight';
import LastUpdated from '@/components/sections/LastUpdated';
import SchemaMarkup from '@/components/sections/SchemaMarkup';
import PageFAQ from '@/components/sections/PageFAQ';
import { WHATSAPP_URL } from '@/config/contact';
import { CURRENT_YEAR } from '@/config/site';
import PageHero from '@/components/ui/PageHero';

export const metadata = {
    title: `Bahrain Visa for Saudi Iqama Holders ${CURRENT_YEAR} | Causeway Entry Rules`,
    description: "Bahrain visa rules for Saudi Iqama holders, GCC nationals and visitors crossing the King Fahd Causeway: visa on arrival, e-visa, fees and documents.",
    alternates: { canonical: '/blog/visa-requirements/' },
};

const faqs = [
    {
        question: "Can I enter Bahrain with a Saudi Iqama?",
        answer: "It depends on your profession code. 'High-level' professions (Manager, Engineer, Doctor, etc.) are eligible for visa on arrival. 'Labor' professions must apply for a Bahrain e-visa in advance through the official portal."
    },
    {
        question: "How much is the Bahrain visa on arrival?",
        answer: "The visa on arrival fee ranges from 5 to 15 BHD depending on your nationality and the duration requested. Single-entry visas (2 weeks) are cheapest. Our drivers can guide you through the payment process at the border."
    },
    {
        question: "Do I need an exit/re-entry visa to cross the causeway?",
        answer: "Yes, if you are a Saudi resident (Iqama holder). You must have a valid exit/re-entry visa before departing Saudi Arabia. Without it, Saudi immigration will not allow you to leave. This can be obtained through Absher or your sponsor."
    },
    {
        question: "Can Western passport holders get a Bahrain visa on arrival?",
        answer: "Yes. Citizens of the US, UK, EU, Canada, Australia, and most Western countries can obtain a free visa on arrival valid for 14 days, extendable to 28 days. Simply present your passport at Bahrain immigration."
    },
    {
        question: "What documents do I need for the causeway crossing?",
        answer: "Saudi citizens: national ID card. Saudi residents (Iqama holders): passport + valid Iqama + valid exit/re-entry visa. Western passport holders: passport only (visa issued on arrival). All must have a passport valid for at least 6 months."
    },
    {
        question: "Can I take a taxi across the causeway without owning a car?",
        answer: "Absolutely — this is the most convenient option. Our taxi handles all vehicle documentation. You simply need your personal travel documents. No car insurance, no bank letter, no vehicle permit needed on your end."
    },
    {
        question: "Can I get a Bahrain visa at the causeway border by road?",
        answer: "Yes, if you are eligible for visa on arrival (for example many Western passports and Iqama holders with qualifying profession codes), it is issued at Bahrain immigration on the causeway. If you are not eligible, apply for a Bahrain e-visa online before you travel."
    },
    {
        question: "How do I apply for a Bahrain e-visa?",
        answer: "Apply on the official Bahrain e-visa portal (evisa.gov.bh) before you travel, upload your passport and Iqama copies, and carry the approval with you. Processing times vary, so apply a few days ahead."
    },
    {
        question: "Can Pakistani, Indian or Bangladeshi Iqama holders enter Bahrain by causeway?",
        answer: "Yes, but the rule depends on the profession written on your Iqama, not only your nationality. Qualifying professional codes can usually get a visa on arrival; other professions need an e-visa approved in advance. Check your eligibility on the official e-visa portal before booking."
    },
    {
        question: "How long is a Bahrain visa valid for Saudi Iqama holders?",
        answer: "It depends on the visa type you are issued. Visas on arrival are typically valid for about 2 to 4 weeks, while e-visa validity is shown on your approval. Your Saudi Iqama and exit/re-entry visa must also stay valid for your return."
    },
    {
        question: "Can I apply for a Bahrain e-visa on a Friday?",
        answer: "Yes. The e-visa portal is online every day, so you can submit your application on a Friday or weekend. Processing may take longer over the weekend, so apply a few days before your trip."
    },
    {
        question: "Can I travel from Dammam to Bahrain by road with a Bahrain e-visa?",
        answer: "Yes. A Bahrain e-visa can be used at the King Fahd Causeway. Keep a printed or digital copy of the approval and show it with your passport and Iqama at Bahrain immigration."
    },
    {
        question: "Can I leave Saudi Arabia for Bahrain on a single-entry visit visa?",
        answer: "You can exit through the causeway, but a single-entry Saudi visa ends when you leave, so you will need a new Saudi visa to come back. Multiple-entry visa holders can return on the same visa while it is valid."
    },
    {
        question: "Do GCC nationals need a visa for Bahrain?",
        answer: "No. Citizens of GCC countries (Saudi Arabia, Kuwait, UAE, Qatar and Oman) can enter Bahrain with their national ID card or passport without a visa."
    }
];

const visaTable = [
    { nationality: 'Saudi Citizens (National ID)', requirement: 'National ID Card', cost: 'Free', validity: 'Unlimited', note: 'No passport needed' },
    { nationality: 'GCC Citizens (Kuwait, UAE, Qatar, Oman)', requirement: 'National ID or Passport', cost: 'Free', validity: 'Unlimited', note: 'Visa-free access' },
    { nationality: 'US, UK, EU, Canada, Australia', requirement: 'Passport Only', cost: 'Free', validity: '14 days (extendable)', note: 'Visa on arrival at border' },
    { nationality: 'Saudi Iqama — High Profession', requirement: 'Passport + Iqama + Exit Visa', cost: '5–15 BHD', validity: '2–4 weeks', note: 'Visa on arrival eligible' },
    { nationality: 'Saudi Iqama — Labor Profession', requirement: 'Passport + E-Visa (pre-applied)', cost: 'Varies', validity: 'Per approval', note: 'Must apply before travel' },
    { nationality: 'Indian, Pakistani, Filipino (Professional)', requirement: 'Passport + Iqama + Exit Visa', cost: '5–15 BHD', validity: '2–4 weeks', note: 'Profession code must qualify' },
];

export default function VisaGuidePage() {
    return (
        <>
            <SchemaMarkup type="home" data={{
                breadcrumbs: [
                    { name: 'Home', url: '/' },
                    { name: 'Blog', url: '/blog' },
                    { name: 'Visa Requirements', url: '/blog/visa-requirements' }
                ],
                faqs: faqs
            }} />
            <PageHero
                label="Travel Guide 2026"
                title="Bahrain Visa Requirements for Saudi Iqama Holders"
                subtitle="What Saudi nationals, Iqama holders and visitors need at the King Fahd Causeway border."
            />

            <div className="section">
                <div className="container" style={{ maxWidth: '800px' }}>

                    {/* Quick Summary Box */}
                    <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: '800', margin: '0 0 0.75rem', textTransform: 'uppercase' }}>Quick Summary</h2>
                        <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.9rem', lineHeight: 2 }}>
                            <li><strong>Saudi citizens:</strong> National ID only. No visa needed.</li>
                            <li><strong>GCC nationals:</strong> Passport or national ID. No visa needed.</li>
                            <li><strong>Western passports (US/UK/EU):</strong> Free visa on arrival — no advance application.</li>
                            <li><strong>Iqama holders (professional professions):</strong> Visa on arrival — bring passport + Iqama + exit/re-entry visa.</li>
                            <li><strong>Iqama holders (labor professions):</strong> Must apply for e-visa before travel.</li>
                        </ul>
                    </div>

                    {/* Early booking prompt for visa readers */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', background: '#0b2545', color: '#fff', borderRadius: '12px', padding: '1.25rem 1.5rem', marginBottom: '2.5rem' }}>
                        <div style={{ flex: '1 1 320px' }}>
                            <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '0.25rem' }}>Visa sorted? Let us handle the drive.</strong>
                            <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.8)' }}>Door-to-door taxi from Dammam, Khobar or Dhahran to Bahrain. Toll included, no car insurance or vehicle papers needed.</span>
                        </div>
                        <a
                            href={`${WHATSAPP_URL}?text=${encodeURIComponent('Hi, I am reading your Bahrain visa guide and need a taxi from Saudi Arabia to Bahrain.')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp"
                            data-track="quote_start"
                            data-track-label="Visa guide top CTA"
                        >
                            Get a Taxi Quote on WhatsApp
                        </a>
                    </div>

                    {/* Visa Table */}
                    <div style={{ marginBottom: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1rem', textTransform: 'uppercase' }}>Full Visa Requirements Table</h2>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                <thead>
                                    <tr style={{ background: '#0b2545', color: 'white' }}>
                                        <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: '700', fontSize: '0.7rem', textTransform: 'uppercase' }}>Traveler Type</th>
                                        <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: '700', fontSize: '0.7rem', textTransform: 'uppercase' }}>Required Documents</th>
                                        <th style={{ padding: '10px 12px', textAlign: 'center', fontWeight: '700', fontSize: '0.7rem', textTransform: 'uppercase' }}>Cost</th>
                                        <th style={{ padding: '10px 12px', textAlign: 'left', fontWeight: '700', fontSize: '0.7rem', textTransform: 'uppercase' }}>Note</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visaTable.map((row, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid #e5e7eb', background: i % 2 === 0 ? 'white' : '#fafafa' }}>
                                            <td style={{ padding: '10px 12px', fontWeight: '600', fontSize: '0.82rem' }}>{row.nationality}</td>
                                            <td style={{ padding: '10px 12px', color: '#444', fontSize: '0.82rem' }}>{row.requirement}</td>
                                            <td style={{ padding: '10px 12px', textAlign: 'center', color: '#444', fontSize: '0.82rem' }}>{row.cost}</td>
                                            <td style={{ padding: '10px 12px', color: '#666', fontSize: '0.82rem' }}>{row.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Section 1: Saudi Iqama Holders */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.75rem' }}>1. Saudi Iqama Holders — The Detailed Rules</h2>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            This is the category with the most confusion and most border rejections. Your eligibility for a Bahrain visa on arrival depends on the <strong>profession code printed on your Iqama</strong>, not just your actual job title.
                        </p>
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem', marginTop: '1.25rem' }}>Professions Eligible for Visa on Arrival</h3>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            Bahrain immigration generally grants visa on arrival to Iqama holders with "professional" or "high-level" profession codes, including:
                        </p>
                        <ul style={{ color: '#444', lineHeight: 2, paddingLeft: '1.25rem', marginBottom: '0.75rem' }}>
                            <li>Engineer, Senior Engineer, Project Manager</li>
                            <li>Doctor, Dentist, Nurse, Medical Technician</li>
                            <li>Teacher, Professor, Academic Researcher</li>
                            <li>Manager, Director, Executive, CEO</li>
                            <li>Accountant, Financial Analyst, Banker</li>
                            <li>IT Professional, Software Developer, System Administrator</li>
                            <li>Lawyer, Legal Advisor, Consultant</li>
                        </ul>
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem', marginTop: '1.25rem' }}>Labor / Manual Professions — E-Visa Required</h3>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            If your Iqama profession code falls under "labor" (worker, driver, guard, domestic, laborer, etc.), you <strong>cannot get a visa on arrival</strong>. You must apply for a Bahrain e-visa through the official Bahrain government portal at least 3–5 business days before travel. The fee and processing time vary. Do not attempt to show up at the border without this.
                        </p>
                    </div>

                    {/* Section 2: Exit/Re-Entry Visa */}
                    <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.75rem' }}>⚠️ Exit/Re-Entry Visa — Critical for Iqama Holders</h2>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            As a Saudi resident (Iqama holder), you must have a valid <strong>Exit/Re-Entry visa</strong> stamped in your passport before you can leave Saudi Arabia. Saudi immigration at the causeway will deny your exit without it, regardless of your Bahrain visa status.
                        </p>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            How to get it:
                        </p>
                        <ul style={{ color: '#444', lineHeight: 2, paddingLeft: '1.25rem', marginBottom: '0.75rem' }}>
                            <li><strong>Via Absher app</strong> (for self-sponsored or workers with employer approval): Apply online, usually approved within minutes.</li>
                            <li><strong>Via your employer/sponsor</strong>: Your sponsor applies through their Absher business account. Allow 1–2 days.</li>
                            <li><strong>At MOL offices</strong>: Physical application available if digital route fails.</li>
                        </ul>
                        <p style={{ color: '#444', lineHeight: 1.75 }}>
                            Check the validity dates carefully. If your exit/re-entry visa expires while you are in Bahrain, you will face fines and complications returning to Saudi Arabia.
                        </p>
                    </div>

                    {/* Section 3: Vehicle Documents */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.75rem' }}>2. Vehicle Documents for the Causeway</h2>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            If you are driving your own car across the causeway, you need additional documentation that most people overlook:
                        </p>
                        <ul style={{ color: '#444', lineHeight: 2, paddingLeft: '1.25rem', marginBottom: '0.75rem' }}>
                            <li><strong>Causeway Insurance:</strong> You must purchase special cross-border insurance at the Saudi causeway terminal. Available at the insurance booths on the Saudi side. Cost: approximately 50–80 SAR.</li>
                            <li><strong>Bank Letter (Tafweedi):</strong> If your car is under a bank loan or lease, you need a letter from the bank authorizing international travel. Getting this typically takes 2–5 business days.</li>
                            <li><strong>Vehicle Registration:</strong> Must be current. Expired registration will result in vehicle detention.</li>
                            <li><strong>Causeway Toll:</strong> 25 SAR per vehicle each way. Cash and card accepted.</li>
                        </ul>
                        <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '10px', padding: '1.25rem' }}>
                            <strong style={{ fontSize: '0.9rem' }}>The simplest solution:</strong>
                            <p style={{ color: '#444', fontSize: '0.875rem', lineHeight: 1.7, margin: '0.5rem 0 0' }}>
                                Book a taxi. We handle 100% of the vehicle paperwork. You only need your personal travel documents. No causeway insurance, no bank letter, no vehicle permit — just your passport and Iqama. <Link href={WHATSAPP_URL} style={{ color: 'var(--color-accent)', fontWeight: '700' }}>Book via WhatsApp →</Link>
                            </p>
                        </div>
                    </div>

                    {/* Section 4: What to Expect at the Border */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.75rem' }}>3. What Happens at the Causeway Border</h2>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            The crossing involves two separate immigration checkpoints — one on each side of the 25 km causeway:
                        </p>
                        <ol style={{ color: '#444', lineHeight: 2.2, paddingLeft: '1.25rem' }}>
                            <li><strong>Saudi Exit Immigration:</strong> Show your passport and Iqama (if applicable). Exit/re-entry visa is checked here. This is where most rejections happen.</li>
                            <li><strong>Drive across the causeway</strong> (approximately 20–25 minutes).</li>
                            <li><strong>Bahrain Entry Immigration:</strong> Present your passport. Visa on arrival is issued here if eligible. You pay any applicable visa fee. Most crossings take 5–15 minutes per person.</li>
                            <li><strong>Bahrain customs:</strong> Standard checks. Declare any restricted items. Alcohol, pork products, and certain medications are restricted.</li>
                        </ol>
                        <p style={{ color: '#444', lineHeight: 1.75, marginTop: '0.75rem' }}>
                            Peak crossing times (Thursday 4–9 PM, Saturday 2–6 PM) can turn this process into a 2–3 hour ordeal. Read our <Link href="/blog/causeway-traffic-guide/" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>causeway traffic guide</Link> for the best departure times.
                        </p>
                    </div>

                    {/* Section 5: Returning to Saudi Arabia */}
                    <div style={{ marginBottom: '2rem' }}>
                        <h2 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.75rem' }}>4. Returning to Saudi Arabia</h2>
                        <p style={{ color: '#444', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                            The return crossing follows the same procedure in reverse — Bahrain exit then Saudi entry. Key points for Iqama holders:
                        </p>
                        <ul style={{ color: '#444', lineHeight: 2, paddingLeft: '1.25rem' }}>
                            <li>Your re-entry visa must still be valid when you return. Check the dates before traveling.</li>
                            <li>If your Iqama expired while in Bahrain, you face fines at Saudi entry. Verify Iqama validity before crossing.</li>
                            <li>Saudi residents returning with duty-free goods above the allowance are subject to customs duties.</li>
                            <li>Returning on a Friday morning (6–10 AM from Bahrain) is consistently the quietest crossing time.</li>
                        </ul>
                    </div>

                    <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
                        <Link href={`${WHATSAPP_URL}?text=Hi%2C%20I%20need%20a%20taxi%20to%20Bahrain%20and%20have%20a%20visa%20question.`} className="btn btn-primary" style={{ padding: '15px 40px', display: 'inline-block', textDecoration: 'none' }}>
                            BOOK TAXI — SKIP THE PAPERWORK
                        </Link>
                    </div>

                    <div style={{ marginTop: '3rem', padding: '2rem', borderTop: '1px solid #ddd' }}>
                        <h3 style={{ fontWeight: '800', textTransform: 'uppercase', marginBottom: '1rem', fontSize: '0.9rem' }}>Related Guides</h3>
                        <ul style={{ listStyle: 'none', padding: 0, lineHeight: 2.5 }}>
                            <li><Link href="/blog/causeway-traffic-guide/" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Causeway Traffic Guide: Best Times to Cross →</Link></li>
                            <li><Link href="/services/visa-run/" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Visa Run Service — We Handle Everything →</Link></li>
                            <li><Link href="/travel-guide/" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Complete Saudi–Bahrain Travel Guide →</Link></li>
                            <li><Link href="/blog/expat-guide-bahrain/" style={{ color: 'var(--color-accent)', fontWeight: '600' }}>Expat's Guide to Weekend Trips in Bahrain →</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <ExpertInsight
                text="We see visa issues at the border every single day. The most common mistake is Iqama holders with 'labor' profession codes assuming they can get a visa on arrival — they cannot. The second most common issue is expired exit/re-entry visas. We always advise passengers to verify their documentation 24 hours before travel. One rejected passenger wastes a full round trip and causeway toll. Prevention is free."
                author="Border Liaison, Dammam to Bahrain Taxi"
                cityName="Saudi-Bahrain"
            />
            <PageFAQ faqs={faqs} cityName="Saudi-Bahrain" />
            <TrustBar />
            <LastUpdated date="February 19, 2026" />
        </>
    );
}
