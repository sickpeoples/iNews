export class Artikel {
    constructor(page){
        //Headline
        this.Headline = page.locator('.main-headline');

        //Kanal
        this.ThumbnailKanal = '.mh-img .headline-kanal img';
        this.JudulKanal = '.mh-img .mh-title-wrap a.headline-kanal';
        
        //Detail Artikel
        this.DetailJudul = page.locator('.article--title.mb-20 h1');
        this.DetailThumbnail = page.locator('.article--image.mb-40 img');
        this.IsiArtikel = page.locator('.text-body--').nth(1);
        this.Paragraf = this.IsiArtikel.locator('p');
        this.LinkParagraf = this.Paragraf.locator('a');

        this.Share = page.locator('.social-media-box');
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

    async namaThumbnailDatasrc(indukLocator, foto, index) {
        const locator = this.locatorThumbnailDinamic(indukLocator, foto, index);
        const linkthumbnail = await locator.getAttribute('data-src');
        return linkthumbnail.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };

    async namaDetailThumbnail() {
        const src = await this.DetailThumbnail.getAttribute('data-src');
        return src.split('/').pop().split('?')[0].split('.')[0].trim().toLowerCase();
    };
}