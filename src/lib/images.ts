import type { ImageMetadata } from 'astro';

// Every photo under src/assets is available by its path, e.g. "furniture/oakdale-barrel-table"
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true });

export function img(key: string): ImageMetadata {
  const match = Object.entries(files).find(([path]) => path.replace(/^\/src\/assets\//, '').replace(/\.\w+$/, '') === key);
  if (!match) throw new Error(`Image not found: src/assets/${key}.jpg`);
  return match[1].default;
}
