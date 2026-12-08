import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Mobile/induk";
import { Artikel } from "../../../Pages/SindoNews/Mobile/artikel";

test('Welcome Page', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect(locator.Header).toBeVisible();
    await expect(locator.Scope).toBeVisible();
    await expect(locator.Headline).toBeVisible();

    await expect(locator.Logo).toHaveScreenshot('Logo-Sindonews.png');
    await expect(locator.Search).toHaveScreenshot('Button-Search.png');
    await expect(locator.Burger).toHaveScreenshot('Burger.png');
});

test('Headline', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const Judul = await artikel.namaJudulDinamic(Headline, artikel.JudulHead, 0);
    const Thumbnail = Headline.locator(artikel.ThumbnailHead);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(Headline, artikel.ThumbnailHead, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toContainText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Berita Terkini', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const ArtikelBT = locator.ArtikelBT.first();
    await expect(ArtikelBT).toBeVisible();
    
    const Judul = await artikel.namaJudulDinamic(ArtikelBT, artikel.JudulBT, 0);
    const Thumbnail = ArtikelBT.locator(artikel.ThumbnailBT);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelBT, artikel.ThumbnailBT, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toContainText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Footer', async ({ page }) =>{
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect(locator.Footer).toBeVisible();
     
    if (await locator.Iklan.isVisible()) {

        await locator.Iklan.click();
    }
    
    await expect(locator.LinkFooter).toHaveScreenshot('Link-Footer.png');
    await expect(locator.LogoFooter).toHaveScreenshot('Logo-Footer.png');
    await expect(locator.JudulFooter).toHaveScreenshot('Judul-Footer.png');
    await expect(locator.SocialFooter).toHaveScreenshot('Social-Footer.png');
    await expect(locator.DownloadFooter).toHaveScreenshot('Download-Footer.png');
});