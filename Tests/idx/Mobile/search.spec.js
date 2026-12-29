import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import { Artikel } from "../../../Pages/idx/Mobile/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Verify Search', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await locator.Burger.click();
    const isi = 'Prabowo';
    const search = locator.Search;
    await search.fill(isi);
    await search.press('Enter');

    const hasil = locator.HasilSearch;
    await expect(hasil).toContainText(isi, {ignoreCase: true});
});

test('Artikel Search', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await locator.Burger.click();
    const isi = 'Prabowo';
    const search = locator.Search;
    await search.fill(isi);
    await search.press('Enter');

    const Judul = artikel.JudulSearch.first();
    await expect(Judul).toContainText(isi, {ignoreCase: true});
});