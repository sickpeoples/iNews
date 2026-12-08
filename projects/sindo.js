// projects/sindonews.js
import { devices } from '@playwright/test';
const ENV = process.env.ENV || 'production';
const baseURL = ENV === 'staging'
    ? 'https://www-beta.sin.do' // sesuaikan dengan URL staging SINDOnews
    : 'https://www.sindonews.com';
export default [
    {
        name: 'SindoNews Desktop',
        testMatch: '/Sindonews/Desktop/*.spec.js',
        use: { ...devices['Desktop Chrome'], channel: 'chromium', baseURL }
    },
    {
        name: 'SindoNews Android',
        testMatch: '/Sindonews/Mobile/*.spec.js',
        use: { ...devices['Pixel 5'], baseURL }
    },
    {
        name: 'SindoNews Iphone',
        testMatch: '/Sindonews/Mobile/*.spec.js',
        use: { ...devices['iPhone 12'], baseURL }
    }
];