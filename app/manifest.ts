import { MetadataRoute } from 'next';

export const runtime = 'edge';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Dennis Sabu - Developer & Designer',
        short_name: 'Dennis Sabu',
        description: 'Portfolio of Dennis Sabu - Web & App Developer, UI/UX Designer, and Artist from Kerala',
        start_url: '/',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#CCFF00',
        orientation: 'portrait-primary',
        icons: [
            {
                src: '/images/android-chrome-192x192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/images/android-chrome-512x512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
}
