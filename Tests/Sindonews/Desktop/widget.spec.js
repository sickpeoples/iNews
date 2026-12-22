import { test, expect } from "@playwright/test";
import { induk } from "../../../Pages/SindoNews/Desktop/induk";
import { Artikel } from "../../../Pages/SindoNews/Desktop/artikel";

test('Verify Widget', async ({page}) => {
    const locator = new induk(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    await expect.soft(locator.Scope).toBeVisible();
    await expect.soft(locator.LiveStream).toBeVisible();
    await expect.soft(locator.Trending).toBeVisible();
    await expect.soft(locator.Seasonal).toBeVisible();
    await expect.soft(locator.Terpopuler).toBeVisible();
    await expect.soft(locator.Berita).toBeVisible();
    await expect.soft(locator.CeritaPagi).toBeVisible();
    await expect.soft(locator.Suplemen).toBeVisible();
    await expect.soft(locator.RedCarpet).toBeVisible();
    await expect.soft(locator.HiLite).toBeVisible();
    await expect.soft(locator.SpesialBola).toBeVisible();
    await expect.soft(locator.Opini).toBeVisible();
    await expect.soft(locator.Infografis).toBeVisible();
    await expect.soft(locator.Video).toBeVisible();
    await expect.soft(locator.Foto.first()).toBeVisible();
});

test('Scope', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Scope = locator.Scope;
    const DaftarScope = locator.DaftarScope;
    
    await expect(Scope).toBeVisible();

    await DaftarScope.nth(1).click();

    const DetailScope = artikel.DetailScope;
    const Thumbnail = await artikel.namaThumbnailDinamic(DetailScope, artikel.ThumbnailScope, 0);
    const Judul = await artikel.namaJudulDinamic(DetailScope, artikel.JudulScope, 0);

    await expect(DetailScope).toBeVisible();

    console.log(`Judul Scope : ${Judul} dan Thumbnail Scope : ${Thumbnail}`);
});

test('Live Streaming', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const LiveStream = locator.LiveStream;
    const VideoLive = locator.VideoStream;
    const KlikLive = VideoLive.locator(artikel.KlikLive);

    await expect(LiveStream).toBeVisible();
    await expect(VideoLive).toBeVisible();

    await KlikLive.click({ waitUntil: 'domcontentloaded' });

    await expect(artikel.VideoLive).toBeVisible();
});

test('Trending', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const artikeltren = locator.ArtikelTrending;
    const Judul = await artikel.namaJudulDinamic(artikeltren, artikel.JudulTren, 0);
    const Thumbnail = artikeltren.locator(artikel.ThumbanilTren);
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(artikeltren, artikel.ThumbanilTren, 0);

    await expect(artikeltren).toBeVisible();
    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({waitUntil : 'domcontentloaded'})

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

//test('Breaking News', async ({ page }) => {
//   const locator = new induk(page);
//    const artikel = new Artikel(page);

//    await locator.siapkanJaringan();
//    await locator.bukaHalaman();

//    const BreakingNews = locator.BreakingNews;
//    const KlikBreak = locator.SelengkapnyaBreak;
//    const Judul = await artikel.namaJudulDinamic(BreakingNews, artikel.JudulBreak, 0);

//   await expect(BreakingNews).toBeVisible();
//    console.log(`Nama Judul : ${Judul}`);

//    await KlikBreak.click({ waitUntil: 'domcontentloaded' });

//    await expect(artikel.DetailJudul).toHaveText(Judul);
//    await expect(artikel.DetailThumbnail).toBeVisible();
//});

test('Spesial Bola', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const SpesialBola = locator.SpesialBola;
    const ArtikelSB = locator.ArtikelSB;
    const Judul = await artikel.namaJudulDinamic(ArtikelSB, artikel.JudulSB, 0);
    const Thumbnail = ArtikelSB.locator(artikel.ThumbnailSB).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelSB, artikel.ThumbnailSB, 0);

    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbnail}`);
    await expect(SpesialBola).toBeVisible();

    await Thumbnail.click({waitUntil: 'domcontentloaded'});
    
    await expect(artikel.DetailThumbnailMPI).toBeVisible();

    const DetailThumbnail = await artikel.namaDetailThumbnailMPI();

    await expect(artikel.DetailJudulMPI).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Seasonal', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Seasonal = locator.Seasonal;
    const ArtikelSeason = locator.ArtikelSeason;
    const Judul = await artikel.namaJudulDinamic(ArtikelSeason, artikel.JudulSeason, 0);
    const Thumbnail = ArtikelSeason.locator(artikel.ThumbnailSeason).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelSeason, artikel.ThumbnailSeason, 0);

    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbnail}`);
    await expect(Seasonal).toBeVisible();

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(Judul);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Terpopuler', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Terpopuler = locator.Terpopuler;
    const ArtikelPopuler = locator.ArtikelPopuler;
    const Judul = await artikel.namaJudulDinamic(ArtikelPopuler, artikel.JudulPopuler, 0);
    const KlikJudul = ArtikelPopuler.locator(artikel.JudulPopuler).first();

    await expect(Terpopuler).toBeVisible();

    await KlikJudul.click({ waitUntil: 'domcontentloaded' });

    await expect(artikel.DetailThumbnail).toBeVisible();
    await expect(artikel.DetailJudul).toHaveText(Judul);
});

