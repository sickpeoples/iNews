import { test, expect } from '@playwright/test';
import { iNews } from '../../../Pages/iNews/Desktop/iNews.js';
import { Artikel } from '../../../Pages/iNews/Desktop/artikel.js';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Welcome Page @regression @home @visual', async ({ page }) => {
test.setTimeout(120000);
await allure.severity(Severity.NORMAL);
    const locator = new iNews(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect(locator.header).toBeVisible({ waitUntil: 'domcontentloaded' });
    await expect(locator.header).toHaveScreenshot('Header-WP.png');
    await expect(locator.headline).toBeVisible();
    await expect(locator.latestnews).toBeVisible();
});

test('Headline @regression @home @deep', async ({ page }) => {
test.setTimeout(120000);
await allure.severity(Severity.CRITICAL);
    const locator = new iNews(page);
    const artikel = new Artikel(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.headline;
    await expect(headline).toBeVisible();

    const linkurl = page.url();
    
    const totalartikel = await headline.locator(artikel.artikel).count();
    console.log(`Total Artikel Headline : ${totalartikel}`);
    
    for (let i = 0; i < totalartikel; i++){
    await page.goto(linkurl);
    const namajudul = await artikel.namaJudulDinamic(headline, artikel.artikel, i);
    const namagambar = await artikel.namaThumbnailDinamic(headline, artikel.artikel, i);
    console.log(`${namajudul}, ${namagambar}`);

    const klikartikel = await artikel.locatorThumbnailDinamic(headline, artikel.artikel, i);
    await klikartikel.click();

    const namagambardetail = await artikel.namaDetailThumbnail();

    await expect(artikel.detailjudul).toHaveText(namajudul);
    await expect(namagambardetail).toContain(namagambar);
    }
});

test('Latest News @regression @home', async ({ page }) => {
    await allure.severity(Severity.CRITICAL);
    const locator = new iNews(page);
    const artikel = new Artikel(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const latest = locator.latestnews;
    await expect(latest).toBeVisible();

    //const linkurl = page.url();
    const totalartikel = await latest.locator(artikel.artikel).count();
    console.log(`Total Artikel : ${totalartikel}`);

    //for (let i = 0; i < totalartikel; i++){

    //await page.goto(linkurl);
    
    const namajudul = await artikel.namaJudulDinamic(latest, artikel.artikel, 0);
    const namagambar = await artikel.namaThumbnailDinamic(latest, artikel.artikel, 0);

    const klikartikel = await artikel.locatorThumbnailDinamic(latest, artikel.artikel, 0);
    await klikartikel.click();

    const namagambardetail = await artikel.namaDetailThumbnail();

    await expect(artikel.detailjudul).toHaveText(namajudul);
    expect(namagambardetail).toContain(namagambar);

    //}
});

test('Footer @regression @home @visual', async ({ page }) => {
    await allure.severity(Severity.MINOR);
    const locator = new iNews(page);
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await locator.footer.scrollIntoViewIfNeeded();
    await expect(locator.footer).toBeVisible({ waitUntil: 'domcontentloaded' });

    if (await page.locator('.stickyAds-wp').isVisible()) {
        await page.locator('#closeAds').click();
    }

    const closeYTnews = page.locator('#YTnewsClose');

    if (await closeYTnews.isVisible()) {
        await closeYTnews.click();
    } else {
        console.log('Pop-up tidak muncul');
    }

    await expect(locator.footer).toHaveScreenshot('WelcomePage-Footer.png');
});