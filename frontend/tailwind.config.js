/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-primary': '#059669', // Emerald Green
                'brand-secondary': '#64748b', // Slate Gray
                'brand-dashboard': '#f1f5f9', // Light slate background
            },
            borderRadius: {
                '4xl': '32px', // Bo góc cực lớn 32px
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
            }
        },
    },
    plugins: [],
}
