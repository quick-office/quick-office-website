import type { TNavLink } from './site';

import { visibleVideos } from './videos';

type TNavItem = TNavLink & { inHeader?: boolean };

/** Section links start with `/` so they also work from other pages. */
const links: TNavItem[] = [
    { label: 'Vouchers', href: '/#vouchers' },
    { label: 'Features', href: '/#features', inHeader: true },
    { label: 'How it works', href: '/#how-it-works' },
    ...(visibleVideos.length > 0 ? [{ label: 'Videos', href: '/#videos', inHeader: true }] : []),
    { label: 'Who it is for', href: '/#who-it-is-for' },
    { label: 'Access control', href: '/#access-control' },
    { label: 'Pricing', href: '/pricing', inHeader: true },
    { label: 'FAQ', href: '/#faq', inHeader: true },
    { label: 'Changelog', href: '/changelog' },
];

/** The header stays short; the footer lists everything. */
export const headerLinks: TNavLink[] = [
    ...links.filter((link) => link.inHeader).map(({ label, href }) => ({ label, href })),
    { label: 'Contact', href: '/contact' },
];
/** `tab` is the short name in the tabs on the legal pages. */
export const legalLinks: (TNavLink & { tab: string })[] = [
    { label: 'Terms of Service', href: '/terms', tab: 'Terms' },
    { label: 'Privacy Policy', href: '/privacy', tab: 'Privacy' },
    { label: 'Refund and Cancellation Policy', href: '/refund-policy', tab: 'Refunds' },
];
export const footerLinks: TNavLink[] = links.map(({ label, href }) => ({ label, href }));
