import type { TNavLink } from './site';

import { visibleVideos } from './videos';

/** Header and footer links. Section links start with `/` so they also work from other pages. */
export const navigation: TNavLink[] = [
    { label: 'Features', href: '/#features' },
    ...(visibleVideos.length > 0 ? [{ label: 'Videos', href: '/#videos' }] : []),
    { label: 'Pricing', href: '/pricing' },
    { label: 'FAQ', href: '/#faq' },
];
