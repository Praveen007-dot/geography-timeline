/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                earth: {
                    forest: '#22c55e',
                    ocean: '#3b82f6',
                    brown: '#a16207',
                    sand: '#d4a574',
                    moss: '#166534',
                },
                dark: {
                    primary: '#0f172a',
                    secondary: '#1e293b',
                    tertiary: '#334155',
                    card: '#1e293b',
                    border: '#475569',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                'display': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'heading': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
                'subheading': ['1.5rem', { lineHeight: '1.4' }],
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}
