import { defineConfig, devices } from '@playwright/test';

const PORTAL = process.env.PORTAL || 'iNews';
const ENV = process.env.ENV || 'production';

const portalEnvironments = {
    iNews: {
        staging: 'https://beta.inews.co.id',
        production: 'https://www.inews.id'
    },
    Sindonews: {
        staging: '/',
        production: 'https://www.sindonews.com'
    },
    Okezone: {
        staging: '/',
        production: 'https://www.okezone.com'
    },
    IDXChannel: {
        staging: '/',
        production: 'https://www.idxchannel.com'
    }
};

const BASE_URL = portalEnvironments[PORTAL]?.[ENV];

if (!BASE_URL) {
    throw new Error(`PORTAL="${PORTAL}" dan ENV="${ENV}" tidak ditemukan.`);
}

export default defineConfig({
    testDir: `./Tests/`,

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
        baseURL: BASE_URL,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    },

    projects: [
        {
            name: 'iNews Desktop',
            testMatch: 'Tests/iNews/Desktop/*.spec.js',
            use: { ...devices['Desktop Chrome'], channel: 'chromium' }
        },
                {
            name: 'iNews Android',
            testMatch: 'Tests/iNews/Mobile/*.spec.js',
            use: { ...devices['Pixel 5'] }
        },
        {
            name: 'iNews iPhone',
            testMatch: 'Tests/iNews/Mobile/*.spec.js',
            use: { ...devices['iPhone 12'] }
        },
        {
            name: 'SindoNews Desktop',
            testMatch: 'Tests/Sindonews/Desktop/*.spec.js',
            use: { ...devices['Desktop Chrome'], channel: 'chromium' }
        },
    ]
});