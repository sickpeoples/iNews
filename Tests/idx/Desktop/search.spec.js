import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Verify Search', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const cari = 'Prabowo';
    const search = locator.InputSearch;
    const submit = locator.Submit;

    await expect(search).toBeVisible();

    await search.fill(cari);
    await submit.click();

    await expect(locator.HasilSearch).toContainText(cari, {ignoreCase: true});
});

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const cari = 'Prabowo';
    const search = locator.InputSearch;
    const submit = locator.Submit;

    await expect(search).toBeVisible();

    await search.fill(cari);
    await submit.click();

    const listartikel = artikel.ArtikelSearch;
    const judul = await artikel.namaJudulDinamic(listartikel, artikel.JudulSearch, 0);
    const thumbnail = await listartikel.locator(artikel.ThumbnailSearch).first();
    const namathumbnail = await artikel.namaThumbnailDinamic(listartikel, artikel.ThumbnailSearch, 0);

    await expect(thumbnail).toBeVisible();
    await thumbnail.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});