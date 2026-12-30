import { BasePage } from '../../base.page.js';

export class induk extends BasePage {
    constructor(page){
        super(page);

    //Header
    this.HeaderLogo = page.locator('.side-1').first();
    this.HeaderLive = page.locator('.side-2').first();
    this.HeaderDownload = page.locator('.downloadapps');
    this.Burger = page.locator('.toggle-side');
        //Search
        this.Search = page.locator('.search__input');
        this.HasilSearch = page.locator('.text-blue');

    //Kanal
    this.Kanal = page.locator('.container-menu')
    this.ListKanal = this.Kanal.locator('ul li a');

    //Body
        //Market
        this.MarketLastUpdated = page.locator('div.sub-1').filter({ hasText: 'Last updated' });
        this.RunningMarket = page.locator('.hidden-overflow:has(.running-text):visible').first();
        this.MarketWatch = page.locator('.first-section.market-watch-mobile');

        //Breaking News
        this.BreakingNews = page.locator('.container.breaking-news.mb-15');

        //Berita Terkini
        this.BeritaTerkini = page.locator('.news.mt-30');

        //Headline
        this.Headline = page.locator('.swiper-container.slider-headline');

        //Popular & Berita Utama
        this.PBU = page.locator('.popular-news.padding-news');
        this.BeritaUtama = this.PBU.locator('.btn.white-bg.tablinks-popular');

        //Inspirator
        this.Inspirator = page.locator('.economic.mt-30');

        //Special Program
        this.SpecialProgram = page.locator('.special-program.mt-30');

        //Ecotainment
        this.Ecotainment = page.locator('.ecotainment');
        this.CekEco = page.locator('.content-ecotainment .swiper-wrapper');

        //Foto
        this.Foto = page.locator('.gallery-foto');

        //Pilihan Editor
        this.Editor = page.locator('.news.editor');
        
        //Berita Terkait
        this.BeritaTerkait = page.locator('.news.relatenews.mb-30');

    //Footer
    this.FooterLogo = page.locator('.img-footer');
    this.FooterText = page.locator('footer .text');
    this.FooterStore = page.locator('footer .store');
    this.FooterMedsos = page.locator('footer .medsos');
    this.FooterNetwork = page.locator('footer .network');
    this.FooterComprof = page.locator('footer .company-profile');
    this.FooterSponsor = page.locator('footer .logo-sponsor');
    }

    async CekStyle(locator){
        return locator.getAttribute('Style');
    }
    
    async getMarketDate() {
    const rawText = (await this.MarketLastUpdated.innerText()).trim();
    const dateMatch = rawText.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);

    if (!dateMatch) {
        throw new Error(`Format tanggal tidak valid: "${rawText}"`);
    }

    const [, day, month, year] = dateMatch.map(Number);

    if (!day || !month || !year) {
        throw new Error(`Nilai tanggal tidak valid: "${rawText}"`);
    }

    return new Date(year, month - 1, day, 0, 0, 0, 0);
}

async getMarketDateTime() {
    const rawText = (await this.MarketLastUpdated.innerText()).trim();
    const dateMatch = rawText.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    const timeMatch = rawText.match(/(\d{1,2})\.(\d{2})/);

    if (!dateMatch || !timeMatch) {
        throw new Error(`Format tanggal/waktu tidak valid: "${rawText}"`);
    }

    const [, day, month, year] = dateMatch.map(Number);
    const hour = Number(timeMatch[1]);
    const minute = Number(timeMatch[2]);

    if (!day || !month || !year || hour > 23 || minute > 59) {
        throw new Error(`Nilai tanggal/waktu tidak valid: "${rawText}"`);
    }

    const pad = (n) => String(n).padStart(2, '0');
    return new Date(`${year}-${pad(month)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00+07:00`);
}
}