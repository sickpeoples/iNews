import { text } from "node:stream/consumers";

export class Artikel{
    constructor(page){
    //Header
        //Kanal
        this.JudulArtikelKanal = '.title-article.news-title';
        this.ThumbnailArtikelKanal = '.img-article img';
    
    //Body
        //Headline
        this.JudulH = '.hl-title';
        this.ThumbnailH = '.img-headline img';

        //Berita Terkini
        this.JudulB = '.title-article.news-title';
        this.ThumbnailB = '.img-article a img';

        //Trending
        this.JudulTren = '.title-article-trending';
        this.ThumbanilTren = '.img-head-trending img';

        //Breaking News
        this.JudulBreak = '.title-breaking';

        //Spesial Bola
        this.JudulSB = '.title-article.news-title';
        this.ThumbnailSB = '.img-article a img';

        //Seasonal
        this.ThumbnailSeason = '.img-article-seasonal img';
        this.JudulSeason = '.title-article-seasonal';

        //Terpopuler
        this.JudulPopuler = '.title-terpopuler h3 a';

        //Berita Terkini
        this.ThumbnailBT = '.img-article a img';
        this.JudulBT = '.title-article.news-title';

        //Cerita Pagi
        this.ThumbnailCP = '.img-article-suplemen img';
        this.JudulCP = '.title-article-suplemen';

        //Video Highlight
        this.JudulVH = '.title-video';
        this.DetailJudulVH = page.locator('.detail-title');

        //Hi-Lite
        this.ThumbnailHilite = '.img-artikel-hilite.initial img';
        this.JudulHilite = '.title-artikel-hilite';
        this.DetailJudulHilite = page.locator('.title');
        this.DetailThumbnailHilite = page.locator('.img-artikel img');

        //Photo
        this.JudulFoto = '.title-foto';
        this.ThumbnailFoto = '.img-foto img';
        this.DetailJudulFoto = page.locator('.detail-title');
        this.DetailThumbnailFoto = page.locator('.thumb-img-slider .list-thumb');

        //Infografis
        this.JudulInfo = '.title-infografis';
        this.ThumbnailInfo = '.img-infografis img';

        //Opini
        this.JudulOpini = '.desc-opini';

        //Suplemen
        this.ThumbnailSuplemen = '.img-article-suplemen img';
        this.JudulSuplemen = '.title-article-suplemen';
        
        //Red Carpet
        this.ThumbnailRC = '.img-article-suplemen img';
        this.JudulRC = '.title-article-suplemen';

    //Detail Artikel
        this.DetailJudul = page.locator('.detail-title');
        this.DetailThumbnail = page.locator('.detail-img img');
        
        //Paragraf
        this.Paragraf = page.locator('#detail-desc');
        this.LinkParagraf = page.locator('#detail-desc > a');
        this.DetailDesc = page.locator('#detail-desc');
        
        this.BacaJugaCross = this.DetailDesc.locator('#crossportal .bacanews-box.news-cross-portal .bacanews-pict a');
        this.ThumbnailBacaJugaCross = this.BacaJugaCross.locator('img');
        this.JudulBacaJugaCross = this.DetailDesc.locator('#crossportal .bacanews-box.news-cross-portal .bacanews-text a');

        this.BacaJugaInternal = this.DetailDesc.locator('strong').filter({ hasText: 'Baca Juga: ' });
        this.JudulBacaJugaInternal = this.BacaJugaInternal.locator('a');
        
        //Share
        this.Share = page.locator('.btn-share');
        this.ShareWA = this.Share.locator('[data-network="whatsapp"]')
        this.ShareFB = this.Share.locator('[data-network="facebook"]')
        this.ShareX = this.Share.locator('[data-network="twitter"]')
        this.ShareLine = this.Share.locator('[data-network="line"]')
        this.ShareEmail = this.Share.locator('[data-network="email"]')
        this.ShareLink = this.Share.locator('[aria-label="link"]')

        //Pagination
        this.Pagination = page.locator('.paging-artikel.mt16.mb16 ul li a');

        //Tags
        this.Tag = page.locator('.topik .article-tags a');

        //Berita Terkait
        this.BeritaT = page.locator('.list-article.artikel-terkait a');
        this.ThumbnailT = '.img-article img';
        this.JudulT = '.title-article.news-title';

        //Berita Terkini
        this.BeritaTerkini = page.locator('.list-article.latest-event a');
        this.ThumbnailTerkini = '.img-article img';
        this.JudulTerkini = '.title-article.news-title';
    
    //Search
    this.ArtikelSearch = page.locator('.list-article .warp-article');
    this.ThumbnailS = '.img-article img'
    this.JudulS = '.title-article.news-title';

    //Scope
    this.DetailScope = page.locator('.warp-detail-scope');
    this.ThumbnailScope = '.img-cover-scope img';
    this.JudulScope = '.title-article.wow.fadeInUp';

    //MPI
    this.iframeDetailMPI = page.frameLocator('#iframeList');
    this.DetailThumbnailMPI = this.iframeDetailMPI.locator('.pc-img-detail img');
    this.DetailJudulMPI = this.iframeDetailMPI.locator('.pc-title-detail');

    //Live Streaming
    this.KlikLive = '.title-video a';
    this.VideoLive = page.locator('.wrap-video-player');

    }
    locatorHalaman(nomor) {
        return this.Pagination.filter({
        hasText: new RegExp(`^${nomor}$`)
        });
    };

    async LinkBacaJuga(locator, index){
        return locator.nth(index).getAttribute('href');
    }

    async UrlParagraf(index){
        return this.LinkParagraf.nth(index).getAttribute('href');
    }

    async TotalParagraf() {
        const teks = await this.Paragraf.innerText();
        const semuaBlok = teks.split('\n\n').filter(Boolean);
        return semuaBlok.length;
  };

    locatorJudulDinamic(indukLocator, judul, index) {
        // Logika: Masuk ke induk -> cari artikel ke-i -> cari judulnya
        return indukLocator.locator(judul).nth(index);
    };

    async namaJudulDinamic(indukLocator, judul, index) {
        const locator = this.locatorJudulDinamic(indukLocator, judul, index);
        return await locator.innerText();
    };
    locatorThumbnailDinamic(indukLocator, foto, index ) {
        return indukLocator.locator(foto).nth(index);
    };

    async namaThumbnailDinamic(indukLocator, foto, index) {
        const locator = this.locatorThumbnailDinamic(indukLocator, foto, index);
        const linkthumbnail = await locator.getAttribute('src');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async namaThumbnailDatasrc(indukLocator, foto, index) {
        const locator = this.locatorThumbnailDinamic(indukLocator, foto, index);
        const linkthumbnail = await locator.getAttribute('data-src');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async namaDetailThumbnail() {
        const src = await this.DetailThumbnail.getAttribute('data-src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
        async namaDetailThumbnailMPI() {
        const src = await this.DetailThumbnailMPI.getAttribute('src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
}