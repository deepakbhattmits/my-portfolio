import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class", // 👈 MUST BE EXPLICITLY SET TO "class"
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['PT Sans', 'sans-serif'],
                body: ['DM Sans', 'sans-serif'],
            },
            colors: {
                accent: '#FF6B2B',
                'accent-light': '#FF8F5C',
            },
        },
    },
    plugins: [],
};
export default config;
