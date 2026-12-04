const labelsClasses = ['indigo', 'gray', 'green', 'blue', 'red', 'purple', 'orange']

module.exports = {
    darkMode: 'class',
    content: [
        './docs/**/*.{html,js,vue,ts,md}',
        './docs/.vitepress/**/*.{html,js,vue,ts,md}',
    ],
    // Dynamic label classes need to be safelisted so Tailwind does not tree-shake them
    safelist: [
        ...labelsClasses.map((lbl) => `bg-${lbl}-500`),
        ...labelsClasses.map((lbl) => `bg-${lbl}-200`),
        ...labelsClasses.map((lbl) => `text-${lbl}-400`),
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Roboto', 'sans-serif'],
            },
            gridTemplateColumns: {
                '1/5': '1fr 5fr',
            },
        }
    }
};