import type { TVideo, TVideoCategory } from '@/data/videos';

import { PlayIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

/** The hero's "Watch demo" button links here, so it still scrolls to the video without JavaScript. */
const DEMO_HASH = '#watch-demo';

/** A video with its cover already resized for the page. */
export type TGalleryVideo = Omit<TVideo, 'cover'> & { coverUrl?: string };

const coverClasses: Record<TVideoCategory, string> = {
    Vouchers: 'bg-green-100 text-green-900',
    'Getting started': 'bg-violet-100 text-violet-900',
    Sales: 'bg-cyan-100 text-cyan-900',
    Purchasing: 'bg-red-100 text-red-900',
    Inventory: 'bg-yellow-100 text-yellow-900',
    Assets: 'bg-purple-100 text-purple-900',
    Reports: 'bg-pink-100 text-pink-900',
};

const Cover = ({ video, large }: { video: TGalleryVideo; large?: boolean }) => (
    <span
        className={cn(
            'relative grid aspect-video w-full place-items-center overflow-hidden rounded-2xl border',
            coverClasses[video.category],
        )}
    >
        {video.coverUrl ? (
            <img
                src={video.coverUrl}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-left-top"
            />
        ) : (
            <span
                className={cn(
                    'absolute bottom-4 left-4 max-w-[70%] text-left leading-tight font-semibold text-balance',
                    large ? 'text-xl sm:bottom-8 sm:left-8 sm:text-4xl' : 'text-lg',
                )}
            >
                {video.title}
            </span>
        )}
        <span
            className={cn(
                'relative grid place-items-center rounded-full bg-primary text-white shadow-lg transition-transform group-hover:scale-105',
                large ? 'size-16 sm:size-20' : 'size-12',
            )}
        >
            <PlayIcon className={cn('translate-x-px fill-current', large ? 'size-7' : 'size-5')} />
        </span>
        {(video.length || !video.source) && (
            <span className="absolute right-3 bottom-3 rounded-md bg-foreground px-2 py-1 text-xs text-white tabular-nums">
                {video.source ? video.length : 'Coming soon'}
            </span>
        )}
    </span>
);

const Player = ({ video }: { video: TGalleryVideo }) => {
    if (!video.source) {
        return (
            <div className="grid aspect-video place-items-center rounded-lg bg-muted p-6 text-center text-base">
                This video is coming soon.
            </div>
        );
    }

    if (video.source.type === 'file') {
        return <video src={video.source.src} controls autoPlay className="aspect-video w-full rounded-lg bg-black" />;
    }

    return (
        <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.source.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video w-full rounded-lg bg-black"
        />
    );
};

export const VideoGallery = ({ videos }: { videos: TGalleryVideo[] }) => {
    const [category, setCategory] = useState<TVideoCategory | 'All'>('All');
    const [active, setActive] = useState<TGalleryVideo | null>(null);

    const featured = videos.find((video) => video.featured);
    const guides = videos.filter((video) => video !== featured);
    const categories = [...new Set(guides.map((video) => video.category))];
    const shown = guides.filter((video) => category === 'All' || video.category === category);

    useEffect(() => {
        const openFromHash = () => {
            if (!featured || window.location.hash !== DEMO_HASH) return;
            // Clear the hash so the button works again after the player is closed.
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
            setActive(featured);
        };

        openFromHash();
        window.addEventListener('hashchange', openFromHash);
        return () => window.removeEventListener('hashchange', openFromHash);
    }, [featured]);

    return (
        <>
            {featured && (
                <button
                    id={DEMO_HASH.slice(1)}
                    type="button"
                    onClick={() => setActive(featured)}
                    aria-label={`Play video: ${featured.title}`}
                    className="group block w-full cursor-pointer rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-ring"
                >
                    <Cover video={featured} large />
                    {featured.coverUrl && (
                        <span className="mt-4 block text-left text-xl font-semibold md:text-2xl">{featured.title}</span>
                    )}
                    <span className="mt-1.5 block text-left text-foreground/75 md:text-lg">{featured.description}</span>
                </button>
            )}

            {categories.length > 1 && (
                <div role="group" aria-label="Filter videos" className="mt-10 flex flex-wrap gap-2">
                    {(['All', ...categories] as const).map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                            className="h-10 cursor-pointer rounded-lg border px-4 text-[0.9375rem] font-medium transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white"
                        >
                            {item}
                        </button>
                    ))}
                </div>
            )}

            {shown.length > 0 && (
                <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {shown.map((video) => (
                        <li key={video.id}>
                            <button
                                type="button"
                                onClick={() => setActive(video)}
                                aria-label={`Play video: ${video.title}`}
                                className="group block w-full cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-4 focus-visible:ring-ring"
                            >
                                <Cover video={video} />
                                {video.coverUrl && (
                                    <span className="mt-3 block text-lg font-semibold">{video.title}</span>
                                )}
                                <span className="mt-1 block text-foreground/75">{video.description}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
                <DialogContent className="sm:max-w-4xl">
                    {active && (
                        <>
                            <div className="pr-10">
                                <DialogTitle className="text-lg font-semibold">{active.title}</DialogTitle>
                                <DialogDescription className="mt-1">{active.description}</DialogDescription>
                            </div>
                            <Player video={active} />
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </>
    );
};
