import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Mobile/induk.js';
import { Artikel } from "../../../Pages/idx/Mobile/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Verify Widget', async ({ page }) =>{
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.MarketWatch).toBeVisible();
    await expect.soft(locator.BreakingNews).toBeVisible();
    await expect.soft(locator.BeritaTerkini).toBeVisible();
    await expect.soft(locator.Headline).toBeVisible();
    await expect.soft(locator.PBU).toBeVisible();
    await expect.soft(locator.Inspirator).toBeVisible();
    await expect.soft(locator.SpecialProgram).toBeVisible();
    await expect.soft(locator.Ecotainment).toBeVisible();
    await expect.soft(locator.Foto).toBeVisible();
    await expect.soft(locator.Editor).toBeVisible();
});

test('Breaking News', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();
});

test('Berita Terkini', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const terkini = locator.BeritaTerkini;
    const listartikel = terkini.locator(artikel.ListArtikelTerkini);
    const thumbnail = listartikel.locator(artikel.ThumbnailTerkini).first();
    const judul = await artikel.namaJudulDinamic(listartikel, artikel.JudulTerkini, 0);
    const namathumbnail = await artikel.namaThumbnailsrc(listartikel, artikel.ThumbnailTerkini, 0);

    await thumbnail.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});

test('Headline', async ({ page }) => {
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
});

test('Populer', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const PBU = locator.PBU;
    const populer = PBU.locator(artikel.Populer);
    const artikelpopuler = populer.locator(artikel.ArtikelPBU);
    const judul = artikelpopuler.locator(artikel.JudulPBU).first();
    const namajudul = await artikel.namaJudulDinamic(artikelpopuler, artikel.JudulPBU, 0);

    await judul.click();

    await expect(artikel.DetailJudul).toHaveText(namajudul);
});

test('Berita Utama', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const PBU = locator.PBU;
    await locator.BeritaUtama.click();

    const BeritaUtama = PBU.locator(artikel.BeritaUtama);
    const artikelpbu = BeritaUtama.locator(artikel.ArtikelPBU);
    const judul = artikelpbu.locator(artikel.JudulPBU).first();
    const namajudul = await artikel.namaJudulDinamic(artikelpbu, artikel.JudulPBU, 0);

    await judul.click();

    await expect(artikel.DetailJudul).toHaveText(namajudul);
});

test('Inspirator', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const inspirator = locator.Inspirator;
    const listartikel = inspirator.locator(artikel.ListArtikelInspirator);
    const thumbnail = listartikel.locator(artikel.ThumbnailInspirator).first();
    const judul = await artikel.namaJudulDinamic(listartikel, artikel.JudulInspirator, 0);
    const namathumbnail = await artikel.namaThumbnailsrc(listartikel, artikel.ThumbnailInspirator, 0);

    await thumbnail.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});

test('Special Program', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const special = locator.SpecialProgram;
    const judul = special.locator(artikel.JudulSpecial);
    const namajudul = await artikel.namaJudulDinamic(special, artikel.JudulSpecial, 0);

    await judul.click();

    await expect(artikel.DetailJudul).toHaveText(namajudul);
});

test('Ecotainment', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Ecotainment = locator.Ecotainment;
    await expect(Ecotainment).toBeVisible();
    await expect(locator.CekEco).toHaveAttribute('style', /transform/);

    // Simpan posisi style awal swiper-wrapper (translate3d)
    const EcoAwal = await locator.CekStyle(locator.CekEco);

    // Tunggu slide otomatis bergeser ke artikel berikutnya
    await expect(locator.CekEco).not.toHaveAttribute('style', EcoAwal, { timeout: 7000 });

    // Ambil slide aktif (gunakan .first() agar aman dari error strict mode)
    const ListEco = Ecotainment.locator(artikel.ListArtikelEcotainment).first();
    const Judul = await artikel.namaJudulDinamic(ListEco, artikel.JudulEco, 0);
    const NamaThumbnail = await artikel.namaThumbnailsrc(ListEco, artikel.ThumbnailEco, 0);

    // Klik teks judul yang sudah dibungkus tag <a> agar pasti pindah halaman
    await ListEco.locator(artikel.JudulEco).click();

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Foto @smoke', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();
    
    const foto = locator.Foto;
    const judul = foto.locator(artikel.JudulFoto).first();
    const namajudul = await artikel.namaJudulDinamic(foto, artikel.JudulFoto, 0);
    const thumbnail = await artikel.namaThumbnailsrc(foto, artikel.ThumbnailFoto, 0);

    await judul.click();

    const detailthumbnail = await artikel.namaDetailThumbnailFoto();
    await expect(artikel.DetailJudul).toHaveText(namajudul);
    await expect(detailthumbnail).toEqual(thumbnail);
});

test('Editor', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Editor = locator.Editor;
    const listartikel = Editor.locator(artikel.ListArtikelEditor);
    const thumbnail = listartikel.locator(artikel.ThumbnailEditor).first();
    const judul = await artikel.namaJudulDinamic(listartikel, artikel.JudulEditor, 0);
    const namathumbnail = await artikel.namaThumbnailsrc(listartikel, artikel.ThumbnailEditor, 0);

    await thumbnail.click();

    const detailthumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(judul);
    await expect(detailthumbnail).toEqual(namathumbnail);
});