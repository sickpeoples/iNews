import { BasePage } from '../../base.page.js';

export class induk extends BasePage {
    constructor(page){
        super(page)

        // Header
        this.Header = page.locator('.nav-header');
        this.Logo = this.Header.locator('.logo');
        this.Search = this.Header.locator('.search.wave');
        this.DetailSearch = this.Header.locator('.i-search');
        this.Burger = this.Header.locator('.menu');

        //Search
        this.Search = page.locator('.i-search');
        this.Input = page.locator('.txt-search-main')
        this.Submit = page.locator('.warp-search-text .btn-search-main .icon-search');
        this.HasilSearch = page.locator('.title-section.mb24');

        //Kanal
        this.Kanal = page.locator('.list-nav-kanal.wave a');
        this.LoadMore = page.locator('.btn-more');
        this.BreadCrumb = page.locator('.breadcrumb ul li a.active')
        this.ArtikelKanal = page.locator('.list-article.latest-event');
            //Sub Kanal
            this.Subkanal = page.locator('.warp-nav-slide');
            this.ListSubkanal = this.Subkanal.locator('.list-nav-slide.wave a');
            this.HeadlineSubKanal = page.locator('.warp-headline')
        
    
    //Body
        //Scope
        this.Scope = page.locator('.wrap-list-scope');
        this.DaftarScope = page.locator('.wrap-list-scope .list-scope a');

        //LiveStreaming
        this.LiveStream = page.locator('.wrap-live-sindonews-tv');
        this.VideoStream = page.locator('.desc-video')

        //Headline
        this.Headline = page.locator('.warp-headline.hl-event.hl-track-0');

        //Trending
        this.Trending = page.locator('.warp-trending');
        this.ArtikelTrending = this.Trending.locator('.head-trending');

        //Breaking News
        this.BreakingNews = page.locator('.warp-breaking-news.breaking-news-placement.mb24.t24');
        this.SelengkapnyaBreak = this.BreakingNews.locator('.btn-more-breaking');

        //Berita Terkini
        this.Berita = page.locator('.newsloadmore.mt28').first();
        this.ArtikelBT = this.Berita.locator('.list-article.latest-event');

        //Seasonal
        this.Seasonal = page.locator('.wrap-seasonal.mb16');
        this.ArtikelSeason = this.Seasonal.locator('.list-article-seasonal');

        //Terpopuler
        this.Terpopuler = page.locator('.wrap-terpopuler.mt16.mb16').first();
        this.ArtikelPopuler = this.Terpopuler.locator('.list-terpopuler');

        //Cerita Pagi
        this.CeritaPagi = page.locator('.warp-suplemen').first();
        this.ArtikelCP = this.CeritaPagi.locator('.article-suplemen');

        //Hi-Lite
        this.HiLite = page.locator('#hilite');
        this.Artikelhilite = this.HiLite.locator('.warp-artikel-hilite .list-artikel-hilite');

        //Jagad Jungkir Balik
        this.Suplemen = page.locator('.warp-suplemen.mt28').nth(0);
        this.ArtikelSuplemen = this.Suplemen.locator('.article-suplemen');

        //Red Carpet
        this.RedCarpet = page.locator('.warp-suplemen.mt28').nth(1);
        this.ArtikelRC = this.RedCarpet.locator('.article-suplemen');

        //Spesial Bola
        this.SpesialBola = page.locator('.wrap-cross-portal');
        this.ArtikelSB = this.SpesialBola.locator('.list-article.latest-event');

        //Opini
        this.Opini = page.locator('.wrap-opini.mb24');
        this.ListOpini = this.Opini.locator('.list-opini');
        this.KlikOpini = this.Opini.locator('.btn-opini');

        //Infografis
        this.Infografis = page.locator('.wrap-infografis');
        this.ListInfo = this.Infografis.locator('.infografis-lg');

        //Video Highlights
        this.Video = page.locator('.widget-video.mt16');
        this.ListVideo = this.Video.locator('.video-lg a');

        //Foto
        this.Foto = page.locator('.widget-foto.mt16');


        //Footer
        this.Footer = page.locator('#footer');
        this.JudulFooter = this.Footer.locator('.title-footer');
        this.LinkFooter = this.Footer.locator('.warp-link-footer');
        this.LogoFooter = this.Footer.locator('.logo-sindonews-footer');
        this.DownloadFooter = this.Footer.locator('.download-apps');
        this.SocialFooter = this.Footer.locator('.social-footer');
        this.LogoMNP = this.Footer.locator('.img-mnp');

        //ADS
        this.Iklan = page.locator('.CloseButton_button_q9mtb');
    }

    //Bebas link apa aja (kanal, button dll)
    async Link(locator, index){
        return locator.nth(index).getAttribute('href');
    }
    
    async linkvideo(index){
        return this.ListVideo.nth(index).getAttribute('href');
    }
    
    async NamaKanal(index){
        return this.Kanal.nth(index).innerText();
    }
}