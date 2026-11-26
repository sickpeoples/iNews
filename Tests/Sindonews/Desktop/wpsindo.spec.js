import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Desktop/induk";
import { Artikel } from "../../../Pages/SindoNews/Desktop/artikel";

test('Welcome Page', async ({ page }) => {
    const locator = new induk(page);

    locator.siapkanJaringan();
    locator.bukaHalaman();

    await expect(locator.Header).toBeVisible();
    await expect(locator.Scope).toBeVisible();
    await expect(locator.Headline).toBeVisible();
});

test('Headline', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    locator.siapkanJaringan();
    locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const Judul = await artikel.namaJudulDinamic(locatorheadline, artikel.JudulH, 0);
    const Thumbnail = await artikel.namaThumbnailDatasrc(locatorheadline, artikel.ThumbnailH, 0);
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);

    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${Thumbnail}`);

    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(Thumbnail);

    console.log(`Judul dan Thumbnail Cocok`);
});

test('Berita Terkini', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    locator.siapkanJaringan();
    locator.bukaHalaman();

    const Berita = locator.Berita;
    await expect(Berita).toBeVisible();

    const Judul = await artikel.namaJudulDinamic(Berita, artikel.JudulB, 0);
    const Thumbnail = Berita.locator(artikel.ThumbnailB).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(Berita, artikel.ThumbnailB, 0);

    console.log(`Nama Judul : ${Judul} dan Nama Thumbnail : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(NamaThumbnail);

    console.log(`Judul dan Thumbnail Cocok`);
});

test('Footer', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect(locator.Footer).toBeVisible();
    await expect.soft(locator.LogoSindo).toHaveScreenshot('logo-sindo.png');
    await expect.soft(locator.Sitemap).toHaveScreenshot('sitemap.png');
    await expect.soft(locator.LogoMNC).toHaveScreenshot('logo-mnc.png');
});