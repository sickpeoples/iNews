export class Artikel{
    constructor(page){
        //Headline
        this.ThumbnailHead = 'a .img-headline img';
        this.JudulHead = 'a .warp-title-headline .title-headline .hl-title';

        //Header
            //Kanal
            this.NamaKanal = page.locator('.title-kanal.mt24');
            this.JudulHeadKanal = 'a .warp-title-headline .title-headline .h1-title';
                //Sub Kanal
                this.JudulHeadSubKanal = 'a .warp-title-headline .title-headline h1';
            //Search
            this.ArtikelSearch = page.locator('.list-article .warp-article');
            this.ThumbnailS = '.img-article img'
            this.JudulS = '.title-article.news-title';

        //Detail Artikel
        this.DetailJudul = page.locator('.detail-title');
        this.DetailThumbnail = page.locator('.detail-img img');

            //Pagination
            this.Pagination = page.locator('.paging-artikel ul li')
            
            //Berita Terkait
            this.BeritaT = page.locator('.list-article.artikel-terkait a');
            this.ThumbnailT = '.img-article img';
            this.JudulT = '.title-article.news-title';

            //Berita Terkini
            this.BeritaTerkini = page.locator('.list-detail-berita-lain.latest-event');
            this.ThumbnailTerkini = '.img-detail-berita-lain a img';
            this.JudulTerkini = '.title-detail-berita-lain a';

            //Tags
            this.Tag = page.locator('.topik ul .article-tags a');
        
            //Paragraf
            this.Paragraf = page.locator('#detail-desc');
            this.LinkParagraf = page.locator('#detail-desc a:not(strong > a)');
            this.DetailDesc = page.locator('#detail-desc');
            
            this.BacaJugaCross = this.DetailDesc.locator('#crossportal .bacanews-box.news-cross-portal .bacanews-pict a');
            this.ThumbnailBacaJugaCross = 'img';
            this.JudulBacaJugaCross = this.DetailDesc.locator('#crossportal .bacanews-box.news-cross-portal .bacanews-text a');

            this.BacaJugaInternal = this.DetailDesc.locator('strong').filter({ hasText: /baca juga\s*:/i });
            this.JudulBacaJugaInternal = this.BacaJugaInternal.locator('a');

            //Share
            this.Share = page.locator('.social-detail-share');
            this.ShareWA = this.Share.locator('[data-network="whatsapp"]')
            this.ShareFB = this.Share.locator('[data-network="facebook"]')
            this.ShareX = this.Share.locator('[data-network="twitter"]')
            this.ShareLine = this.Share.locator('[data-network="line"]')
            this.ShareEmail = this.Share.locator('[data-network="email"]')
            this.ShareLink = this.Share.locator('[aria-label="link"]')
    
    //Body
        
        //Berita Terkini
        this.ThumbnailBT = 'a .img-article img';
        this.JudulBT = 'a .warp-title-article .title-article.news-title';

        //Trending
        this.ThumbnailTren = '.img-head-trending img';
        this.JudulTren = '.title-article-trending.trend-first-title';

        //Scope
        this.DetailScope = page.locator('.content-detail-scope');
        this.ThumbnailScope = '.thumb-scope img';
        this.JudulScope = '.title-artikel-scope';

        //Live Streaming
        this.KlikLive = '.title-video';
        this.VideoLive = page.locator('.wrap-video-player');

        //Spesial Bola
        this.ThumbnailSB = '.img-article img';
        this.JudulSB = '.title-article.news-title';

        //Seasonal
        this.JudulSeason = '.title-article-seasonal';
        this.ThumbnailSeason = '.img-article-seasonal img';

        //Terpopuler
        this.JudulPopuler = '.title-terpopuler';
        this.ThumbnailPopuler = '.img-terpopuler.initial img';

        //Cerita Pagi
        this.JudulCP = '.title-article-suplemen.suplemen-daerah';
        this.ThumbnailCP = '.img-article-suplemen img';

        //Video
        this.JudulVH = '.title-video';
        this.DetailJudulVH = page.locator('.detail-title');

        //HiLite
        this.JudulHilite = '.title-artikel-hilite';
        this.ThumbnailHilite = '.img-artikel-hilite.initial img';
        this.DetailJudulHilite = page.locator('.title');
        this.DetailThumbnailHilite = page.locator('.img-artikel img');

        //Foto
        this.JudulFoto = '.title-foto';
        this.ThumbnailFoto = '.img-foto img';
        this.DetailJudulFoto = page.locator('.detail-title');

        //InfoGrafis
        this.JudulInfo = '.title-infografis';
        this.ThumbnailInfo = '.img-infografis img';

        //Opini
        this.JudulOpini = '.desc-opini';

        //Suplemen (Jagad Jungkir Balik)
        this.JudulSuplemen = '.title-article-suplemen.suplemen-daerah';
        this.ThumbnailSuplemen = '.img-article-suplemen img';

        //Red Carpet
        this.JudulRC = '.title-article-suplemen.suplemen-daerah';
        this.ThumbnailRC = '.img-article-suplemen img';

    //MPI
    this.iframeDetailMPI = page.frameLocator('#iframeList');
    this.DetailThumbnailMPI = this.iframeDetailMPI.locator('.pc-img-detail img');
    this.DetailJudulMPI = this.iframeDetailMPI.locator('.pc-title-detail');

    //Topic
    this.Topic = page.locator('.wrap-latest-article .latest-left .title-section-latest.mb16.mt16');
    };

    locatorHalaman(nomor) {
        return this.Pagination.filter({
        hasText: new RegExp(`^${nomor}$`)
        });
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
        const src = await this.DetailThumbnail.getAttribute('src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async TotalParagraf() {
        const teks = await this.Paragraf.innerText();
        const semuaBlok = teks.split('\n\n').filter(Boolean);
        return semuaBlok.length;
    };
    
    async UrlParagraf(index){
        return this.LinkParagraf.nth(index).getAttribute('href');
    };

    async namaDetailThumbnailMPI() {
        const src = await this.DetailThumbnailMPI.getAttribute('src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
    
    async namaDetailThumbnailMPIData() {
        const src = await this.DetailThumbnailMPI.getAttribute('data-src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
}