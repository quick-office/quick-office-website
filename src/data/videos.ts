import type { ImageMetadata } from 'astro';

import overviewImage from '@/assets/screens/01-overview.png';
import invoiceImage from '@/assets/screens/02-invoice.png';
import profitLossImage from '@/assets/screens/04-profit-loss.png';
import invoicesImage from '@/assets/screens/06-invoices.png';
import productTransfersImage from '@/assets/screens/07-product-transfers.png';
import permissionsImage from '@/assets/screens/09-permissions.png';
import supplierPaymentsImage from '@/assets/screens/11-supplier-payments.png';
import vouchersImage from '@/assets/screens/12-vouchers.png';
import voucherEntryImage from '@/assets/screens/13-voucher-entry.png';
import journalVoucherImage from '@/assets/screens/14-journal-voucher.png';

export type TVideoSource = { type: 'youtube'; id: string } | { type: 'file'; src: string };

export type TVideoCategory = 
    | 'Vouchers'
    | 'Getting started'
    | 'Sales'
    | 'Purchasing'
    | 'Inventory'
    | 'Assets'
    | 'Reports';

export type TVideo = {
    id: string;
    title: string;
    description: string;
    category: TVideoCategory;
    /** For example '2:45'. */
    length?: string;
    /** An image from `src/assets/`. Without one, a branded cover is drawn. */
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

/** Vouchers come first because the other jobs lead to them. The filters follow this order too. */
const videos: TVideo[] = [
    {
        id: 'product-tour',
        title: 'Quick Office product tour',
        description: 'From daily work to vouchers, and from vouchers to your reports.',
        category: 'Getting started',
        cover: overviewImage,
        source: null,
        featured: true,
    },
    {
        id: 'how-vouchers-work',
        title: 'How vouchers work',
        description: 'The five types, and what debit and credit do in each.',
        category: 'Vouchers',
        cover: vouchersImage,
        source: null,
    },
    {
        id: 'write-voucher',
        title: 'Write a voucher',
        description: 'Record petty cash, charge a cost center and post it.',
        category: 'Vouchers',
        cover: voucherEntryImage,
        source: null,
    },
    {
        id: 'automatic-vouchers',
        title: 'Vouchers created for you',
        description: 'Follow a sales invoice into the journal and trial balance.',
        category: 'Vouchers',
        cover: journalVoucherImage,
        source: null,
    },
    {
        id: 'set-up-company',
        title: 'Set up your company',
        description: 'Add your details, letterhead, team and permissions.',
        category: 'Getting started',
        cover: permissionsImage,
        source: null,
    },
    {
        id: 'create-invoice',
        title: 'Create an invoice',
        description: 'Bill a customer with VAT and post its voucher.',
        category: 'Sales',
        cover: invoiceImage,
        source: null,
    },
    {
        id: 'receive-payment',
        title: 'Receive a payment',
        description: 'Record a payment, approve it and get its receipt voucher.',
        category: 'Sales',
        cover: invoicesImage,
        source: null,
    },
    {
        id: 'pay-supplier',
        title: 'Pay a supplier',
        description: 'Settle supplier bills and get the payment voucher.',
        category: 'Purchasing',
        cover: supplierPaymentsImage,
        source: null,
    },
    {
        id: 'manage-stock',
        title: 'Manage stock across stores',
        description: 'Receive, transfer and issue products.',
        category: 'Inventory',
        cover: productTransfersImage,
        source: null,
    },
    {
        id: 'read-reports',
        title: 'Read your reports',
        description: 'See profit and loss and the trial balance your vouchers build.',
        category: 'Reports',
        cover: profitLossImage,
        source: null,
    },
];

/** What this build shows: finished videos only, plus drafts while developing. */
export const visibleVideos = videos.filter((video) => video.source || import.meta.env.DEV);
export const featuredVideo = visibleVideos.find((video) => video.featured);