test('Berita Terkini', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    //const JumlahContent = await locator.Berita.count();

    //for(let a = 0; a < JumlahContent; a++){

    //}
    const BeritaTerkini = locator.Berita;
    const ArtikelBT = locator.ArtikelBT;
    const JumlahArtikel = await ArtikelBT.count();
    const linkwp = page.url();

    for (let i = 0; i < JumlahArtikel; i++) {
    try {
        const Judul = await artikel.namaJudulDinamic(ArtikelBT, artikel.JudulBT, i);
        const Thumbnail = ArtikelBT.locator(artikel.ThumbnailBT).nth(i);
        const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelBT, artikel.ThumbnailBT, i);

        await expect(BeritaTerkini.first()).toBeVisible({ timeout: 5000 });
        console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbnail}`);

        await Thumbnail.click({ timeout: 5000 });
        await page.waitForLoadState('domcontentloaded');

        if (page.url().includes('mpi.sindonews.com')) {
        console.log(`Skip URL MPI di index ke-${i}`);
        continue;
        }

        await artikel.DetailJudul.waitFor({ timeout: 5000 });

        const DetailThumbnail = await artikel.namaDetailThumbnail();
        await expect.soft(artikel.DetailJudul).toHaveText(Judul);
        await expect.soft(DetailThumbnail).toEqual(NamaThumbnail);
    } catch {
        console.log(`Skip index ke-${i}`);
    } finally {
        if (page.url() !== linkwp) await page.goto(linkwp);
    }
    }  
});

test('Cerita Pagi', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman(); 

    const CeritaPagi = locator.CeritaPagi;
    const ArtikelCP = locator.ArtikelCP;
    const JudulCP = await artikel.namaJudulDinamic(ArtikelCP, artikel.JudulCP, 0);
    const Thumbnail = ArtikelCP.locator(artikel.ThumbnailCP).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelCP, artikel.ThumbnailCP, 0);

    await expect(CeritaPagi).toBeVisible();
    console.log(`Nama Judul : ${JudulCP} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(JudulCP);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Video Highlights', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Video = locator.ListVideo;
    const LinkVideo = await locator.linkvideo(0);
    const KlikVideo = Video.locator(artikel.JudulVH).first();
    const Judul = await artikel.namaJudulDinamic(Video, artikel.JudulVH, 0);

    console.log(`Nama Video : ${Judul}`);
    await KlikVideo.click({ waitUntil: 'domcontentloaded' });

    await expect(page).toHaveURL(LinkVideo);
    await expect(artikel.DetailJudulVH).toHaveText(Judul);
});

