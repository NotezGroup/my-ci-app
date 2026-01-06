import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	test: {
		globals: true,
		environment: 'jsdom', // <-- Detta fixar ditt "document is not defined" fel!
		setupFiles: './src/setupTests.js', // Vi fixar denna fil i nästa steg
	},
})
