import { VEHICLES, FARES, FARE_ORDER, FARE_NOTE } from '@/config/fares';
import { WHATSAPP_URL } from '@/config/contact';

// Starting-fare table plus matching Offer schema.
// - slugs: which routes to list (defaults to all published routes)
// - reverse: list routes as "Bahrain → City" instead of "City → Bahrain"
// - title: heading text (h2)
export default function FareTable({ slugs = FARE_ORDER, reverse = false, title = 'Taxi Fares', schema = true }) {
    const rows = slugs.filter((s) => FARES[s]);
    if (!rows.length) return null;
    const routeName = (f) => (reverse ? `Bahrain → ${f.city}` : `${f.city} → Bahrain`);
    const routeText = (f) => (reverse ? `Bahrain to ${f.city}` : `${f.city} to Bahrain`);

    const offers = rows.flatMap((s) => {
        const f = FARES[s];
        return VEHICLES.filter((v) => typeof f[v.key] === 'number').map((v) => ({
            '@type': 'Offer',
            name: `${routeText(f)} taxi, ${v.label} (${v.model})`,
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
        name: rows.length === 1 ? `${routeText(FARES[rows[0]])} private taxi` : 'Saudi Arabia to Bahrain private taxi',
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
                        {rows.map((s) => {
                            const f = FARES[s];
                            return (
                                <tr key={s}>
                                    <th scope="row">{routeName(f)}</th>
                                    {VEHICLES.map((v) => (
                                        <td key={v.key}>
                                            {typeof f[v.key] === 'number' ? (
                                                <><span className="fare-from">from</span> <strong>{f[v.key].toLocaleString('en-US')} SAR</strong></>
                                            ) : (
                                                <a
                                                    href={`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi, what is the ${v.label.toLowerCase()} price from ${routeText(f)}?`)}`}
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
            <p className="fare-note">{FARE_NOTE}</p>
            {schema && (
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            )}
        </div>
    );
}
