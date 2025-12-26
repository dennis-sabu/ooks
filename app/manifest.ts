import { MetadataRoute } from 'next';

export const runtime = 'edge';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Dennis Sabu - Creative Developer & Designer',
        short_name: 'Dennis Sabu',
        description: 'Portfolio of Dennis Sabu - Web & App Developer, UI/UX Designer, and Artist from Kerala',
        start_url: '/',
        display: 'standalone',
        background_color: '#000000',
        theme_color: '#CCFF00',
        orientation: 'portrait-primary',
        icons: [
            {
                src: '/favicon.ico',
                sizes: '48x48',
                type: 'image/x-icon',
            },
        ],
    };
}
