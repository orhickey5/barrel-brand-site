// Every project photo in src/assets/projects. File names start with the category
// (vinyl-07.jpg), so adding a photo is just dropping a correctly named file in that folder.
import type { ImageMetadata } from 'astro';
import { services } from './services';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.jpg', { eager: true });

export type Photo = { src: ImageMetadata; category: string; label: string; file: string };

const labelFor = Object.fromEntries(services.map((s) => [s.photo, s.name]));

export const photos: Photo[] = Object.entries(files)
  .map(([path, mod]) => {
    const file = path.split('/').pop()!;
    const category = file.replace(/-\d+\.jpg$/, '');
    return { src: mod.default, category, label: labelFor[category] ?? category, file };
  })
  .sort((a, b) => a.file.localeCompare(b.file));

export const photosFor = (category: string) => photos.filter((p) => p.category === category);
export const photo = (file: string) => photos.find((p) => p.file === file)!;
