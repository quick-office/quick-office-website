import type { ImageMetadata } from 'astro';

export type TVideoSource = { type: 'youtube'; id: string } | { type: 'file'; src: string };

export type TVideoCategory = 'Getting started' | 'Accounts' | 'Sales' | 'Inventory' | 'Assets';

export type TVideo = {
    id: string;
    title: string;
    description: string;
    category: TVideoCategory;
    /** For example '2:45'. */
    length?: string;
    /** Import an image from `src/assets/videos/`. Without one, a branded cover is drawn. */
    cover?: ImageMetadata;
    /**
     * `null` until the video is ready. The live site hides those entries; `bun run dev` shows them
     * as "Not published yet" so the layout can be checked.
     *
     * YouTube: { type: 'youtube', id: 'VIDEO_ID' }
     * Own file in `public/videos/`: { type: 'file', src: '/videos/tour.mp4' }
     */
    source: TVideoSource | null;
    /** The main demo. Only one video should have this. */
    featured?: boolean;
};

const videos: TVideo[] = [
    {
        id: 'product-tour',
        title: 'Quick Office product tour',
        description: 'A walk through accounts, sales, stock, assets and reports.',
        category: 'Getting started',
        source: null,
        featured: true,
    },
    {
        id: 'set-up-company',
        title: 'Set up your company',
        description: 'Add your details, letterhead and team.',
        category: 'Getting started',
        source: null,
    },
    {
        id: 'create-invoice',
        title: 'Create an invoice',
        description: 'Bill a customer with VAT and export the PDF.',
        category: 'Sales',
        source: null,
    },
    {
        id: 'receive-payment',
        title: 'Receive a payment',
        description: 'Record a payment and approve it.',
        category: 'Sales',
        source: null,
    },
    {
        id: 'manage-stock',
        title: 'Manage stock across stores',
        description: 'Receive, transfer and issue products.',
        category: 'Inventory',
        source: null,
    },
    {
        id: 'read-reports',
        title: 'Read your reports',
        description: 'Profit and loss, trial balance and customer dues.',
        category: 'Accounts',
        source: null,
    },
];

/** What this build shows: finished videos only, plus drafts while developing. */
export const visibleVideos = videos.filter((video) => video.source || import.meta.env.DEV);
export const featuredVideo = visibleVideos.find((video) => video.featured);
