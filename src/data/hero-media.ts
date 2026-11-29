import type { ReactNode } from 'react';

/**
 * Hero grid items: 14 epic cinema / moody sci-fi Unsplash photos interspersed
 * with 5 Runemark JSX tiles.
 *
 * Photo URLs use Unsplash optimized params for fast loading at grid-tile sizes.
 */

/** JSX tile markup for the GridMotion text tiles. */
const tile = (index: string, label: string): string =>
  `${index} // ${label}`;

export const HERO_GRID_ITEMS: (string | ReactNode)[] = [
  /* 01 — epic cinema: dark theater auditorium */
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=640&q=75&auto=format&fit=crop",
  /* 02 — moody neon cityscape */
  "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=640&q=75&auto=format&fit=crop",
  /* Tile 01 */
  tile("01", "4K UHD STREAMING"),
  /* 03 — dark sci-fi corridor */
  "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2R5YnNteWVtazl5ZnZzZ2NmZjc4NnpvMXhya2JnZmlqa2U5ZWx2ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/geXBjNpgO1SN4s39AD/giphy.gif",
  /* 04 — neon sign glow */
  "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bHhreW93aWk2c253ZGtwd3Z3NHc1dnpzZ3h2ZWRnNDhhZzVzeHVicCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/3oEhmQR26UHS3SaKiY/giphy.gif",
  /* 05 — cinema projector light beam */
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=640&q=75&auto=format&fit=crop",
  /* Tile 02 */
  tile("02", "INSTANT FX DESK"),
  /* 06 — dark moody concert stage */
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=640&q=75&auto=format&fit=crop",
  /* 07 — futuristic tunnel */
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=640&q=75&auto=format&fit=crop",
  /* 08 — cyberpunk city rain */
  "https://images.unsplash.com/photo-1515630278258-407f66498911?w=640&q=75&auto=format&fit=crop",
  /* Tile 03 */
  tile("03", "COMBO BUILDER"),
  /* 09 — dark abstract light trails */
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=640&q=75&auto=format&fit=crop",
  /* 10 — epic wide space / nebula */
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=640&q=75&auto=format&fit=crop",
  /* 11 — moody film noir street */
  "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=640&q=75&auto=format&fit=crop",
  /* 12 — dark studio headphones */
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=640&q=75&auto=format&fit=crop",
  /* Tile 04 */
  tile("04", "HARDWARE SOON"),
  /* 13 — night city skyline */
  "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=640&q=75&auto=format&fit=crop",
  /* 14 — dark dramatic lightning */
  "https://images.unsplash.com/photo-1500674425229-f692875b0ab9?w=640&q=75&auto=format&fit=crop",
  /* Tile 05 */
  tile("05", "MEGA DEALS DROP"),
];
