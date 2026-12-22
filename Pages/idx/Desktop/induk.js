import { BasePage } from '../../base.page.js';

export class induk extends BasePage {
    constructor(page){
        super(page)

        //Header
            //Medsos
            this.HeaderMedsos = page.locator('.list-medsos');
            this.ListHeaderMedsos = this.HeaderMedsos.locator('a')

            //App Gateway
            this.HeaderApp = page.locator('.app-gateway');
            this.ListHeaderApp = this.HeaderApp.locator('.app-available a')

            //Search
            this.Search = page.locator('.new-search');
            this.InputSearch = this.Search.locator('.input-search-new');
            this.Submit = this.Search.locator('.icon-red-search');
            this.HasilSearch = page.locator('.text-blue');

            //Login
            this.Login = page.locator('.login');

            //Logo
            this.LogoIDX = page.locator('.container--logo .container a');

            //Kanal
            this.Kanal = page.locator('.menus');
            this.ListKanal = this.Kanal.locator('li a.text-menubar');
            this.JudulKanal = page.locator('.title-berita');
            this.HeadlineKanal = page.locator('.main-headline')            
        
        //Body
            //Widget
            //Running Text
            this.Running = page.locator('.running-text');

            //Market
            this.Market = page.locator('.market-watch').nth(1);
            this.PagiKanan = this.Market.locator('.market-button').nth(1);
            this.ListMarket = this.Market.locator('.swiper-slide');
            this.TimeMarket = page.locator('.time-market');
            this.MarketTime = this.TimeMarket.locator('div').nth(0);
            this.MarketDate = this.TimeMarket.locator('div').nth(1);
            this.DetailStock = page.locator('.pb-60');

            //Populer & Berita Utama
            this.PBU = page.locator('.v-tabs');
            this.BeritaUtama = this.PBU.locator('#BeritaUtama');
            this.KlikBeritaUtama = this.PBU.locator('.tablinks').nth(1);

            //Breaking News
            this.BreakingNews = page.locator('.breaking-news.mb-15');

            //Headline
            this.Headline = page.locator('.main-headline-wrap');

            //Berita Terbaru
            this.BeritaTerbaru = page.locator('.container-news .bt-con');

            //Ecotainment
            this.Ecotainment = page.locator('.slider-instance-wrapper');
            this.CekEco = this.Ecotainment.locator('.swiper-container--headline .swiper-wrapper');

            //Special Program
            this.Special = page.locator('.berita-baru.mb-30');
            this.Video = page.locator('.vidcont');

            //Inspirator
            this.Inspirator = page.locator('.mt-40.mb-40').first();

            //Pilihan Editor
            this.Editor = page.locator('.mt-40.mb-40').nth(1);

            //Market News
            this.MarketNews = page.locator('.container-news').nth(1);

            //Foto
            this.Foto = page.locator('.kanal-foto');

        //Footer
            //App Gateway
            this.FooterApp = page.locator('.footer--social-media-left');
            this.ListFooterApp = this.FooterApp.locator('.footer-icon-app');
            
            //Sosmed
            this.FooterSosmed = page.locator('.footer--social-media-right');
            this.ListFooterSosmed = this.FooterSosmed.locator('a')

            //Network & Company Profile
            this.Network = page.locator('.footer--menu-left');
            this.ListMenu = this.Network.locator('.text-caption--2');

            //Logo
            this.FooterLogo = page.locator('.footer--menu-right');
            this.ListLogo = this.FooterLogo.locator('.footer--menu-logo');
    }

    async CekStyle(locator){
        return locator.getAttribute('Style');
    }

    async AmbilLink(locator) {
        return locator.getAttribute('href');
    }

    async getMarketDate() {
        const dateText = (await this.MarketDate.innerText()).trim();
        const [day, month, year] = dateText.split('/').map(Number);

        if (!day || !month || !year) {
            throw new Error(`Format tanggal tidak valid: "${dateText}"`);
        }

        return new Date(year, month - 1, day, 0, 0, 0, 0);
    }

    // Parsing tanggal + jam ("11/12/2026" & "10.05 WIB") -> Date lengkap
    async getMarketDateTime() {
        const dateText = (await this.MarketDate.innerText()).trim();
        const timeText = (await this.MarketTime.innerText()).trim();

        const [day, month, year] = dateText.split('/').map(Number);
        const timeMatch = timeText.match(/(\d{1,2})\.(\d{2})/);

        if (!day || !month || !year || !timeMatch) {
            throw new Error(`Format tanggal/waktu tidak valid: "${dateText} ${timeText}"`);
        }

        const hour = Number(timeMatch[1]);
        const minute = Number(timeMatch[2]);

        return new Date(year, month - 1, day, hour, minute, 0, 0);
    }
}