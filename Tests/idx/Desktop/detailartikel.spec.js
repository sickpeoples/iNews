import { test, expect } from "@playwright/test";
import { induk } from '../../../Pages/idx/Desktop/induk.js';
import { Artikel } from "../../../Pages/idx/Desktop/artikel.js";
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';

test('Detail Artikel', async ({ page }) => {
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

    const IsiArtikel = artikel.IsiArtikel;
    const Paragraf = await artikel.Paragraf.count();

    await expect(IsiArtikel).toBeVisible();
    await expect(Paragraf).toBeGreaterThan(2);

    const UrlArtikel = page.url();
    const TotalLinkParagraf = await artikel.LinkParagraf.count();

    console.log(`Ada ${TotalLinkParagraf} Kata yang harus dicek`);

    for (let i = 0; i < TotalLinkParagraf; i++){
    
    const LinkParagraf = artikel.LinkParagraf.nth(i);
    const NamaParagraf = await LinkParagraf.innerText();
    const ValidasiLink = await artikel.AmbilLink(LinkParagraf);

    await LinkParagraf.click();

    await expect(locator.HasilSearch).toContainText(NamaParagraf, {ignoreCase : true});
    await expect(page).toHaveURL(ValidasiLink);

    await page.goto(UrlArtikel);
    };
});

test('Verify Share', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Headline = artikel.Headline;
    const Judul = Headline.locator(artikel.JudulKanal).first();

    await Judul.click();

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
            !reqUrl.includes('idxchannel.com') &&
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
    };
});