import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Desktop/induk";
import { Artikel } from "../../../Pages/SindoNews/Desktop/artikel";

test('Kanal', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Kanal = locator.Kanal.nth(1);
    const LinkKanal = await locator.linkkanal(1);

    await Kanal.click({ waitUntil : 'domcontentloaded' })

    await expect(locator.JudulKanal).toBeVisible();
    await expect(page).toHaveURL(LinkKanal);
});

test('Load More', async ({ page }) => {
    const locator = new induk(page);
    
    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Kanal = locator.Kanal.nth(1);

    await Kanal.click({ waitUntil : 'domcontentloaded' })

    await expect(locator.JudulKanal).toBeVisible();

    const LoadMore = locator.LoadMore;
    const LinkLoadMore = await locator.linkloadmore();

    await LoadMore.click({ waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(LinkLoadMore);
});

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();
    
    const Kanal = locator.Kanal.nth(1);
    await expect(Kanal).toBeVisible();
    await Kanal.click({ waitUntil : 'domcontentloaded' })

    const LocatorArtikel = locator.ArtikelKanal;
    const Judul = await artikel.namaJudulDinamic(LocatorArtikel, artikel.JudulArtikelKanal, 0);
    const Thumbnail = LocatorArtikel.locator(artikel.ThumbnailArtikelKanal).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(LocatorArtikel, artikel.ThumbnailArtikelKanal, 0);

    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbnail}`)

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});