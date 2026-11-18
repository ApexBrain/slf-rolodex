import { Facebook, Instagram, Youtube } from 'lucide-react';

// Social links stored per office in contacts.socials (jsonb) as full URLs.
// Staff can type a full URL, "facebook.com/name", or just a handle ("@name"); we normalize on save.

function TikTokIcon({ className = '' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
            <path d="M14 3c.4 2.6 2.2 4.4 5 4.6" />
        </svg>
    );
}

function XIcon({ className = '' }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M4 4l11.7 16H20L8.3 4z" />
            <path d="M4 20l6.8-6.8" />
            <path d="M13.2 10.8L20 4" />
        </svg>
    );
}

export const SOCIALS = [
    { key: 'facebook', label: 'Facebook', Icon: Facebook, domains: ['facebook.com', 'fb.com', 'fb.me'], fromHandle: (h) => `https://www.facebook.com/${h}` },
    { key: 'instagram', label: 'Instagram', Icon: Instagram, domains: ['instagram.com', 'instagr.am'], fromHandle: (h) => `https://www.instagram.com/${h}` },
    { key: 'youtube', label: 'YouTube', Icon: Youtube, domains: ['youtube.com', 'youtu.be'], fromHandle: (h) => `https://www.youtube.com/@${h}` },
    { key: 'tiktok', label: 'TikTok', Icon: TikTokIcon, domains: ['tiktok.com'], fromHandle: (h) => `https://www.tiktok.com/@${h}` },
    { key: 'x', label: 'X', Icon: XIcon, domains: ['x.com', 'twitter.com'], fromHandle: (h) => `https://x.com/${h}` },
];

/** Turn whatever staff typed into a clean https URL, or '' to remove the link. */
export function normalizeSocial(key, raw) {
    const conf = SOCIALS.find((s) => s.key === key);
    const v = (raw || '').trim();
    if (!v || !conf) return '';
    if (/^https?:\/\//i.test(v)) return v.replace(/^http:\/\//i, 'https://');
    const lower = v.toLowerCase().replace(/^www\./, '');
    if (conf.domains.some((d) => lower.startsWith(d))) return `https://${v}`;
    if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(v)) return `https://${v}`; // some other site/link-in-bio
    const handle = v.replace(/^@+/, '').replace(/\s+/g, '').replace(/\/+$/, '');
    return handle ? conf.fromHandle(handle) : '';
}

/** Present links in a fixed order: [{ key, label, Icon, url }]. */
export function socialLinks(socials) {
    const s = socials || {};
    return SOCIALS.filter((c) => typeof s[c.key] === 'string' && s[c.key].trim()).map((c) => ({ ...c, url: s[c.key].trim() }));
}
