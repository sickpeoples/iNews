import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Verify Widget', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.Running).toBeVisible();
    await expect.soft(locator.Market).toBeVisible();
    await expect.soft(locator.PBU).toBeVisible();
    await expect.soft(locator.BreakingNews).toBeVisible();
    await expect.soft(locator.Headline).toBeVisible();
    await expect.soft(locator.BeritaTerbaru.first()).toBeVisible();
    await expect.soft(locator.Ecotainment).toBeVisible();
    await expect.soft(locator.Special).toBeVisible();
    await expect.soft(locator.Inspirator).toBeVisible();
    await expect.soft(locator.Editor).toBeVisible();
    await expect.soft(locator.MarketNews).toBeVisible();
    await expect.soft(locator.Foto).toBeVisible();
});