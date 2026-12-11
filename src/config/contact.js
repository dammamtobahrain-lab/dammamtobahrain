// Single source of truth for the site's contact number.
// Rank & rent: to hand the site to a new client, change only these values.

// International format, digits only (no +, spaces or leading zero).
export const WHATSAPP_NUMBER = '966575806733';

// How the number is shown to visitors.
export const WHATSAPP_DISPLAY = '+966 57 580 6733';

// Base WhatsApp chat link. Append `?text=...` for a prefilled message.
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
