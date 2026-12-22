export class Artikel {
    constructor(page){
        //Headline
        this.Headline = page.locator('.main-headline');

        //Berita Terbaru
        this.ThumbnailBeritaTerbaru = '.thumbnail-tab--md-image img';
        this.JudulBeritaTerbaru = '.list-berita-baru a';
        
        //Ecotainment
        this.ListArtikelEco = '.swiper-container--headline .swiper-slide-active';
        this.JudulEco = '.title-ecotaiment';
        this.ThumbnailEco = 'img.ecotaintment-img:not([src*="foreground.png"])';

        //Special Program
        this.JudulVideo = '.special-program';

        //Inspirator
        this.ListArtikelInspirator = '.thumbnail-list--md-row';
        this.ThumbnailInspirator = '.thumbnail-list--md-image img';
        this.JudulInspirator = '.text-menubar'

        //Market News
        this.ListArtikelMarket = '.bt-con';
        this.ThumbnailMN = '.thumbnail-tab--md-image img';
        this.JudulMN = '.list-berita-baru a';

        //Foto
        this.JudulFoto = '.text-body--1';
        this.ThumbnailFoto = '.thumbnail-grid--lg img';

        //Kanal
        this.ThumbnailKanal = '.mh-img .headline-kanal img';
        this.JudulKanal = '.mh-img .mh-title-wrap a.headline-kanal';

        this.ArtikelSearch = page.locator('.bt-con');
        this.ThumbnailSearch = '.thumbnail-tab--md-image.cardImg img';
        this.JudulSearch = '.list-berita-baru a';
        
        //Detail Artikel
        this.DetailJudul = page.locator('.article--title.mb-20 h1');
        this.DetailThumbnail = page.locator('.article--image.mb-40 img');
        this.DetailThumbnailFoto = page.locator('.article--gallery-wrapper img');
        this.IsiArtikel = page.locator('.text-body--').nth(1);
        this.Paragraf = this.IsiArtikel.locator('p');
        this.LinkParagraf = this.Paragraf.locator('a');

        this.Share = page.locator('.social-media-box');
        this.ShareFB = this.Share.locator('div[onclick="sharelinkfacebook()"]');
        this.ShareWA = this.Share.locator('div[onclick="sharelinkwhatsapp()"]');
        this.ShareX = this.Share.locator('div[onclick="sharelinktwitter()"]');
        this.ShareLine = this.Share.locator('div[onclick="sharelinkline()"]');

        this.Pagination = page.locator('.paging a');

        this.BacaJuga = page.locator('.baca-juga-new');
        this.ThumbnailBaca = 'div img';
        this.JudulBaca = 'div a';

        this.Tags = page.locator('.article--tags .article--tags-link .century-bold-16.mb-10');

        this.BeritaTerkait = page.locator('.thumbnail-tab--md').first();
        this.ListBT = this.BeritaTerkait.locator('.thumbnail-tab--md-row');
        this.ThumbnailBT = '.thumbnail-tab--md-image img';
        this.JudulBT = '.text-menubar';

        this.BeritaLainnya = page.locator('.thumbnail-tab--md').nth(1);
        this.ListBL = this.BeritaLainnya.locator('.thumbnail-tab--md-row');
        this.ThumbnailBL = '.thumbnail-tab--md-image img';
        this.JudulBL = '.text-menubar';

        this.ListArtikelPBU = '.list-content-tab';
        this.JudulPBU = '.text-body--1';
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

    locatorHalaman(nomor) {
        return this.Pagination.filter({
        hasText: new RegExp(`^${nomor}$`)
        });
    };
}