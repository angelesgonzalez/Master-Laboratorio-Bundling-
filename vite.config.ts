import { defineConfig } from "vite";
import checker from "vite-plugin-checker";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
	plugins: [checker({ typescript: true })],
	build: {
		rollupOptions: {
			plugins: [
				visualizer({
					open: true,
					gzipSize: true,
					brotliSize: true,
				}),
			],
		},
	},
});
