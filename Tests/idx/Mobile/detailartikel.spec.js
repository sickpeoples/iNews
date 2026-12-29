import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import { Artikel } from "../../../Pages/idx/Mobile/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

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

    const jumlahparagraf = await artikel.Paragraf.count();
    await expect(jumlahparagraf).toBeGreaterThanOrEqual(4);

    const jumlahlink = await artikel.LinkParagraf.count();
    const linkartikel = page.url();

    for(let i = 0; i < jumlahlink; i++){
        const linkparagraf = artikel.LinkParagraf.nth(i);
        const ambillink = await artikel.AmbilLink(artikel.LinkParagraf.nth(i));
        await linkparagraf.click();

        await expect(page).toHaveURL(ambillink);

        await page.goto(linkartikel);
    }
});

test('Verify Share', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.Headline;
    const listartikel = headline.locator(artikel.ArtikelHeadline);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);

    await thumbnail.click();

    // Tunggu halaman artikel tampil dulu sebelum mengambil linknya
    await expect(artikel.shareFb).toBeVisible();
    const linkArtikel = page.url().split('?')[0];
    console.log('Link artikel:', linkArtikel);

    const daftarShare = [
        { nama: 'Facebook', tombol: artikel.shareFb, domain: /facebook\.com/i },
        { nama: 'Twitter/X', tombol: artikel.shareTwitter, domain: /twitter\.com|x\.com/i },
        //{ nama: 'WhatsApp', tombol: artikel.shareWa, domain: /whatsapp\.com|wa\.me/i },
        { nama: 'LINE', tombol: artikel.shareLine, domain: /line\.me/i },
    ];

    for (const item of daftarShare) {
        await expect(item.tombol).toBeVisible();
        console.log('Klik tombol:', item.nama);

        // Timeout 5 detik agar langsung ketahuan popup gagal muncul atau klik tertahan
        const [popup] = await Promise.all([
        page.waitForEvent('popup', { timeout: 5000 }),
        item.tombol.click({ timeout: 5000 }),
        ]);

        await expect(popup).not.toHaveURL('about:blank', { timeout: 10000 });

        let urlPopup = popup.url();

        // Decode berulang sampai bersih (maks 5x) karena redirect LINE bisa ter-encode 3 lapis lebih
        for (let i = 0; i < 5; i++) {
        try {
            const decoded = decodeURIComponent(urlPopup);
            if (decoded === urlPopup) break;
            urlPopup = decoded;
        } catch {
            break;
        }
        }

        console.log(item.nama, '->', urlPopup);

        // Cek 1: domain popup sesuai platform
        expect(urlPopup, `Domain ${item.nama} tidak sesuai`).toMatch(item.domain);

        // Cek 2: link artikel ikut terkirim di dalam URL popup
        expect(urlPopup, `Link artikel tidak ada di popup ${item.nama}`).toContain(linkArtikel);

        await popup.close();
    }
});

test('Pagination', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.Headline;
    const listartikel = headline.locator(artikel.ArtikelHeadline);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);

    await thumbnail.click();

    const pagination = artikel.Pagination.first();
    await expect(pagination).toBeVisible();
    const linkawal = page.url();

    await pagination.click();
    await expect(page).not.toHaveURL(linkawal);
});

test('Baca Juga',async ({ page}) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.Headline;
    const listartikel = headline.locator(artikel.ArtikelHeadline);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);

    await thumbnail.click();

    const linkartikel = page.url();
    
    const bacajuga = artikel.BacaJuga;
    const jumlahbacajuga = await bacajuga.count();

    for(let i = 0; i < jumlahbacajuga; i++){
        const judul = await artikel.namaJudulDinamic(bacajuga, artikel.JudulBJ, i);
        const namathumbnail = await artikel.namaThumbnailDinamic(bacajuga, artikel.ThumbnailBJ, i);
        const thumbnail = await bacajuga.locator(artikel.ThumbnailBJ).nth(i);

        await thumbnail.click();

        const detailthumbnail = await artikel.namaDetailThumbnail();

        await expect(artikel.DetailJudul).toHaveText(judul);
        await expect(detailthumbnail).toEqual(namathumbnail);

        await page.goto(linkartikel);
    }
});

test('Tags', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.Headline;
    const listartikel = headline.locator(artikel.ArtikelHeadline);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);

    await thumbnail.click();

    const linkartikel = page.url();

    const tags = artikel.Tags;
    await expect(tags.first()).toBeVisible();

    const jumlahtags = await tags.count();

    for(let i = 0; i < jumlahtags; i++){
        const linktags = await artikel.AmbilLink(tags.nth(i));
        await tags.nth(i).click();

        await expect(page).toHaveURL(linktags);

        await page.goto(linkartikel);
    }
});

test('Berita Terkait', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const headline = locator.Headline;
    const listartikel = headline.locator(artikel.ArtikelHeadline);
    const thumbnail = listartikel.locator(artikel.ThumbnailHeadline);

    await thumbnail.click();

    const beritaterkait = locator.BeritaTerkait;
    const listartikelbt = beritaterkait.locator(artikel.ListArtikelTerkait);
    const judul = await artikel.namaJudulDinamic(listartikelbt, artikel.JudulTerkait, 0);
    const klikartikel = listartikelbt.locator(artikel.JudulTerkait).first();
    const namathumbnail = await artikel.namaThumbnailsrc(listartikelbt, artikel.ThumbnailTerkait, 0);

    console.log(`Judul : ${judul} dan Thumbnail : ${namathumbnail}`);

    await klikartikel.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});