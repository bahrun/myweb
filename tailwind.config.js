/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './plugins/**/*.{js,ts}',
        './nuxt.config.{js,ts}',
        './app.vue',
    ],
    theme: {
        fontFamily: {
            sans: ['"Open Sans"', 'sans-serif'],
            cursive: ['"Great Vibes"', 'cursive'],
        },
        extend: {
            colors: {
                'smkth-yellow': '#FFA200',
                'smkth-blue-dark': '#112A42',
                'smkth-blue-light': '#25A4DD',
                'smkth-blue': '#004674',
            },
            keyframes: {
                'lazy-hide': {
                    '80%': { opacity: 1 },
                    '100%': { opacity: 0 },
                },
            },
            animation: {
                'lazy-hide': 'lazy-hide 6s ease-in-out',
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
        require('@tailwindcss/forms'),
        require('tailwindcss-animation-delay'),
        // ...
    ],
};
