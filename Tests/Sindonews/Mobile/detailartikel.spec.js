import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Mobile/induk";
import { Artikel } from "../../../Pages/SindoNews/Mobile/artikel";

test('Detail Artikel', async ({ page }) => {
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
    await Thumbnail.click();
    await expect(artikel.DetailJudul).toBeVisible();

    const LinkArtikel = page.url();
    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect.soft(locator.Logo).toHaveScreenshot('Logo-Sindonews-Detail.png');
    await expect.soft(locator.DetailSearch).toHaveScreenshot('Button-Search-Detail.png');
    await expect.soft(locator.Burger).toHaveScreenshot('Burger-Detail.png');

    await expect(artikel.DetailJudul).toContainText(Judul.trim());
    await expect(DetailThumbnail).toEqual(NamaThumbnail);

    const TotalParagraf = await artikel.TotalParagraf();
    await expect(TotalParagraf).toBeGreaterThan(4);

    const TotalLinkParagraf = await artikel.LinkParagraf.count();
    console.log(`Total ${TotalLinkParagraf}`);

    for (let i = 0; i < TotalLinkParagraf; i++) {
        const LinkParagraf = artikel.LinkParagraf.nth(i);
        await LinkParagraf.scrollIntoViewIfNeeded();

        const UrlParagraf = await artikel.UrlParagraf(i);
        const NamaParagraf = (await LinkParagraf.innerText()).trim();

        await LinkParagraf.click();
        await expect(page).toHaveURL(UrlParagraf);

        const BreadCrumb = locator.BreadCrumb;

        await expect(BreadCrumb).toBeVisible();
        await expect.soft(BreadCrumb).toContainText(NamaParagraf, { ignoreCase: true });

        await page.goto(LinkArtikel, { waitUntil: 'domcontentloaded' });
    }
});

test('Share', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const Thumbnail = Headline.locator(artikel.ThumbnailHead);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });
    await expect(artikel.Share).toBeVisible();

    await page.waitForFunction(() => Boolean(window.__sharethis__));
    await artikel.Share.scrollIntoViewIfNeeded();
    await expect(artikel.ShareWA).toHaveAttribute('data-url', /.+/);

    const urlArtikel = page.url();
    const pathArtikel = new URL(urlArtikel).pathname;

    await page.evaluate(() => {
        window.__capturedShareUrls = [];
        window.open = (url) => {
            const target = String(url || '');
            if (target && !target.includes('sharethis.com') && target !== 'about:blank') {
                window.__capturedShareUrls.push(target);
            }
            return { focus: () => {}, close: () => {}, closed: false };
        };
    });

    await page.route('**/*', async (route) => {
        const req = route.request();
        const reqUrl = req.url();

        if (
            req.isNavigationRequest() &&
            req.frame() === page.mainFrame() &&
            !reqUrl.includes('sindonews.com') &&
            !reqUrl.includes('sharethis.com')
        ) {
            await page.evaluate((u) => window.__capturedShareUrls.push(u), reqUrl);
            await route.abort();
            return;
        }
        await route.continue();
    });

    const sosmedList = [
        { btn: artikel.ShareWA, domain: /whatsapp\.com|wa\.me|whatsapp:\/\// },
        { btn: artikel.ShareFB, domain: /facebook\.com/ },
        { btn: artikel.ShareX, domain: /twitter\.com|x\.com/ },
        { btn: artikel.ShareLine, domain: /line\.me|line:\/\// }
    ];

    for (const sosmed of sosmedList) {
        await expect(sosmed.btn).toBeVisible();

        await page.evaluate(() => {
            window.__capturedShareUrls = [];
        });

        await sosmed.btn.locator('.social-share').click();

        await expect.poll(async () => {
            return await page.evaluate(() => window.__capturedShareUrls[0] || '');
        }, { timeout: 5000 }).not.toBe('');

        const shareUrl = await page.evaluate(() => window.__capturedShareUrls[0]);
        expect.soft(shareUrl).toMatch(sosmed.domain);

        let urlDecoded = shareUrl;
        try {
            while (urlDecoded !== decodeURIComponent(urlDecoded)) {
                urlDecoded = decodeURIComponent(urlDecoded);
            }
        } catch {}

        expect.soft(urlDecoded).toContain(pathArtikel);
    }  
});

