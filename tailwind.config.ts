import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF914D',
          blue: '#4DA6FF',
          beige: '#FFF6F0',
          red: '#FF4D4D',
          green: '#4DFF88',
          purple: '#8B5CF6',
          teal: '#14B8A6',
          ink: '#1E293B'
        },
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
        ui: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        'xl': '0.75rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 8px 24px rgba(2,6,23,.06)'
      },
    },
  },
  plugins: [],
};
export default config;
