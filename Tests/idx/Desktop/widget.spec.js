import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Verify Widget', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.Running).toBeVisible();
    await expect.soft(locator.Market).toBeVisible();
    await expect.soft(locator.PBU).toBeVisible();
    await expect.soft(locator.BreakingNews).toBeVisible();
    await expect.soft(locator.Headline).toBeVisible();
    await expect.soft(locator.BeritaTerbaru.first()).toBeVisible();
    await expect.soft(locator.Ecotainment).toBeVisible();
    await expect.soft(locator.Special).toBeVisible();
    await expect.soft(locator.Inspirator).toBeVisible();
    await expect.soft(locator.Editor).toBeVisible();
    await expect.soft(locator.MarketNews).toBeVisible();
    await expect.soft(locator.Foto).toBeVisible();
}); 

test('Running Stock', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Stock = locator.Running;
    const StockAwal = locator.CekStyle(Stock);
    
    await expect(Stock).toBeVisible();
    await page.waitForTimeout(1000);

    const StockAkhir = locator.CekStyle(Stock);

    await expect(StockAkhir).not.toBe(StockAwal);
});

test('Market', async ({ page }) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();
    
    const Market = locator.Market;
    const PagiKanan = locator.PagiKanan;
    const ListMarket = locator.ListMarket;

    await expect(Market).toBeVisible();
    await PagiKanan.click();
    await ListMarket.nth(2).click();

    await expect(locator.DetailStock.first()).toBeVisible();
    await expect(page).toHaveURL('/market-data');
});

test('Populer', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Populer = locator.PBU;
    const ListArtikel = Populer.locator(artikel.ListArtikelPBU);
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulPBU, 0)
    const KlikJudul = ListArtikel.locator(artikel.JudulPBU).first();

    await expect(Populer).toBeVisible();

    await KlikJudul.click();

    await expect(artikel.DetailJudul).toHaveText(Judul);
});

test('Berita Utama', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const PBU = locator.PBU;
    const BeritaUtama = locator.BeritaUtama;

    const KlikBeritaUtama = locator.KlikBeritaUtama;
    await KlikBeritaUtama.click();

    const ListArtikel = BeritaUtama.locator(artikel.ListArtikelPBU);
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulPBU, 0)
    const KlikJudul = ListArtikel.locator(artikel.JudulPBU).first();

    console.log(`Judul ${Judul}`);

    await expect(PBU).toBeVisible();

    await KlikJudul.click();

    await expect(artikel.DetailJudul).toHaveText(Judul);
});

//BREAKING NEWS

test('Headline', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = artikel.Headline;
    const NamaJudul = await artikel.namaJudulDinamic(Headline, artikel.JudulKanal, 0);
    const Judul = Headline.locator(artikel.JudulKanal).first();
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Headline, artikel.ThumbnailKanal, 0);

    console.log(`Nama Judul : ${NamaJudul} dan Nama Thumbnail ${NamaThumbnail}`);

    await Judul.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(NamaJudul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Berita Terbaru', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const ListArtikel = locator.BeritaTerbaru;
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulBeritaTerbaru, 0);
    const Thumbnail = await ListArtikel.locator(artikel.ThumbnailBeritaTerbaru).first();
    const NamaThumbnail = await artikel.namaThumbnailDinamic(ListArtikel, artikel.ThumbnailBeritaTerbaru, 0);

    await Thumbnail.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Ecotainment', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Ecotainment = locator.Ecotainment;
    await expect(Ecotainment).toBeVisible();
    await expect(locator.CekEco).toHaveAttribute('style', /transform/);

    // Pakai await & tanpa .nth(0) karena CekEco sudah spesifik ke inner wrapper
    const EcoAwal = await locator.CekStyle(locator.CekEco);

    // Tunggu autoplay bergeser supaya pengambilan teks & klik dapat jeda ~5 detik penuh
    await expect(locator.CekEco).not.toHaveAttribute('style', EcoAwal, { timeout: 7000 });

    // Gunakan .first() & index 0 karena ListArtikelEco sudah mengarah ke slide aktif
    const ListEco = Ecotainment.locator(artikel.ListArtikelEco).first();
    const Judul = await artikel.namaJudulDinamic(ListEco, artikel.JudulEco, 0);
    const NamaThumbnail = await artikel.namaThumbnailsrc(ListEco, artikel.ThumbnailEco, 0);

    // Klik tag <a> slide langsung agar tidak terhalang overlay foreground.png
    await ListEco.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Special', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const SpecialProgram = locator.Special;
    const VideoFrame = locator.Video;
    const Judul = await artikel.namaJudulDinamic(VideoFrame, artikel.JudulVideo, 0);
    const KlikJudul = await VideoFrame.locator(artikel.JudulVideo);
    
    await expect(SpecialProgram).toBeVisible();
    console.log(`Judulnya adalah : ${Judul}`);

    await KlikJudul.click();

    await expect(artikel.DetailJudul).toContainText(Judul, {ignorecase: true});
});

test('Inspirator', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Inspirator = locator.Inspirator;
    const ListArtikel = Inspirator.locator(artikel.ListArtikelInspirator);
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulInspirator, 0);
    const Thumbnail = await ListArtikel.locator(artikel.ThumbnailInspirator).nth(0);
    const NamaThumbnail = await artikel.namaThumbnailDinamic(ListArtikel, artikel.ThumbnailInspirator, 0);

    await expect(Inspirator).toBeVisible();

    await Thumbnail.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Editor', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Editor = locator.Editor;
    const ListArtikel = Editor.locator(artikel.ListArtikelInspirator);
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulInspirator, 0);
    const Thumbnail = await ListArtikel.locator(artikel.ThumbnailInspirator).nth(0);
    const NamaThumbnail = await artikel.namaThumbnailDinamic(ListArtikel, artikel.ThumbnailInspirator, 0);

    await expect(Editor).toBeVisible();

    await Thumbnail.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Market News', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const MarketNews = locator.MarketNews;
    const ListArtikel = MarketNews.locator(artikel.ListArtikelMarket);
    const Judul = await artikel.namaJudulDinamic(ListArtikel, artikel.JudulMN, 0);
    const Thumbnail = await ListArtikel.locator(artikel.ThumbnailMN).nth(0);
    const NamaThumbnail = await artikel.namaThumbnailDinamic(ListArtikel, artikel.ThumbnailMN, 0);

    await expect(MarketNews).toBeVisible();

    await Thumbnail.click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Foto', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Foto = locator.Foto;
    const Judul = await artikel.namaJudulDinamic(Foto, artikel.JudulFoto, 0);
    const Thumbnail = await Foto.locator(artikel.ThumbnailFoto).nth(0);
    const NamaThumbnail = await artikel.namaThumbnailOrigin(Foto, artikel.ThumbnailFoto, 0);

    await expect(Foto).toBeVisible();

    await Thumbnail.click();

    const DetailThumbnail = await artikel.namaDetailThumbnailFoto();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});