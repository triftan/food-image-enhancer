import React from 'react';
import type { ImageStyle } from './types';

const CameraIcon = () => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const SunIcon = () => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

const ViewGridIcon = () => (
    <svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

export const IMAGE_STYLES: ImageStyle[] = [
  {
    id: 'bright-clean',
    name: 'Bright & Clean',
    description: 'Minimalist style with bright, natural lighting.',
    promptFragment: 'A stunning, ultra-realistic photograph of the dish, shot on a professional DSLR with a 50mm f/1.8 lens. The style is bright, clean, and minimalist. The scene is bathed in brilliant, natural light from a large window, creating a high-key look with soft, gentle shadows. The dish is placed on a clean, bright surface like a light-colored stone table from a modern Singaporean cafe, or a classic void deck stone table presented in a clean, modern style. The background is clean, bright, and elegantly blurred with beautiful bokeh. The food\'s colors must be vibrant and saturated, with a fresh, appetizing gloss. Focus is tack-sharp on the food. This is a complete re-lighting and re-staging of the photo to look like a premium magazine shoot.',
    icon: <SunIcon />,
  },
  {
    id: 'dark-moody',
    name: 'Dark & Moody',
    description: 'Dramatic lighting with dark, rich tones.',
    promptFragment: 'A dramatic, ultra-realistic photograph of the dish. The style is dark and moody, using chiaroscuro lighting. A single, focused light source from the side carves the dish out of the deep shadows, creating a sense of drama and highlighting every detail and texture. The dish sits on a dark slate or distressed wood surface. The background is dark and fades into black. The atmosphere is intimate, rustic, and sophisticated. The focus is sharp on the hero part of the dish, with the rest falling into soft focus.',
    icon: <MoonIcon />,
  },
  {
    id: 'rustic-authentic',
    name: 'Rustic & Authentic',
    description: 'Warm, traditional feel, like a home-cooked meal.',
    promptFragment: 'An inviting, ultra-realistic photograph of the dish, shot on a professional DSLR with a 50mm f/1.8 lens. The style is rustic, warm, and authentic. The scene is lit with the soft, golden light of a late afternoon sun, creating long, gentle shadows and a cozy, nostalgic feel. The dish is presented in an earthy, handmade ceramic bowl on a weathered wooden table. The focus is sharp on the main components of the dish, while the background shows a hint of a rustic kitchen, beautifully blurred. It should feel like a lovingly prepared, delicious home-cooked meal.',
    icon: <CameraIcon />,

  },
  {
    id: 'top-down-flatlay',
    name: 'Top-Down Flat Lay',
    description: 'A modern, organized view from directly above.',
    promptFragment: 'A perfectly composed, ultra-realistic top-down flat lay photograph, shot on a professional DSLR. The scene is illuminated with perfectly even, diffuse studio lighting, eliminating all harsh shadows. For the background, randomly select one of these iconic Singaporean HDB void deck mosaic-tiled table designs: a round red-tiled table, a square grey-tiled table with a checkerboard pattern, a round brown-tiled table with a checkerboard, or a curved blue-tiled bench and table set. The top-down perspective must highlight the unique geometric pattern of the tiles. The composition is clean, modern, and artfully arranged, perhaps with complementary ingredients or elegant chopsticks placed alongside the main dish. The colors are true-to-life and vibrant. Every element is in sharp focus, creating a crisp, high-end look for a menu or recipe book.',
    icon: <ViewGridIcon />,
  },
];