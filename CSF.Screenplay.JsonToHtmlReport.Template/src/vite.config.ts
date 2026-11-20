import { resolve } from "node:path";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import preact from '@preact/preset-vite';

export default defineConfig({
    plugins: [viteSingleFile(), preact()],
    build: {
        assetsInlineLimit: 1000000,
        rolldownOptions: {
            input: { main: resolve(import.meta.dirname, 'template.html'), }
        },
        outDir: 'output'
    },
    resolve: {
        alias: {
            components: 'components',
            scss: 'scss',
            svg: 'svg',
            ts: 'ts'
        }
    }
})