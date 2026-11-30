// projects/inews.js
import { devices } from '@playwright/test';

const ENV = process.env.ENV || 'production';
const baseURL = ENV === 'staging'
    ? 'https://beta.inews.co.id'
    : 'https://www.inews.id';

export default [
    {
        name: 'iNews Desktop',
        testMatch: '/iNews/Desktop/*.spec.js',
        use: { ...devices['Desktop Chrome'], channel: 'chromium', baseURL }
    },
    {
        name: 'iNews Android',
        testMatch: '/iNews/Mobile/*.spec.js',
        use: { ...devices['Pixel 5'], baseURL }
    },
    {
        name: 'iNews iPhone',
        testMatch: '/iNews/Mobile/*.spec.js',
        use: { ...devices['iPhone 12'], baseURL }
    }
];