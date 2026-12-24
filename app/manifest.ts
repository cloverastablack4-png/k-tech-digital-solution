import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'K-Tech Digital Solution',
    short_name: 'K-Tech',
    description: 'AI automation, software development and skills training in Lahore, Pakistan.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F1F7FF',
    theme_color: '#082D70',
    icons: [
      { src: '/logo-96.png', sizes: '96x96', type: 'image/png' },
      { src: '/logo.png', sizes: 'any', type: 'image/png', purpose: 'any' },
    ],
  };
}
