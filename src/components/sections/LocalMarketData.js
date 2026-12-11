import { TrendingUp, Clock, DollarSign, Users, MapPin } from 'lucide-react';
import { CURRENT_YEAR } from '@/config/site';

const iconMap = {
    monthlyTrips: Users,
    peakHours: Clock,
    demandTrend: TrendingUp,
    avgDuration: MapPin,
};

export default function LocalMarketData({ data, cityName }) {
    if (!data) return null;

    const stats = [
        // monthlyTrips is intentionally not shown: we do not publish trip counts we cannot verify.
        { key: 'peakHours', label: 'Peak Hours', value: data.peakHours },
        { key: 'demandTrend', label: 'Demand Level', value: data.demandTrend },
        { key: 'avgDuration', label: 'Avg Duration', value: data.avgDuration || data.time },
    ].filter(s => s.value);

    return (
        <section style={{ margin: '3rem 0' }}>
            <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ display: 'block', color: 'var(--color-accent)', fontWeight: 'bold', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Route Planning
                </span>
                <h2 style={{ marginBottom: '0.5rem' }}>
                    {cityName} Route Guide — {CURRENT_YEAR}
                </h2>
                <p style={{ fontSize: '0.95rem' }}>
                    Typical timings for {cityName} trips over the King Fahd Causeway.
                </p>
            </div>

            <div className="market-data-grid">
                {stats.map(({ key, label, value }) => {
                    const Icon = iconMap[key] || TrendingUp;
                    return (
                        <div key={key} className="market-stat-card">
                            <Icon size={24} color="var(--color-accent)" style={{ marginBottom: '0.5rem' }} />
                            <div className="stat-value">{value}</div>
                            <div className="stat-label">{label}</div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
