import type { TNavLink } from '@/data/site';

import { MenuIcon } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { buttonLink } from '@/lib/button-link';

type Props = { links: TNavLink[]; loginUrl: string; registerUrl: string };

export const MobileMenu = ({ links, loginUrl, registerUrl }: Props) => {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" className="size-10" aria-label="Open menu" />}>
                <MenuIcon className="size-5" />
            </SheetTrigger>
            <SheetContent>
                <SheetHeader className="p-5">
                    <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col px-3">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="rounded-lg px-3 py-3 text-lg font-medium underline-offset-4 hover:bg-accent hover:underline"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
                <div className="mt-auto flex flex-col gap-3 p-5">
                    <a href={loginUrl} className={buttonLink({ variant: 'outline', size: 'xl' })}>
                        Log in
                    </a>
                    <a href={registerUrl} className={buttonLink({ size: 'xl' })}>
                        Start free trial
                    </a>
                </div>
            </SheetContent>
        </Sheet>
    );
};
