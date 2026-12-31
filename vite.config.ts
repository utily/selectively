/// <reference types="vitest/config" />
import { readFileSync } from "node:fs"
import { defineConfig } from "vite"

export default defineConfig({
	build: {
		target: "es2022",
		sourcemap: true,
		lib: {
			entry: "index.ts",
			formats: ["es", "cjs"],
			fileName: format => (format == "es" ? "mjs/index.js" : "cjs/index.cjs"),
		},
		rollupOptions: {
			// Bundle isly to resolve its extensionless imports along with ours.
			external: ["@cogneco/mend"],
			output: { banner: "/*!\n" + readFileSync("node_modules/isly/LICENSE", "utf8") + "\n*/" },
		},
	},
	test: {
		typecheck: { tsconfig: "./tsconfig.json" },
		coverage: { reporter: ["text", "json", "html"], provider: "istanbul" },
		globals: true,
		include: ["**/*.spec.[tj]s"],
		testTimeout: 20000,
		isolate: false,
		exclude: ["node_modules", "dist", "test-worker"],
		server: { deps: { inline: ["isly"] } },
	},
})
