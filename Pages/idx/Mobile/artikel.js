export class Artikel {
    constructor(page){
        //Headline
        this.ArtikelHeadline = '.swiper-slide.swiper-slide-active';
        this.ThumbnailHeadline = '.img-slider-headline a img';
        this.JudulHeadline = '.content-slider-headline';

        //Berita Terkini
        this.ListArtikelTerkini = '.content-news';
        this.ThumbnailTerkini = '.img-content-news a img';
        this.JudulTerkini = '.text-1 a:not(:empty)';

        //Populer
        this.Populer = '.content-popular.tabcontent-popular';
        this.BeritaUtama = '.content-popular.tabcontent-popular.hide';
        this.ArtikelPBU = '.sub-content';
        this.JudulPBU = '.title-content';

        //Inspirator
        this.ListArtikelInspirator = '.content-news';
        this.ThumbnailInspirator = '.img-content-news a img';
        this.JudulInspirator = '.text-1';

        //Special Program
        this.JudulSpecial = '.content-desc';

        //Ecotainment
        this.ListArtikelEcotainment = '.swiper-slide.swiper-slide-active';
        this.ThumbnailEco = '.img-ecotainment-size a img';
        this.JudulEco = '.text-content-ecotainment';

        //Foto
        this.JudulFoto = '.title-gallery';
        this.ThumbnailFoto = '.gallery-picture img';

        //Editor
        this.ListArtikelEditor = '.content-news';
        this.ThumbnailEditor = '.img-content-news a img';
        this.JudulEditor = '.text-1';

        //Detail Artikel
        this.DetailJudul = page.locator('.big-title');
        this.DetailThumbnail = page.locator('.content img').nth(1);
        this.DetailThumbnailFoto = page.locator('.image img').first();
            
            //Paragraf
            this.Paragraf = page.locator('.content p');
            this.LinkParagraf = this.Paragraf.locator('a');
            
            //Sosmed
            this.shareSection = page.locator('#share');
            this.shareFb = page.locator('#share .sosmed div[onclick="sharelinkfacebook()"]');
            this.shareTwitter = page.locator('#share .sosmed div[onclick="sharelinktwitter()"]');
            this.shareWa = page.locator('#share .sosmed div[onclick="sharelinkwhatsapp()"]');
            this.shareLine = page.locator('#share .sosmed div[onclick="sharelinkline()"]');
            
            //Pagination
            this.Pagination = page.locator('.btn.color-red');
            
            //Baca Juga
            this.BacaJuga = page.locator('.content .baca-juga-new');
            this.JudulBJ = 'div a';
            this.ThumbnailBJ = 'div img';
            
            //Tags
            this.Tags = page.locator('.tag .word:not([class*="box-gnews"]) .word-1');
            
            //Berita Terkait
            this.ListArtikelTerkait = '.content-news.news-terkait';
            this.ThumbnailTerkait = '.img-content-news img';
            this.JudulTerkait = '.text-1';

        //Search
        this.ListArtikelSearch = page.locator('.bt-con.playlist-news.line-horizontal2');
        this.JudulSearch = this.ListArtikelSearch.locator('.text-menubar a');
    }

    async AmbilLink(locator) {
        return locator.getAttribute('href');
    }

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
        const linkthumbnail = await locator.getAttribute('data-original');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async namaThumbnailsrc(indukLocator, foto, index) {
        const locator = this.locatorThumbnailDinamic(indukLocator, foto, index);
        const linkthumbnail = await locator.getAttribute('src');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
    
    async namaThumbnailOrigin(indukLocator, foto, index) {
        const locator = this.locatorThumbnailDinamic(indukLocator, foto, index);
        const linkthumbnail = await locator.getAttribute('data-original');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async namaDetailThumbnail() {
        const src = await this.DetailThumbnail.getAttribute('data-src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
    
    async namaDetailThumbnailFoto() {
        const src = await this.DetailThumbnailFoto.getAttribute('src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
}