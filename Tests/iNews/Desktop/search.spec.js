import { test, expect } from '@playwright/test';
import { iNews } from '../../../Pages/iNews/Desktop/iNews.js';
import { Artikel } from '../../../Pages/iNews/Desktop/artikel.js';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Fungsi Search @regression @search @deep', async ({ page }) => {
    await allure.severity(Severity.CRITICAL);
    const locator = new iNews(page);
    const artikel = new Artikel(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const nyari = 'Prabowo'

    await expect(locator.search).toBeVisible();
    await locator.search.fill(nyari);
    
    await locator.kliksearch.click();

    await page.waitForLoadState('domcontentloaded');

    await expect(locator.searchkey).toHaveText(nyari);
    
    const indukSearch = locator.hasilsearch;
    await expect(indukSearch).toBeVisible();

    const total = await indukSearch.locator(artikel.artikelsearch).count();
    console.log(`ada ${total} artikel`);
    expect(total, "Pencarian tidak menghasilkan artikel").toBeGreaterThan(0);
    
    for (let i = 0; i < total; i++) {
        const namajudul = await artikel.namaJudulDinamic(indukSearch, artikel.artikelsearch, i);
        console.log(`${i}/${total - 1} judul artikel : ${namajudul}`);
        
        expect(namajudul.toLowerCase()).toContain(nyari.toLowerCase());
    }
});

test('Detail Artikel Search @regression @search', async ({ page }) => {
    await allure.severity(Severity.CRITICAL);
    test.setTimeout(120000)
    const locator = new iNews(page);
    const artikel = new Artikel(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const nyari = 'Prabowo'
    await expect(locator.search).toBeVisible();
    await locator.search.fill(nyari);
    
    await locator.kliksearch.click();
    await page.waitForLoadState('domcontentloaded');

    const linkurl = page.url();

    const indukSearch = locator.hasilsearch;
    await expect(indukSearch).toBeVisible();

    const total = await indukSearch.locator(artikel.artikelsearch).count();
    console.log(`ada ${total} artikel`);
    
    //for (let i = 0; i < total; i++){
    //await page.goto(linkurl);

    const namajudul = await artikel.namaJudulDinamic(indukSearch, artikel.artikelsearch, 0);
    const namaFileGambar = await artikel.namaThumbnailDinamic(indukSearch, artikel.artikelsearch, 0);
    
    const klikartikel = await artikel.locatorJudulDinamic(indukSearch, artikel.artikelsearch, 0);
    await klikartikel.click();

    const namaFileGambarDetail = await artikel.namaDetailThumbnail();

    await expect(artikel.detailjudul).toHaveText(namajudul);
    const apakahGambarCocok = namaFileGambarDetail.includes(namaFileGambar) || namaFileGambar.includes(namaFileGambarDetail);
    expect(apakahGambarCocok).toBeTruthy();
    //} 
});