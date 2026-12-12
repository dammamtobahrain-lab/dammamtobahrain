// Single source of truth for published starting fares (SAR, per vehicle, one way).
// Pricing is by route and vehicle, not direction: Bahrain -> city uses the same fare.
// Set a vehicle to null when there is no published price; the table then shows "Ask".

export const VEHICLES = [
    { key: 'sedan', label: 'Sedan', model: 'Toyota Camry', pax: '1-3' },
    { key: 'suv', label: 'SUV', model: 'GMC Yukon', pax: '1-6' },
    { key: 'van', label: 'Van', model: 'Hyundai Staria', pax: '1-7' },
];

export const FARES = {
    'al-khobar': { city: 'Al Khobar', sedan: 350, suv: 400, van: 400 },
    dhahran: { city: 'Dhahran', sedan: 350, suv: 400, van: 400 },
    dammam: { city: 'Dammam', sedan: 400, suv: 500, van: 500 },
    jubail: { city: 'Jubail', sedan: 500, suv: 700, van: null },
    riyadh: { city: 'Riyadh', sedan: 1250, suv: 1500, van: null },
};

export const FARE_ORDER = ['al-khobar', 'dhahran', 'dammam', 'jubail', 'riyadh'];

// Bahrain International Airport (BAH), same fare from Al Khobar, Dhahran or Dammam, both directions.
export const BAH_FARE = { sedan: 400, suv: 500, van: null };
export const AIRPORT_ROUTES = [
    { key: 'to-bah', label: 'Khobar / Dhahran / Dammam → Bahrain Airport (BAH)', text: 'Al Khobar, Dhahran or Dammam to Bahrain Airport', ...BAH_FARE },
];
export const AIRPORT_ROUTES_REVERSE = [
    { key: 'from-bah', label: 'Bahrain Airport (BAH) → Khobar / Dhahran / Dammam', text: 'Bahrain Airport to Al Khobar, Dhahran or Dammam', ...BAH_FARE },
];

export const FARE_NOTE = 'Starting cash prices in SAR, per vehicle (not per person), one way, causeway toll included. Card payments add 15% VAT. Quotation, invoice and receipt available; your final price is confirmed on WhatsApp before you book.';
// SAR and BHD are both pegged to the US dollar (3.75 SAR, 0.376 BHD), so 1 BHD ≈ 9.97 SAR.
export const SAR_PER_BHD = 3.75 / 0.376;
export const toBHD = (sar) => Math.round(sar / SAR_PER_BHD);

// Lowest published fare for a city, or null.
export function fromFare(slug) {
    const f = FARES[slug];
    if (!f) return null;
    const prices = VEHICLES.map((v) => f[v.key]).filter((p) => typeof p === 'number');
    return prices.length ? Math.min(...prices) : null;
}

export const LOWEST_FARE = Math.min(...FARE_ORDER.map(fromFare));
export const HIGHEST_FARE = Math.max(...FARE_ORDER.flatMap((s) => VEHICLES.map((v) => FARES[s][v.key]).filter(Boolean)));

// One-sentence price answer for FAQs, e.g. "A private taxi from Dammam to Bahrain starts from 400 SAR (sedan), 500 SAR (SUV) and 500 SAR (van)..."
export function fareSentence(slug, reverse = false) {
    const f = FARES[slug];
    if (!f) return null;
    const parts = VEHICLES.filter((v) => typeof f[v.key] === 'number').map((v) => `${f[v.key].toLocaleString('en-US')} SAR (${v.key === 'suv' ? 'SUV' : v.label.toLowerCase()})`);
    const list = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
    const route = reverse ? `Bahrain to ${f.city}` : `${f.city} to Bahrain`;
    return `A private taxi from ${route} starts from ${list}, per vehicle, one way, with the causeway toll included.`;
}
