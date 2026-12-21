import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Welcome Page', async ({ page }) => {
    const locator = new induk(page);
    
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const sosmed = locator.HeaderMedsos;
    const app = locator.HeaderApp;
    const gateway = locator.HeaderApp;
    const search = locator.Search;
    const login = locator.Login;
    const logo = locator.LogoIDX;
    const Headline = locator.Headline;
    const BeritaTerbaru = locator.BeritaTerbaru.first();
    const Breaking = locator.BreakingNews;

    await expect.soft(sosmed).toBeVisible();
    await expect.soft(app).toBeVisible();
    await expect.soft(search).toBeVisible();
    await expect.soft(login).toBeVisible();
    await expect.soft(logo).toBeVisible();
    await expect.soft(Headline).toBeVisible();
    await expect.soft(BeritaTerbaru).toBeVisible();
    await expect.soft(Breaking).toBeVisible();

    await gateway.hover();
    await expect(locator.ListHeaderApp.first()).toBeVisible();    
});

test('validasi tanggal dan waktu market', async ({ page }) => {
    const locator = new induk(page);
    
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const webTime = await locator.getMarketDateTime();
    const systemTime = new Date(); // Langsung ambil waktu sistem di testcase

    const selisihMenit = (systemTime - webTime) / (1000 * 60);
    const infoWaktu = `Web: ${webTime.toLocaleString('id-ID')} | Sistem: ${systemTime.toLocaleString('id-ID')} | Selisih: ${selisihMenit.toFixed(2)} menit`;

    expect(selisihMenit, infoWaktu).toBeGreaterThanOrEqual(-1);
    expect(selisihMenit, infoWaktu).toBeLessThanOrEqual(10);
});

test('Footer', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const AppGateway = locator.FooterApp;
    const Sosmed = locator.FooterSosmed;
    const Logo = locator.FooterLogo;
    
    await expect(AppGateway).toBeVisible();
    await expect(Sosmed).toBeVisible();
    await expect(Logo).toBeVisible();
});