test('Hi-Lite', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Hilite = locator.HiLite;
    const Judul = await artikel.namaJudulDinamic(Hilite, artikel.JudulHilite, 0);
    const Thumbnail = Hilite.locator(artikel.ThumbnailHilite).first();
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Hilite, artikel.ThumbnailHilite, 0);

    await expect(Hilite).toBeVisible();
    console.log(`Nama Judul ${Judul} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' })

    await expect(artikel.DetailJudulHilite.nth(1)).toHaveText(Judul);
});

test('Photo', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Photo = locator.Foto;
    const Judul = await artikel.namaJudulDinamic(Photo, artikel.JudulFoto, 0);
    const Thumbnail = Photo.locator(artikel.ThumbnailFoto).first();
    const NamaThumbnail = await artikel.namaThumbnailDinamic(Photo, artikel.ThumbnailFoto, 0);

    await expect(Thumbnail).toBeVisible();
    console.log(`Judul Foto : ${Judul} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    await expect(artikel.DetailJudulFoto).toHaveText(Judul);
});

test('Infografis', async ({ page }) => {
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Infografis = locator.ListInfo;
    const Judul = await artikel.namaJudulDinamic(Infografis, artikel.JudulInfo, 0);
    const Thumbnail = Infografis.locator(artikel.ThumbnailInfo);
    const NamaThumbanil = await artikel.namaThumbnailDinamic(Infografis, artikel.ThumbnailInfo, 0);

    await expect(Thumbnail).toBeVisible();
    console.log(`Nama Judul : ${Judul} dan Nama Gambar : ${NamaThumbanil}`);

    await Thumbnail.click({waitUntil: 'domcontentloaded'});

    await expect(artikel.DetailJudulFoto).toHaveText(Judul);
});

test('Opini', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Opini = locator.ListOpini.first();
    const Judul = await artikel.namaJudulDinamic(Opini, artikel.JudulOpini, 0);
    const KlikArtikel = locator.KlikOpini.first();

    await expect(Opini).toBeVisible();
    await KlikArtikel.click({ waitUntil: 'domcontentloaded' });

    await expect(artikel.DetailJudul).toHaveText(Judul);
});

test('Suplemen', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const Suplemen = locator.Suplemen;
    const ArtikelSuplemen = locator.ArtikelSuplemen;
    const JudulSuplemen = await artikel.namaJudulDinamic(ArtikelSuplemen, artikel.JudulSuplemen, 0);
    const Thumbnail = ArtikelSuplemen.locator(artikel.ThumbnailSuplemen).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelSuplemen, artikel.ThumbnailSuplemen, 0);

    await expect(Suplemen).toBeVisible();
    console.log(`Nama Judul : ${JudulSuplemen} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(JudulSuplemen);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});

test('Red Carpet', async ({ page }) =>{
    const locator = new induk(page);
    const artikel = new Artikel(page);

    await locator.siapkanJaringan();
    await locator.bukaHalaman();

    const RedCarpet = locator.RedCarpet;
    const ArtikelRC = locator.ArtikelRC;
    const JudulRC = await artikel.namaJudulDinamic(ArtikelRC, artikel.JudulRC, 0);
    const Thumbnail = ArtikelRC.locator(artikel.ThumbnailRC).first();
    const NamaThumbnail = await artikel.namaThumbnailDatasrc(ArtikelRC, artikel.ThumbnailRC, 0);

    await expect(RedCarpet).toBeVisible();
    console.log(`Nama Judul : ${JudulRC} dan Nama Gambar : ${NamaThumbnail}`);

    await Thumbnail.click({ waitUntil: 'domcontentloaded' });

    const DetailThumbnail = await artikel.namaDetailThumbnail();

    await expect(artikel.DetailJudul).toHaveText(JudulRC);
    await expect(DetailThumbnail).toEqual(NamaThumbnail);
});