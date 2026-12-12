/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    // inlines design/ad.css first, so tailwind sees its @layer base and @layer components
    "postcss-import": {},
    tailwindcss: {},
  },
};

export default config;
