import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Mobile/induk";
import { Artikel } from "../../../Pages/SindoNews/Mobile/artikel";

test('Kanal', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const menu = locator.Burger;
    await menu.click();

    const kanal = locator.Kanal;
    await expect(kanal.first()).toBeVisible();

    const LinkKanal = await locator.Link(kanal, 1);
    const NamaKanal = await locator.NamaKanal(1);

    console.log(`Link Kanal : ${LinkKanal} dan Nama Kanal : ${NamaKanal}`);

    await kanal.nth(1).click({ waitUntil: 'domcontentloaded' });
    
    await expect(locator.Headline).toBeVisible();
    await expect(artikel.NamaKanal).toHaveText(NamaKanal);
    await expect(page).toHaveURL(LinkKanal);
});

test('Load More', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const menu = locator.Burger;
    await menu.click();

    const kanal = locator.Kanal;
    await expect(kanal.first()).toBeVisible();

    await kanal.nth(1).click({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000)

    const loadmore = locator.LoadMore;
    await expect(loadmore).toBeVisible();

    const linkload = await locator.Link(loadmore, 0);

    await loadmore.click();

    await expect(page).toHaveURL(linkload);
});

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const menu = locator.Burger;
    await menu.click();

    const kanal = locator.Kanal;
    await expect(kanal.first()).toBeVisible();

    await kanal.nth(1).click({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const Judul = await artikel.namaJudulDinamic(Headline, artikel.JudulHeadKanal, 0);
    const Thumbnail = Headline.locator(artikel.ThumbnailHead);
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Headline, artikel.ThumbnailHead, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toContainText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});