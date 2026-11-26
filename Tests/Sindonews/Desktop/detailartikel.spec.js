import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Desktop/induk";
import { Artikel } from "../../../Pages/SindoNews/Desktop/artikel";

test('Detail Artikel', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);
    
    await locator.siapkanJaringan();
    await locator.bukaHalaman();
    
    const locatorheadline = locator.Headlinetengah;
    const Judul = await artikel.namaJudulDinamic(locatorheadline, artikel.JudulH, 0);
    const Thumbnail = await artikel.namaThumbnailDinamic(locatorheadline, artikel.ThumbnailH, 0);
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);

    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${Thumbnail}`);

    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    await expect.soft(locator.Header).toHaveScreenshot('Header-Detail-Artikel.png');

    const LinkArtikel = page.url();

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailThumbnail).toBeVisible();
    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(Thumbnail);

    console.log(`Judul dan Thumbnail Cocok`);

    const TotalParagraf = await artikel.TotalParagraf();
    await expect(TotalParagraf).toBeGreaterThan(4);

    const TotalLinkParagraf = await artikel.LinkParagraf.count();

    for(let i = 0; i < TotalLinkParagraf; i++){
        const UrlParagraf = await artikel.UrlParagraf(i);
        const LinkParagraf = artikel.LinkParagraf.nth(i);
        const NamaParagraf = await LinkParagraf.innerText();

        await LinkParagraf.click({ waitUntil: 'domcontentloaded' });

        await expect(locator.BreadCrumb).toBeVisible();

        await expect(page).toHaveURL(UrlParagraf);
        await expect.soft(locator.BreadCrumb).toContainText(NamaParagraf, { ignoreCase: true });

        await page.goto(LinkArtikel);
    }
});

test('Icon Share', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page)

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);
    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    await expect(artikel.Share).toBeVisible();

    await page.waitForFunction(() => Boolean(window.__sharethis__));

    const urlArtikel = page.url();
    const pathArtikel = new URL(urlArtikel).pathname;

    const sosmedList = [
        { btn: artikel.ShareWA, domain: /whatsapp\.com|wa\.me/ },
        { btn: artikel.ShareFB, domain: /facebook\.com/ },
        { btn: artikel.ShareX, domain: /twitter\.com|x\.com/ },
        { btn: artikel.ShareLine, domain: /line\.me/ }
    ];

    for (const sosmed of sosmedList) {
        let popup;

        await expect(async () => {
        [popup] = await Promise.all([
            page.waitForEvent('popup', { timeout: 5000 }),
            sosmed.btn.click()
        ]);
        }).toPass({ timeout: 10000 });

        await expect.soft(popup).toHaveURL(sosmed.domain);

        let urlDecoded = popup.url();
        try {
        while (urlDecoded !== decodeURIComponent(urlDecoded)) {
            urlDecoded = decodeURIComponent(urlDecoded);
        }
        } catch {}

        expect.soft(urlDecoded).toContain(pathArtikel);

        await popup.close();
    }

    // 4. Share Email & Copy Link
    await expect.soft(artikel.ShareEmail).toHaveAttribute('data-url', new RegExp(pathArtikel));
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await artikel.ShareLink.click();
    const hasilCopy = await page.evaluate(() => navigator.clipboard.readText());
    expect.soft(hasilCopy).toContain(pathArtikel);
});

test('Baca Juga', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);
    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    await artikel.DetailDesc.scrollIntoViewIfNeeded();

    const BacaJugaCross = artikel.BacaJugaCross;
    const BacaJugaInternal = artikel.BacaJugaInternal;

    if (await BacaJugaCross.first().isVisible()) {
        await test.step('Skenario A - CrossPortal', async () => {

        const TotalBacaJuga = await BacaJugaCross.count();

        for (let i = 0; i < TotalBacaJuga; i++) {
        await artikel.DetailDesc.scrollIntoViewIfNeeded();
        await expect(BacaJugaCross.nth(i)).toBeVisible({ timeout: 10000 });

        const LinkBacaJuga = await artikel.LinkBacaJuga(i);
        const ThumbnailBacaJuga = await artikel.namaThumbnailDinamic(LinkBacaJuga, artikel.ThumbnailBacaJugaCross, 0);
        const JudulBacaJuga = await artikel.JudulBacaJugaCross.nth(i).innerText();

        await BacaJugaCross.nth(i).click();

        const DetailThumbnailBacaJuga = await artikel.namaDetailThumbnailMPI();
        await expect(page).toHaveURL(LinkBacaJuga);
        await expect(DetailThumbnailBacaJuga).toEqual(ThumbnailBacaJuga);
        await expect(artikel.DetailJudulMPI).toHaveText(JudulBacaJuga);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
        });

    } else if (await BacaJugaInternal.first().isVisible()) {
        await test.step('Skenario B - Baca Juga Internal', async () => {

            await expect(BacaJugaInternal.first()).toBeVisible();

            await expect(artikel.JudulBacaJugaInternal).toBeVisible();
            const LinkBacaJuga = await artikel.LinkBacaJuga(artikel.JudulBacaJugaInternal, 0);
            const Judul = await artikel.JudulBacaJugaInternal.innerText();

            await page.goto(LinkBacaJuga);
            
            await expect(page).toHaveURL(LinkBacaJuga);
            await expect(artikel.DetailJudul).toContainText(Judul);
            
            await page.goBack({ waitUntil: 'domcontentloaded' });
        });

    } else {
        throw new Error('Jenis konten widget tidak dikenali');
    }
});

test('Pagination', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();
    
    const Kanal = locator.Kanal.nth(1);
    await expect(Kanal).toBeVisible();
    await Kanal.click({ waitUntil : 'domcontentloaded' })

    const LocatorArtikel = locator.ArtikelKanal;
    await expect(LocatorArtikel.first()).toBeVisible();

    const TotalArtikel = await LocatorArtikel.count();

    let Pagination = false;

    for (let i = 0; i < TotalArtikel; i++) {

    const klikartikel = await LocatorArtikel.nth(i);
    const linkartikel = await klikartikel.getAttribute('href');

    await klikartikel.click();
    await page.waitForLoadState('domcontentloaded');

    const jumlahPagination = await artikel.Pagination.count();

    if (jumlahPagination > 0) {
        console.log(`Pagination DITEMUKAN pada artikel: ${linkartikel}`);

        Pagination = true;

        const urlHalamanSatu = page.url();

        // Ambil tombol halaman 2
        const tombolHalamanDua = artikel.locatorHalaman(2);

        await expect(tombolHalamanDua).toBeVisible();
        await expect(tombolHalamanDua).toBeEnabled();

        // Klik halaman 2
        await tombolHalamanDua.click();
        await page.waitForLoadState('domcontentloaded');

        // Validasi navigasi
        await expect(page).not.toHaveURL(urlHalamanSatu);

        console.log(`Halaman 1: ${urlHalamanSatu}`);
        console.log(`Halaman 2: ${page.url()}`);
        console.log('Pagination mobile berhasil');

        break;

    } else {
        console.log('Tidak ada pagination. Kembali ke daftar artikel...');

        await page.goBack({ waitUntil: 'domcontentloaded' });

        await expect(LocatorArtikel.first()).toBeVisible();

        console.log('URL setelah kembali:', page.url());
        console.log('Jumlah artikel:', await LocatorArtikel.count());
    }
}

expect(Pagination, 'Tidak ditemukan artikel dengan pagination').toBe(true);
});

test('Verify Tags', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);
    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    const Tags = artikel.Tag;
    await expect(Tags.first()).toBeVisible();
    const TotalTags = await Tags.count();

    for(let i = 0; i < TotalTags; i++){
        const LinkTags = await Tags.nth(i).getAttribute('href')
        await Tags.nth(i).click({ waitUntil: 'domcontentloaded' });

        await expect(page).toHaveURL(LinkTags);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
});

test('Berita Terkait', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);
    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    const BeritaTerkait = artikel.BeritaT.first();
    await expect(BeritaTerkait).toBeVisible();

    const Thumbnail = BeritaTerkait.locator(artikel.ThumbnailT).first();
    const Judul = await artikel.namaJudulDinamic(BeritaTerkait, artikel.JudulT, 0);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(BeritaTerkait, artikel.ThumbnailT, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click();

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailThumbnail).toBeVisible();
    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(NamaThumbnail);

    console.log(`Judul dan Thumbnail Cocok`);
});

test('Berita Terkini', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const locatorheadline = locator.Headlinetengah;
    const klikthumbnail = locatorheadline.locator(artikel.ThumbnailH);
    await klikthumbnail.click({ waitUntil: 'domcontentloaded' });

    const BeritaTerkini = artikel.BeritaTerkini.first();
    await expect(BeritaTerkini).toBeVisible();

    const Thumbnail = BeritaTerkini.locator(artikel.ThumbnailTerkini).first();
    const Judul = await artikel.namaJudulDinamic(BeritaTerkini, artikel.JudulTerkini, 0);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(BeritaTerkini, artikel.ThumbnailTerkini, 0);

    console.log(`Judul : ${Judul} dan Thumbnail : ${NamaThumbnail}`);
    await Thumbnail.click();

    const thumbnailD = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailThumbnail).toBeVisible();
    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(thumbnailD).toEqual(NamaThumbnail);

    console.log(`Judul dan Thumbnail Cocok`);
});