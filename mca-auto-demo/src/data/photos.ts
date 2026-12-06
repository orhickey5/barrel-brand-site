// Every photo in src/assets/projects. File names start with the category (repairs-07.jpg),
// so adding a photo is just dropping a correctly named file in that folder.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.jpg', { eager: true });

export type Photo = { src: ImageMetadata; category: string; label: string; file: string; alt?: string };

export const categories: Record<string, string> = {
  repairs: 'In the bays',
  'tires-brakes': 'Tires & brakes',
  shop: 'Our shops',
  team: 'The team',
};

export const photos: Photo[] = Object.entries(files)
  .map(([path, mod]) => {
    const file = path.split('/').pop()!;
    const category = file.replace(/-\d+\.jpg$/, '');
    return { src: mod.default, category, label: categories[category] ?? category, file };
  })
  .sort((a, b) => Object.keys(categories).indexOf(a.category) - Object.keys(categories).indexOf(b.category) || a.file.localeCompare(b.file));

export const photo = (file: string) => photos.find((p) => p.file === file)!;
