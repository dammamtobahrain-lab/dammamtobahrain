'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/utils/supabase/client';

const STATUS_OPTIONS = ['new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled', 'lost'];

const CSV_COLUMNS = ['created_at', 'status', 'pickup', 'destination', 'travel_date', 'pickup_time', 'passengers', 'vehicle_type', 'whatsapp', 'source', 'landing_page', 'utm_source', 'utm_medium', 'utm_campaign', 'gclid'];

function monthKey(iso) {
    const d = new Date(iso);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(key) {
    const [y, m] = key.split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
}

function summarize(leads) {
    const byMonth = {};
    const byPage = {};
    const byStatus = {};
    for (const l of leads) {
        const k = monthKey(l.created_at);
        byMonth[k] = (byMonth[k] || 0) + 1;
        const p = l.landing_page || '(unknown)';
        byPage[p] = (byPage[p] || 0) + 1;
        byStatus[l.status] = (byStatus[l.status] || 0) + 1;
    }
    const months = Object.entries(byMonth).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 12);
    const pages = Object.entries(byPage).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const thisMonth = byMonth[monthKey(new Date().toISOString())] || 0;
    const won = (byStatus.confirmed || 0) + (byStatus.completed || 0);
    return { months, pages, byStatus, thisMonth, won };
}

function exportCsv(leads) {
    const esc = (v) => {
        const s = v == null ? '' : String(v);
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const rows = [CSV_COLUMNS.join(','), ...leads.map((l) => CSV_COLUMNS.map((c) => esc(l[c])).join(','))];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

const cardStyle = { background: '#fff', border: '1px solid #e3e8ef', borderRadius: '10px', padding: '1rem 1.25rem' };
const statNum = { fontSize: '1.6rem', fontWeight: 800, color: '#0b2545', lineHeight: 1.1 };
const statLbl = { fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' };

export default function AdminDashboard() {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState(null);
    const router = useRouter();

    useEffect(() => {
        if (!supabase) {
            setLoading(false);
            return;
        }
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/admin/login');
            } else {
                fetchLeads();
            }
        };
        checkUser();
    }, []);

    const fetchLeads = async () => {
        if (!supabase) return;
        setLoading(true);
        setErrorMsg(null);
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching leads:', error);
            setErrorMsg(error.message);
        } else {
            setLeads(data || []);
        }
        setLoading(false);
    };

    const updateStatus = async (id, status) => {
        if (!supabase) return;
        setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
        const { error } = await supabase.from('leads').update({ status }).eq('id', id);
        if (error) {
            console.error('Error updating status:', error);
            fetchLeads(); // revert to server truth on failure
        }
    };

    const handleLogout = async () => {
        if (!supabase) return;
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    if (!supabase) {
        return (
            <div className="admin-shell">
                <h1 style={{ fontSize: '1.4rem' }}>Admin Dashboard Unavailable</h1>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                    This deployment is missing <code>NEXT_PUBLIC_SUPABASE_URL</code> / <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>. Add them in your hosting provider&apos;s environment variables and redeploy.
                </p>
            </div>
        );
    }

    if (loading) return <div className="admin-shell">Loading leads…</div>;

    const summary = summarize(leads);

    return (
        <div className="admin-shell">
            <div className="admin-header">
                <h1 style={{ margin: 0, fontSize: '1.4rem' }}>Leads ({leads.length})</h1>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button onClick={() => exportCsv(leads)} disabled={leads.length === 0} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Export CSV</button>
                    <button onClick={fetchLeads} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Refresh</button>
                    <button onClick={handleLogout} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>Logout</button>
                </div>
            </div>

            {errorMsg && (
                <div style={{ background: '#fee2e2', color: '#dc2626', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                    Failed to load leads: {errorMsg}
                </div>
            )}

            {leads.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <div style={cardStyle}><div style={statNum}>{leads.length}</div><div style={statLbl}>Total form leads</div></div>
                        <div style={cardStyle}><div style={statNum}>{summary.thisMonth}</div><div style={statLbl}>This month</div></div>
                        <div style={cardStyle}><div style={statNum}>{summary.won}</div><div style={statLbl}>Confirmed / completed</div></div>
                        <div style={cardStyle}><div style={statNum}>{summary.byStatus.new || 0}</div><div style={statLbl}>Still new</div></div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.75rem' }}>
                        <div style={cardStyle}>
                            <strong style={{ fontSize: '0.9rem' }}>Leads per month</strong>
                            <table className="admin-table" style={{ marginTop: '0.5rem' }}>
                                <tbody>
                                    {summary.months.map(([k, n]) => (
                                        <tr key={k}><td>{monthLabel(k)}</td><td style={{ textAlign: 'right', fontWeight: 700 }}>{n}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div style={cardStyle}>
                            <strong style={{ fontSize: '0.9rem' }}>Top landing pages</strong>
                            <table className="admin-table" style={{ marginTop: '0.5rem' }}>
                                <tbody>
                                    {summary.pages.map(([p, n]) => (
                                        <tr key={p}><td style={{ wordBreak: 'break-all' }}>{p}</td><td style={{ textAlign: 'right', fontWeight: 700 }}>{n}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.5rem' }}>
                        Form leads only. WhatsApp button clicks are counted in Google Analytics (event: generate_lead / whatsapp_click).
                    </p>
                </div>
            )}

            {!errorMsg && leads.length === 0 && (
                <p style={{ color: 'var(--color-text-muted)' }}>No leads yet.</p>
            )}

            {leads.length > 0 && (
                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Created</th>
                                <th>WhatsApp</th>
                                <th>Pickup</th>
                                <th>Destination</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Pax</th>
                                <th>Vehicle</th>
                                <th>Source</th>
                                <th>Landing Page</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.map((lead) => (
                                <tr key={lead.id}>
                                    <td>
                                        {new Date(lead.created_at).toLocaleDateString()}<br />
                                        <small style={{ color: '#888' }}>{new Date(lead.created_at).toLocaleTimeString()}</small>
                                    </td>
                                    <td>
                                        <a href={`https://wa.me/${(lead.whatsapp || '').replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', fontWeight: 700 }}>
                                            {lead.whatsapp}
                                        </a>
                                    </td>
                                    <td>{lead.pickup}</td>
                                    <td>{lead.destination}</td>
                                    <td>{lead.travel_date}{lead.return_trip ? ` (+ return ${lead.return_date || ''})` : ''}</td>
                                    <td>{lead.pickup_time}</td>
                                    <td>{lead.passengers}</td>
                                    <td>{lead.vehicle_type || '—'}</td>
                                    <td>{lead.source}</td>
                                    <td style={{ maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={lead.landing_page}>
                                        {lead.landing_page || '—'}
                                    </td>
                                    <td>
                                        <select
                                            className="admin-status-select"
                                            value={lead.status}
                                            onChange={(e) => updateStatus(lead.id, e.target.value)}
                                        >
                                            {STATUS_OPTIONS.map((s) => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
