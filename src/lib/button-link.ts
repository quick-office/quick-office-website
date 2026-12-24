import type { VariantProps } from 'class-variance-authority';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Options = VariantProps<typeof buttonVariants> & { className?: string };

/** Classes for a link that looks like a button, with conflicting utilities resolved. */
export const buttonLink = ({ className, ...variants }: Options = {}): string => cn(buttonVariants(variants), className);
