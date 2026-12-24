import type { ReactNode } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Props = {
    items: { id: string; label: string }[];
    /** One Astro slot per tab, named after its id. */
    trading?: ReactNode;
    services?: ReactNode;
    retail?: ReactNode;
    teams?: ReactNode;
};

export const AudienceTabs = ({ items, ...slots }: Props) => {
    const panels = slots as Record<string, ReactNode>;

    return (
        <Tabs defaultValue={items[0].id} className="gap-10">
            <TabsList className="h-12! rounded-xl border p-1">
                {items.map((item) => (
                    <TabsTrigger
                        key={item.id}
                        value={item.id}
                        className="h-full cursor-pointer rounded-lg px-4 text-[0.9375rem] text-foreground/75 data-active:text-primary"
                    >
                        {item.label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {items.map((item) => (
                <TabsContent key={item.id} value={item.id} className="text-base">
                    {panels[item.id]}
                </TabsContent>
            ))}
        </Tabs>
    );
};