test('Baca Juga', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const Thumbnail = Headline.locator(artikel.ThumbnailHead);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    await artikel.DetailDesc.scrollIntoViewIfNeeded();

    const BacaJugaCross = artikel.BacaJugaCross;
    const BacaJugaInternal = artikel.BacaJugaInternal;
    
    await Promise.race([
        BacaJugaCross.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
        BacaJugaInternal.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
    ]);

    if (await BacaJugaCross.first().isVisible()) {
        await test.step('Skenario A - CrossPortal', async () => {

        const TotalBacaJuga = await BacaJugaCross.count();

        for (let i = 0; i < TotalBacaJuga; i++) {
        await artikel.DetailDesc.scrollIntoViewIfNeeded();
        await expect(BacaJugaCross.nth(i)).toBeVisible({ timeout: 10000 });

        const LinkBacaJuga = await locator.Link(BacaJugaCross, i);
        const ThumbnailBacaJuga = await artikel.namaThumbnailDatasrc(BacaJugaCross, artikel.ThumbnailBacaJugaCross, 0);
        const JudulBacaJuga = await artikel.JudulBacaJugaCross.nth(i).innerText();

        await BacaJugaCross.nth(i).click();

        const DetailThumbnailBacaJuga = await artikel.namaDetailThumbnailMPIData();
        await expect(page).toHaveURL(LinkBacaJuga);
        await expect(DetailThumbnailBacaJuga).toEqual(ThumbnailBacaJuga);
        await expect(artikel.DetailJudulMPI).toHaveText(JudulBacaJuga);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
        });

    } else if (await BacaJugaInternal.first().isVisible()) {
    await test.step('Skenario B - Baca Juga Internal', async () => {
        await expect(BacaJugaInternal.first()).toBeVisible();
        await expect(artikel.JudulBacaJugaInternal.first()).toBeVisible();

        const LinkBacaJuga = await locator.Link(artikel.JudulBacaJugaInternal, 0);
        const Judul = await artikel.JudulBacaJugaInternal.first().innerText();

        await page.goto(LinkBacaJuga);

        await expect(page).toHaveURL(LinkBacaJuga);
        await expect(artikel.DetailJudul).toContainText(Judul.trim());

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
    
    const menu = locator.Burger;
    await menu.click();

    const kanal = locator.Kanal;
    await kanal.nth(1).click({ waitUntil: 'domcontentloaded' });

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

test('Tags', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const klikThumbnail = Headline.locator(artikel.ThumbnailHead);

    await klikThumbnail.click({ waitUntil: 'domcontentloaded' })

    const Tags = artikel.Tag;
    await expect(Tags.first()).toBeVisible();
    const TotalTags = await Tags.count();

    for(let i = 0; i < TotalTags; i++){
        const LinkTags = await Tags.nth(i).getAttribute('href')
        await Tags.nth(i).click({ waitUntil: 'domcontentloaded' });

        await expect(page).toHaveURL(LinkTags);

        await page.goBack({ waitUntil: 'domcontentloaded' });
    }
})

test('Berita Terkait', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const klikThumbnail = Headline.locator(artikel.ThumbnailHead);

    await klikThumbnail.click({ waitUntil: 'domcontentloaded' });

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

    const Headline = locator.Headline;
    await expect(Headline).toBeVisible();

    const klikThumbnail = Headline.locator(artikel.ThumbnailHead);

    await klikThumbnail.click({ waitUntil: 'domcontentloaded' });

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