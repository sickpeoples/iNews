import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import { Artikel } from "../../../Pages/idx/Mobile/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Kanal', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const kanal = locator.Kanal;
    await expect(kanal).toBeVisible();

    const listkanal = locator.ListKanal;
    const jumlahkanal = await listkanal.count();

    console.log(`Jumlah kanal ${jumlahkanal}`);

    for(let i = 0; i < jumlahkanal; i++){
        const ambillink = await artikel.AmbilLink(listkanal.nth(i));
        await listkanal.nth(i).click();
        await expect(page).toHaveURL(ambillink);
    }
});

test('Artikel Kanal', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const kanal = locator.Kanal;
    await expect(kanal).toBeVisible();

    const listkanal = locator.ListKanal;
    await listkanal.nth(1).click();

    const headline = locator.Headline;
    await expect(headline).toBeVisible();

    const listartikel = headline.locator(artikel.ArtikelHeadline);
    await expect(listartikel).toBeVisible();

    const judul = await artikel.namaJudulDinamic(listartikel, artikel.JudulHeadline, 0);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);
    const namathumbnail = await artikel.namaThumbnailsrc(listartikel, artikel.ThumbnailHeadline, 0);

    console.log(`Judul : ${judul} dan Thumbnail : ${namathumbnail}`);

    await thumbnail.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});