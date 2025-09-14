/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				'brand-gold': '#C5A572',
				'brand-blue': '#3B82F6',
				'brand-yellow': '#EAB308',
			},
		},
	},
	plugins: [],
}
