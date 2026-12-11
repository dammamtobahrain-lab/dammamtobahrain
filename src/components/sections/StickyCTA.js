"use client";

import { MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { WHATSAPP_URL } from '@/config/contact';

const WHATSAPP_PREFILL = `${WHATSAPP_URL}?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20taxi.%20Pickup%3A%20%5B%5D%2C%20Destination%3A%20%5B%5D%2C%20Date%3A%20%5B%5D%2C%20Time%3A%20%5B%5D%2C%20Passengers%3A%20%5B%5D`;

export default function StickyCTA() {
    return (
        <div className="sticky-cta">
            <Link
                href={WHATSAPP_PREFILL}
                className="sticky-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                data-track="quote_start"
                data-track-label="Sticky WhatsApp Quote"
                style={{ background: '#25D366', color: 'white' }}
            >
                <MessageCircle size={16} /> <span className="desktop-only">WhatsApp Quote</span>
            </Link>
        </div>
    );
}
