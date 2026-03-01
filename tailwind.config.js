/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#00f2ff',
                    glow: 'rgba(0, 242, 255, 0.5)',
                },
                secondary: {
                    DEFAULT: '#7000ff',
                    glow: 'rgba(112, 0, 255, 0.5)',
                },
                dark: {
                    bg: '#020617',
                    card: 'rgba(15, 23, 42, 0.6)',
                }
            },
            backgroundImage: {
                'accent-gradient': 'linear-gradient(135deg, #00f2ff, #7000ff)',
            },
            backdropBlur: {
                glass: '12px',
            }
        },
    },
    plugins: [],
}
