import type { LucideIcon } from 'lucide-react';

import { Boxes, ChartNoAxesCombined, Landmark, ReceiptText, Truck, Warehouse } from 'lucide-react';

export type TModuleId = 'accounts' | 'sales' | 'procurement' | 'inventory' | 'assets' | 'reports';

export type TModule = {
    id: TModuleId;
    name: string;
    icon: LucideIcon;
    /** Icon tile classes, using the same color as the section in the application's sidebar. */
    tile: string;
    summary: string;
    features: string[];
    /** How this part of the application connects to vouchers. */
    voucher: string;
};

export const modules: TModule[] = [
    {
        id: 'accounts',
        name: 'Accounts & Finance',
        icon: Landmark,
        tile: 'bg-green-100 text-green-700',
        summary: 'Proper double-entry books, from the first voucher to the trial balance.',
        features: ['Cash, bank and journal vouchers', 'Journal and account books', 'Cost centers and cost analysis'],
        voucher: 'Every voucher lands here, written by hand or created for you.',
    },
    {
        id: 'sales',
        name: 'Sales & Invoicing',
        icon: ReceiptText,
        tile: 'bg-cyan-100 text-cyan-700',
        summary: 'Bill customers and see what has been paid.',
        features: ['Invoices with VAT', 'Payments against invoices', 'Full payment history'],
        voucher: 'Saved invoices and approved payments create vouchers.',
    },
    {
        id: 'procurement',
        name: 'Procurement & Payment',
        icon: Truck,
        tile: 'bg-red-100 text-red-700',
        summary: 'Know what you owe and to whom.',
        features: ['Supplier invoices', 'Supplier payments', 'Payment history by invoice'],
        voucher: 'Supplier bills and payments create vouchers.',
    },
    {
        id: 'inventory',
        name: 'Inventory',
        icon: Warehouse,
        tile: 'bg-yellow-100 text-yellow-700',
        summary: 'Every product, in every store, with a record of each movement.',
        features: ['Multiple stores and transfers', 'Product issues and challans', 'Stock ledger'],
        voucher: 'Each stock issue creates a voucher for its cost.',
    },
    {
        id: 'assets',
        name: 'Assets',
        icon: Boxes,
        tile: 'bg-purple-100 text-purple-700',
        summary: 'Track laptops, vehicles and furniture from purchase to sale.',
        features: ['Asset register with book value', 'Allocation to employees', 'Disposals and sales'],
        voucher: 'Asset sales and disposals create vouchers.',
    },
    {
        id: 'reports',
        name: 'Reports',
        icon: ChartNoAxesCombined,
        tile: 'bg-pink-100 text-pink-700',
        summary: 'Answers for owners, accountants and managers.',
        features: ['Customer dues by days overdue', 'Sales summary and expense detail', 'Bank and cash summary'],
        voucher: 'Profit and loss and trial balance read from vouchers.',
    },
];
