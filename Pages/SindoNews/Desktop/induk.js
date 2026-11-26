import { BasePage } from '../../base.page.js';

export class induk extends BasePage {
    constructor(page){
        super(page)
    
    //Header
    this.Header = page.locator('.header');

        //Kanal
        this.Kanal = page.locator('.nav-kanal-list a')
        this.JudulKanal = page.locator('.title-kanal');

        //Artikel
        this.ArtikelKanal = page.locator('.warp-list-article .latest-event');
        this.HeadlineKanal = page.locator ('.warp-headline.hl-track-0');
        
        //Load More
        this.LoadMore = page.locator('.btn-more');

        //BreadCrumb
        this.BreadCrumb = page.locator('.breadcrumb.mt16 ul li a.active')

        //Search
        this.Search = page.locator('.txt-search-head');
        this.Submit = page.locator('.warp-search-text .icon-search');
        this.HasilSearch = page.locator('.title-section.mb24');
    
    //Body
        //Scope
        this.Scope = page.locator('.wrap-list-scope');
        this.DaftarScope = page.locator('.wrap-list-scope a');

        //LiveStreaming
        this.LiveStream = page.locator('.wrap-live.mb24');
        this.VideoStream = page.locator('.desc-video')

        //Headline
        this.Headline = page.locator('.row-headline');
        this.Headlinetengah = this.Headline.locator('.center');

        //Trending
        this.Trending = page.locator('.trending.mb24');
        this.ArtikelTrending = this.Trending.locator('.warp-trending');

        //Breaking News
        this.BreakingNews = page.locator('.warp-breaking-news.breaking-news-placement.mb24.t24');
        this.SelengkapnyaBreak = this.BreakingNews.locator('.btn-more-breaking');

        //Berita Terkini
        this.Berita = page.locator('.row-content .left .warp-list-article.list').first();
        this.ArtikelBT = this.Berita.locator('.list-article.latest-event');

        //Seasonal
        this.Seasonal = page.locator('.wrap-seasonal.mb24');
        this.ArtikelSeason = this.Seasonal.locator('.wrap-article-seasonal');

        //Terpopuler
        this.Terpopuler = page.locator('.terpopuler.mt24').first();
        this.ArtikelPopuler = this.Terpopuler.locator('.warp-list-terpopuler.pop-event');

        //Cerita Pagi
        this.CeritaPagi = page.locator('.wrap-article-suplemen').first();
        this.ArtikelCP = this.CeritaPagi.locator('.list-article-suplemen');

        //Hi-Lite
        this.HiLite = page.locator('.widget-hi-lite.mt24.mb24');
        this.Artikelhilite = this.HiLite.locator('.warp-artikel-hilite .list-artikel-hilite');

        //Suplemen
        this.Suplemen = page.locator('.wrap-article-suplemen').nth(1);
        this.ArtikelSuplemen = this.Suplemen.locator('.list-article-suplemen');

        //Red Carpet
        this.RedCarpet = page.locator('.wrap-article-suplemen').nth(2);
        this.ArtikelRC = this.RedCarpet.locator('.list-article-suplemen');

        //Spesial Bola
        this.SpesialBola = page.locator('.warp-list-article.list').nth(2);
        this.ArtikelSB = page.locator('.warp-list-article.list').nth(2);

        //Opini
        this.Opini = page.locator('.wrap-opini.mb24');
        this.ListOpini = this.Opini.locator('.list-opini');
        this.KlikOpini = this.Opini.locator('.btn-opini');

        //Infografis
        this.Infografis = page.locator('.wrap-infografis');
        this.ListInfo = this.Infografis.locator('.infografis-lg');

        //Video Highlights
        this.Video = page.locator('.wrap-list-video');
        this.ListVideo = this.Video.locator('.list-video a');

        //Foto
        this.Foto = page.locator('.wrap-list-foto .list-foto');

    //Footer
    this.Footer = page.locator('.footer');
    this.LogoSindo = this.Footer.locator('.warp-logo')
    this.Sitemap = this.Footer.locator('.warp-sitemap')
    this.LogoMNC = this.Footer.locator('.img-mnp');
    }

    async linkvideo(index){
        return this.ListVideo.nth(index).getAttribute('href');
    }

    async linkkanal(index) {
    return this.Kanal.nth(index).getAttribute('href');
    };

    async linkloadmore(){
    return this.LoadMore.getAttribute('href');
    }
}