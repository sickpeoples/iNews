export class Artikel {
    constructor(page){
        //Headline
        this.ArtikelHeadline = '.swiper-slide.swiper-slide-active';
        this.ThumbnailHeadline = '.img-slider-headline a img';
        this.JudulHeadline = '.content-slider-headline';

        //Detail Artikel
        this.DetailJudul = page.locator('.big-title');
        this.DetailThumbnail = page.locator('.content img').nth(1);
            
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
        const src = await this.DetailThumbnailFoto.getAttribute('data-src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
}