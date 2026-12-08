import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Mobile/induk";
import { Artikel } from "../../../Pages/SindoNews/Mobile/artikel";

test('Search', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const isi = 'Prabowo';
    const search = locator.Search;
    const input = locator.Input;
    const submit = locator.Submit;

    await expect(search).toBeVisible();
    await search.click();
    await input.fill(isi);
    await submit.click();

    const HasilSearch = locator.HasilSearch;
    await expect(HasilSearch).toBeVisible();
    await expect(HasilSearch).toContainText(isi);
});

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const isi = 'Prabowo';
    const search = locator.Search;
    const input = locator.Input;
    const submit = locator.Submit;

    await expect(search).toBeVisible();
    await search.click();
    await input.fill(isi);
    await submit.click();

    const HasilSearch = locator.HasilSearch;
    await expect(HasilSearch).toBeVisible();
    await expect(HasilSearch).toContainText(isi);

    const ArtikelSearch = artikel.ArtikelSearch;

    const Thumbnail = ArtikelSearch.locator(artikel.ThumbnailS).first();
    const Judul = await artikel.namaJudulDinamic(ArtikelSearch, artikel.JudulS, 0);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelSearch, artikel.ThumbnailS, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click();

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailThumbnail).toBeVisible();
    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(NamaThumbnail);

    console.log(`Judul dan Thumbnail Cocok`);
});