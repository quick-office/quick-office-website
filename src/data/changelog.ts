import type { ImageMetadata } from 'astro';

import invoiceImage from '@/assets/screens/02-invoice.png';
import stockLedgerImage from '@/assets/screens/03-stock-ledger.png';
import assetAllocationsImage from '@/assets/screens/08-asset-allocations.png';

type TRelease = {
    /** The day it was merged into the application's main branch, such as 2026-12-22. It is also the link to the entry. */
    date: string;
    title: string;
    summary: string;
    screen?: { image: ImageMetadata; alt: string };
    added?: string[];
    improved?: string[];
    fixed?: string[];
};

/** Newest first, one entry per day. */
export const releases: TRelease[] = [
    {
        date: '2026-12-22',
        title: 'Asset management and delivery challans',
        summary: 'Know who holds each company asset, and send a challan with the goods you deliver.',
        screen: { image: assetAllocationsImage, alt: 'Asset Allocations showing which employee holds each asset' },
        added: [
            'Asset management: receive, allocate, return, dispose of and sell assets.',
            'Delivery challan for products issued to a customer.',
            'Inventory overview with stock, monthly movement and a summary of each store.',
            'Quick search for pages and actions with Ctrl+K.',
        ],
        improved: ['The sidebar and page headers are coloured by section, so you can see where you are.'],
    },
    {
        date: '2026-12-14',
        title: 'Stock across stores',
        summary: 'Follow every product as it is received, moved and issued.',
        screen: { image: stockLedgerImage, alt: 'Stock Ledger listing stock movements for a product' },
        added: [
            'Stores, with product issues and transfers between them.',
            'Stock Ledger, listing every movement of a product.',
            'Customer Due report, showing what each customer owes.',
        ],
    },
    {
        date: '2026-12-09',
        title: 'A more flexible sidebar',
        summary: 'Small changes that make everyday work quicker.',
        improved: ['Resize or collapse the sidebar by dragging its edge.', 'Lists show the newest records first.'],
    },
    {
        date: '2026-12-08',
        title: 'Receive stock from supplier invoices',
        summary: 'Buying products now updates your stock as well as your accounts.',
        added: ['Receive products through inventory supplier invoices.', 'Stock levels on the products page.'],
        improved: ['New invoices start with the current month selected.'],
    },
    {
        date: '2026-10-27',
        title: 'Your letterhead on exported documents',
        summary: 'Documents look like they come from your company, and exports are easier to work with.',
        screen: { image: invoiceImage, alt: 'Invoice on the company letterhead' },
        added: ['Company letterhead, with a header and footer, on exported PDFs.', 'Totals below lists that show amounts.'],
        improved: [
            'Excel files keep amounts as numbers, so you can add them up.',
            'Rows are no longer cut in half between PDF pages.',
            'Stronger security for permissions, file uploads and online payments.',
        ],
        fixed: ['Totals and date ranges in Excel exports.'],
    },
    {
        date: '2026-10-07',
        title: 'A cleaner design for your documents',
        summary: 'Invoices, vouchers and payment history are easier to read and print.',
        added: ['Cropping when you upload a company logo.'],
        improved: ['New PDF design for invoices, vouchers and payment history.'],
    },
    {
        date: '2026-09-21',
        title: 'Voucher PDFs and faster filters',
        summary: 'Export a voucher on its own, and find records with fewer clicks.',
        added: ['PDF export for vouchers.'],
        improved: ['Filters apply as soon as you change them.'],
        fixed: ['Invoice PDFs that did not download.', 'PDF margins that applied only to the first page.'],
    },
    {
        date: '2026-09-20',
        title: 'Pay several supplier bills together',
        summary: 'One payment can now cover more than one invoice from a supplier.',
        added: ['Bulk supplier payments.'],
    },
    {
        date: '2026-08-24',
        title: 'Departments and designations',
        summary: 'Organise your employees the way your company does.',
        added: ['Departments and designations for employee records.'],
    },
    {
        date: '2026-08-20',
        title: 'Employee records',
        summary: 'Keep the details of your team in one place.',
        added: ['Employee management.'],
    },
    {
        date: '2026-08-17',
        title: 'New reports',
        summary: 'See your sales by customer, and check that your books balance.',
        added: ['Sales Summary report.', 'Trial Balance report.'],
    },
    {
        date: '2026-08-13',
        title: 'Activity logs',
        summary: 'See who changed what.',
        added: ['A log of important actions, with the member who made them.'],
    },
    {
        date: '2026-08-02',
        title: 'More control for account owners',
        summary: 'Sensitive settings are now for the owner only.',
        improved: ['Only the account owner can manage members, permissions and the subscription.'],
    },
];
