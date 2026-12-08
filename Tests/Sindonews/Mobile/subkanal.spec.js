import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Mobile/induk";
import { Artikel } from "../../../Pages/SindoNews/Mobile/artikel";

test('Sub Kanal', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const menu = locator.Burger;
    await menu.click();

    const kanal = locator.Kanal;
    await expect(kanal.first()).toBeVisible();

    await kanal.nth(1).click({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);

    const subkanal = locator.Subkanal;
    await expect(subkanal.first()).toBeVisible();

    const listsubkanal = locator.ListSubkanal;
    const linksubkanal = await locator.Link(listsubkanal, 1);

    console.log(`link sub ${linksubkanal}`);
    await listsubkanal.nth(1).click();
    await expect(page).toHaveURL(linksubkanal);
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
    await page.waitForTimeout(3000);

    const subkanal = locator.Subkanal;
    await expect(subkanal.first()).toBeVisible();

    const listsubkanal = locator.ListSubkanal;
    const linksubkanal = await locator.Link(listsubkanal, 1);

    console.log(`link sub ${linksubkanal}`);
    await listsubkanal.nth(1).click();
    await expect(page).toHaveURL(linksubkanal);

    const loadmore = locator.LoadMore.nth(0);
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

    const subkanal = locator.Subkanal;
    await expect(subkanal.first()).toBeVisible();

    const listsubkanal = locator.ListSubkanal;
    const linksubkanal = await locator.Link(listsubkanal, 1);

    console.log(`link sub ${linksubkanal}`);
    await listsubkanal.nth(1).click();
    await expect(page).toHaveURL(linksubkanal);

    const Headline = locator.HeadlineSubKanal;
    await expect(Headline).toBeVisible();

    const Judul = await artikel.namaJudulDinamic(Headline, artikel.JudulHeadSubKanal, 0);
    const Thumbnail = Headline.locator(artikel.ThumbnailHead);
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Headline, artikel.ThumbnailHead, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toContainText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});