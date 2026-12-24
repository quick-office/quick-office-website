import type { TNavLink } from './site';
import { visibleVideos } from './videos';

type TNavItem = TNavLink & { group: 'Product' | 'Resources'; inHeader?: boolean };

/** Section links start with `/` so they also work from other pages. */
const links: TNavItem[] = [
    { label: 'Vouchers', group: 'Product', href: '/#vouchers' },
    { label: 'Features', group: 'Product', href: '/#features', inHeader: true },
    { label: 'How it works', group: 'Resources', href: '/#how-it-works' },
    ...(visibleVideos.length > 0
        ? [{ label: 'Videos', group: 'Resources', href: '/#videos', inHeader: true } satisfies TNavItem]
        : []),
    { label: 'Who it is for', group: 'Product', href: '/#who-it-is-for' },
    { label: 'Access control', group: 'Product', href: '/#access-control' },
    { label: 'FAQ', group: 'Resources', href: '/#faq', inHeader: true },
    { label: 'Pricing', group: 'Product', href: '/pricing', inHeader: true },
    { label: 'Changelog', group: 'Resources', href: '/changelog' },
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

export const productLinks: TNavLink[] = links.filter((link) => link.group === 'Product');
export const resourceLinks: TNavLink[] = [
    ...links.filter((link) => link.group === 'Resources'),
    { label: 'Contact us', href: '/contact' },
];
