import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Header', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.HeaderDownload).toHaveScreenshot('Header-Download.png');
    await expect.soft(locator.HeaderLive).toHaveScreenshot('Header-Live.png');
    await expect.soft(locator.HeaderLogo).toHaveScreenshot('Header-Logo.png');
});

test('validasi tanggal dan waktu market', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect(locator.MarketLastUpdated).toBeVisible();

    const webTime = await locator.getMarketDateTime();
    const systemTime = new Date();

    const selisihMenit = (systemTime - webTime) / (1000 * 60);
    const infoWaktu = `Web: ${webTime.toLocaleString('id-ID')} | Sistem: ${systemTime.toLocaleString('id-ID')} | Selisih: ${selisihMenit.toFixed(2)} menit`;

    expect(selisihMenit, infoWaktu).toBeGreaterThanOrEqual(-1);
    expect(selisihMenit, infoWaktu).toBeLessThanOrEqual(10);
});

test('Running Market', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const running = locator.RunningMarket;

    await expect(running).toBeVisible();

    const gambarAwal = await running.screenshot();
    await page.waitForTimeout(1500);
    const gambarAkhir = await running.screenshot();

    expect(gambarAkhir.equals(gambarAwal)).toBe(false);
})

test('Footer', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.FooterLogo).toHaveScreenshot('Footer-Logo.png');
    await expect.soft(locator.FooterComprof).toHaveScreenshot('Footer-Comprof.png');
    await expect.soft(locator.FooterMedsos).toHaveScreenshot('Footer-Medsos.png');
    await expect.soft(locator.FooterNetwork).toHaveScreenshot('Footer-Network.png');
    await expect.soft(locator.FooterStore).toHaveScreenshot('Footer-Store.png');
    await expect.soft(locator.FooterText).toHaveScreenshot('Footer-Text.png');
    await expect.soft(locator.FooterSponsor).toHaveScreenshot('Footer-Sponsor.png');
});