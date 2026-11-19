import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Teach tailwind-merge our custom theme tokens so that e.g. `text-h2` is
 * recognised as a font-size (not a colour) and `px-gutter` as spacing.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'stat', 'lead', 'body', 'sm', 'xs', 'label'],
      spacing: ['gutter', 'section', 'section-tight', 'block', 'grid', 'card', 'header', 'utility', 'curve'],
      radius: ['sm', 'md', 'lg', 'leaf'],
      shadow: ['xs', 'card'],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
