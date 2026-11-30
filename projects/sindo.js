// projects/sindonews.js
import { devices } from '@playwright/test';
const ENV = process.env.ENV || 'production';
const baseURL = ENV === 'staging'
    ? 'https://staging.sindonews.com' // sesuaikan dengan URL staging SINDOnews
    : 'https://www.sindonews.com';
export default [
    {
        name: 'SindoNews Desktop',
        testMatch: '/Sindonews/Desktop/*.spec.js',
        use: { ...devices['Desktop Chrome'], channel: 'chromium', baseURL }
    }
];