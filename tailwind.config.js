/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                'deep-brown': '#1a0f0a',
                'rich-brown': '#2D1810',
                'warm-brown': '#4a2c1a',
                'warm-amber': '#B8860B',
                'tea-gold': '#DAA520',
                'bright-gold': '#FFD700',
                'steam-white': '#F5F5F0',
                'mist-gray': '#E8E4E1',
                'cream': '#FDF8F3',
                'garden-green': '#1B4332',
                'leaf-green': '#2D6A4F',
                'masala-red': '#8B2500',
                'adrak-amber': '#CD853F',
                'elaichi-green': '#556B2F',
                'kahwa-saffron': '#FF8C00',
                'cutting-brown': '#8B4513',
            },
            fontFamily: {
                'display': ['Playfair Display', 'Georgia', 'serif'],
                'body': ['Inter', 'system-ui', 'sans-serif'],
                'hindi': ['Noto Sans Devanagari', 'sans-serif'],
            },
            animation: {
                'steam-rise': 'steam-rise 4s ease-out infinite',
                'fill-cup': 'fill-cup 2s ease-in-out infinite',
                'bounce-drop': 'bounce-drop 2s ease-in-out infinite',
                'shimmer': 'shimmer 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                'steam-rise': {
                    '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
                    '50%': { transform: 'translateY(-100px) translateX(20px) scale(1.5)', opacity: '0.4' },
                    '100%': { transform: 'translateY(-200px) translateX(-10px) scale(2)', opacity: '0' },
                },
                'fill-cup': {
                    '0%': { height: '0%' },
                    '50%': { height: '100%' },
                    '100%': { height: '0%' },
                },
                'bounce-drop': {
                    '0%, 100%': { transform: 'translateX(-50%) translateY(0)' },
                    '50%': { transform: 'translateX(-50%) translateY(15px)' },
                },
                'shimmer': {
                    '0%': { left: '-100%' },
                    '100%': { left: '200%' },
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
            boxShadow: {
                'glow': '0 0 40px rgba(218, 165, 32, 0.3)',
                'steam': '0 0 60px rgba(245, 245, 240, 0.2)',
                'deep': '0 20px 60px rgba(0, 0, 0, 0.5)',
            },
        },
    },
    plugins: [],
};
