// playwright.config.js
import { defineConfig } from '@playwright/test';
import projects from './projects/index.js';

export default defineConfig({
    testDir: './Tests/',

    timeout: 120000,
    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['line'],
        ['html', {
            open: 'never',
            outputFolder: 'playwright-report'
        }],
        ['allure-playwright', {
            resultsDir: 'allure-results'
        }]
    ],

    use: {
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    },

    projects
});