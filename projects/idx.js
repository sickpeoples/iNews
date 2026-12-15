// projects/idx.js
import { devices } from '@playwright/test';
const ENV = process.env.ENV || 'production';
const baseURL = ENV === 'staging'
    ? '//' // sesuaikan dengan URL staging idx
    : 'https://www.idxchannel.com/';
export default [
    {
        name: 'IDX Desktop',
        testMatch: '/idx/Desktop/*.spec.js',
        use: { ...devices['Desktop Chrome'], channel: 'chromium', baseURL }
    },
    {
        name: 'IDX Android',
        testMatch: '/idx/Mobile/*.spec.js',
        use: { ...devices['Pixel 5'], baseURL }
    },
    {
        name: 'IDX Iphone',
        testMatch: '/idx/Mobile/*.spec.js',
        use: { ...devices['iPhone 12'], baseURL }
    }
];