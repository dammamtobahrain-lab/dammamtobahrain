import { VEHICLES, FARES, FARE_ORDER, FARE_NOTE, toBHD } from '@/config/fares';
import { WHATSAPP_URL } from '@/config/contact';

// Starting-fare table plus matching Offer schema.
// - slugs: which routes to list (defaults to all published routes)
// - reverse: list routes as "Bahrain → City" instead of "City → Bahrain"
// - title: heading text (h2)
// - routes: optional custom rows [{ key, label, text, sedan, suv, van }] instead of city slugs
// - bhd: also show the approximate Bahraini dinar amount under each SAR price
export default function FareTable({ slugs = FARE_ORDER, routes, reverse = false, bhd = false, title = 'Taxi Fares', schema = true }) {
    const rows = routes || slugs.filter((s) => FARES[s]).map((s) => {
        const f = FARES[s];
        return {
            ...f,
            key: s,
            label: reverse ? `Bahrain → ${f.city}` : `${f.city} → Bahrain`,
            text: reverse ? `Bahrain to ${f.city}` : `${f.city} to Bahrain`,
        };
    });
    if (!rows.length) return null;

    const offers = rows.flatMap((f) => {
        return VEHICLES.filter((v) => typeof f[v.key] === 'number').map((v) => ({
            '@type': 'Offer',
            name: `${f.text} taxi, ${v.label} (${v.model})`,
            price: f[v.key],
            priceCurrency: 'SAR',
            priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: f[v.key],
                priceCurrency: 'SAR',
            },
            availability: 'https://schema.org/InStock',
        }));
    });

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Private cross-border taxi',
        name: rows.length === 1 ? `${rows[0].text} private taxi` : 'Saudi Arabia to Bahrain private taxi',
        provider: { '@id': 'https://dammamtobahrain.com/#business' },
        areaServed: ['Saudi Arabia', 'Bahrain'],
        offers,
    };

    return (
        <div className="fare-block">
            <h2 className="fare-title">{title}</h2>
            <div className="fare-scroll">
                <table className="fare-table">
                    <thead>
                        <tr>
                            <th scope="col">Route</th>
                            {VEHICLES.map((v) => (
                                <th scope="col" key={v.key}>
                                    {v.label}
                                    <small>{v.model} · {v.pax} pax</small>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((f) => {
                            return (
                                <tr key={f.key}>
                                    <th scope="row">{f.label}</th>
                                    {VEHICLES.map((v) => (
                                        <td key={v.key}>
                                            {typeof f[v.key] === 'number' ? (
                                                <>
                                                    <span className="fare-from">from</span> <strong>{f[v.key].toLocaleString('en-US')} SAR</strong>
                                                    {bhd && <small className="fare-bhd">≈ {toBHD(f[v.key])} BHD</small>}
                                                </>
                                            ) : (
                                                <a
                                                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, what is the ${v.label.toLowerCase()} price from ${f.text}?`)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="fare-ask"
                                                >
                                                    Ask
                                                </a>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            <p className="fare-note">{FARE_NOTE}{bhd && ' BHD amounts are approximate; pay in SAR or BHD.'}</p>
            {schema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            )}
        </div>
    );
}
