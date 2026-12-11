"use client";

import { Shield, MapPin, Clock, CheckCircle } from 'lucide-react';

// Factual service points only: no client counts or ratings we cannot verify.
export default function TrustBar() {
    return (
        <section className="trust-bar">
            <div className="container">
                <div className="trust-bar-inner">
                    <div className="trust-item">
                        <CheckCircle size={18} />
                        <span><strong>Door-to-door</strong> pickup &amp; drop-off</span>
                    </div>
                    <div className="trust-item">
                        <MapPin size={18} />
                        <span><strong>Causeway toll</strong> included</span>
                    </div>
                    <div className="trust-item">
                        <Shield size={18} />
                        <span>Committed to reliable service</span>
                    </div>
                    <div className="trust-item">
                        <Clock size={18} />
                        <span><strong>24/7</strong> availability</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
