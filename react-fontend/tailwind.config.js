module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'rotate-y': 'rotateY 2s linear infinite',
                bounce: 'bounce 2s infinite',
            },
            keyframes: {
                rotateY: {
                    from: { transform: 'rotateY(0deg)' },
                    to: { transform: 'rotateY(360deg)' },
                },
            },
        },
    },
    plugins: [],
};