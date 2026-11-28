/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            gridTemplateColumns: {
                'auto': 'repeat(auto-fit, minmax(200px, 1fr))'
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                courier: ["Courier Prime", "monospace"]
            },
            colors: {
                primary: '#F5DB01',
                secondary: '#C2B227',
                darkTheme: '#18181B',
                darkHover: '#27272A',
                fieldBorder: '#71717A',
                buttonHover: '#E6CD00',
                lightAccent: '#6B6200'
            },
            boxShadow: {
                'soft': '0 8px 24px rgb(24 24 27 / 0.08)',
            },
            animation: {
                spin_slow: 'spin 6s linear infinite'
            },
        },
    },
    darkMode: 'selector',
    plugins: [],
}
