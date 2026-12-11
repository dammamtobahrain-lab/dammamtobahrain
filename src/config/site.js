// Year used in page titles and descriptions so they never go stale.
// Pages are generated at build time: redeploy once in January to roll it over.
export const CURRENT_YEAR = new Date().getFullYear();

// Default link-preview image (served from app/opengraph-image.jpg). Pages that
// define their own `openGraph` must include it, or they lose the image.
export const OG_IMAGE = {
    url: '/opengraph-image.jpg',
    width: 1200,
    height: 630,
    alt: 'Private taxi on the King Fahd Causeway from Saudi Arabia to Bahrain',
};
