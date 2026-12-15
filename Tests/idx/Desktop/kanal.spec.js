import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Kanal', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const kanal = locator.Kanal;
    const listkanal = locator.ListKanal.nth(2);

    const linkkanal = await locator.AmbilLink(listkanal);
    console.log(`Ambil Link : ${linkkanal}`);

    await expect(kanal).toBeVisible();

    await listkanal.click();

    await expect(page).toHaveURL(linkkanal);
    await expect(locator.JudulKanal).toBeVisible();
});

test('Headline', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const kanal = locator.Kanal;
    const listkanal = locator.ListKanal.nth(2);

    await listkanal.click();

    const Headline = locator.HeadlineKanal;
    const NamaJudul = await artikel.namaJudulDinamic(Headline, artikel.JudulKanal, 0);
    const Judul = Headline.locator(artikel.JudulKanal).first();
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Headline, artikel.ThumbnailKanal, 0);

    console.log(`Nama Judul : ${NamaJudul} dan Nama Thumbnail ${NamaThumbnail}`);

    await Judul.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(NamaJudul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});