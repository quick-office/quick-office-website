import type { TNavLink } from './site';
import { visibleVideos } from './videos';

type TNavItem = TNavLink & { inHeader?: boolean };

/** Home page sections, in page order. They start with `/` so they also work from other pages. */
const sections: TNavItem[] = [
    { label: 'Vouchers', href: '/#vouchers' },
    { label: 'Features', href: '/#features', inHeader: true },
    { label: 'How it works', href: '/#how-it-works' },
    ...(visibleVideos.length > 0 ? [{ label: 'Videos', href: '/#videos', inHeader: true }] : []),
    { label: 'Who it is for', href: '/#who-it-is-for' },
    { label: 'Access control', href: '/#access-control' },
    { label: 'FAQ', href: '/#faq', inHeader: true },
];

const pages: TNavItem[] = [
    { label: 'Pricing', href: '/pricing', inHeader: true },
    { label: 'Changelog', href: '/changelog' },
    { label: 'Contact', href: '/contact', inHeader: true },
];

const toLinks = (items: TNavItem[]): TNavLink[] => items.map(({ label, href }) => ({ label, href }));

/** The header stays short; the footer lists everything. */
export const headerLinks = toLinks([...sections, ...pages].filter((link) => link.inHeader));
export const productLinks = toLinks(sections);
export const companyLinks = toLinks(pages);

/** `tab` and `tabBn` are the short names in the tabs on the legal pages. */
export const legalLinks: (TNavLink & { tab: string; tabBn: string })[] = [
    { label: 'Terms of Service', href: '/terms', tab: 'Terms', tabBn: 'শর্তাবলি' },
    { label: 'Privacy Policy', href: '/privacy', tab: 'Privacy', tabBn: 'গোপনীয়তা' },
    { label: 'Refund and Cancellation Policy', href: '/refund-policy', tab: 'Refunds', tabBn: 'রিফান্ড' },
];
