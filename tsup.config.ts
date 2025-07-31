import { defineConfig } from 'tsup'

export default defineConfig({
	entry: {
		index: 'src/index.ts',
		cli: 'src/cli.ts'
	},
	format: ['esm', 'cjs'],
	dts: true,
	clean: true,
	sourcemap: false,
	target: 'node16',
	outDir: 'dist',
	splitting: false,
	minify: false,
	external: ['node:fs', 'node:path', 'node:process'],
	esbuildOptions(options) {
		// Add shebang only to CLI file
		if (options.entryPoints && Array.isArray(options.entryPoints)) {
			const cliEntry = options.entryPoints.find(entry =>
				typeof entry === 'string' ? entry.includes('cli') :
				typeof entry === 'object' && entry.in?.includes('cli')
			)
			if (cliEntry) {
				options.banner = {
					js: '#!/usr/bin/env node'
				}
			}
		}
	}
})
