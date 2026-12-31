import { defineConfig } from "vitest/config";
import preact from '@preact/preset-vite';

export default defineConfig({
    plugins: [preact()],
    test: {
        environment: 'jsdom',
        pool: 'vmThreads',
        globals: true,
        setupFiles: ['@testing-library/jest-dom/vitest'],
        coverage: { provider: 'v8', reportsDirectory: 'TestResults', reporter: ['lcovonly', "text"] },
        reporters: ['json', 'default'],
        outputFile: 'TestResults/test-results.json'
    },
});