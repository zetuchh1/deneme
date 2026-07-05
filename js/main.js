/* ===== Bursa Güven Nakliyat - Ortak Scriptler ===== */
(function () {
  "use strict";

  var PHONE = "+90  530 023 00 99";
  var PHONE_HREF = "tel:+905300230099";
  var WHATSAPP = "https://wa.me/+905300230099";

  // ----- Logo Yapılandırması -----
  // İstediğiniz logo resmini 'site/images/' klasörüne yükledikten sonra adını ve yolunu buradan değiştirebilirsiniz.
  var LOGO_SRC = "images/logo.png"; 
  var USE_IMAGE_LOGO = true; // Resim logosu kullanmak için true, SVG kamyonet ikonu için false yapın.

  function getLogoHtml() {
    if (USE_IMAGE_LOGO) {
      return '<img src="' + LOGO_SRC + '" alt="Vera Nakliyat Logo" class="logo-img">';
    } else {
      return '<span class="logo-mark">' + I.truck + '</span>';
    }
  }

  // ----- SVG ikonları -----
  var I = {
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    elevator: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 8l3-3 3 3"/><path d="M9 16l3 3 3-3"/></svg>',
    warehouse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 8.35V20a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/><path d="M6 10h12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    sofa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2"/><path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M21 16a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z"/><path d="M3 16a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6v1.9H17l-.4 2.9h-2.1v7A10 10 0 0 0 22 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.6c-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3z"/></svg>'
  };

  function svc() {
    return [
      { icon: "sofa", title: "Evden Eve Nakliyat", text: "Eşyalarınızı uzman ekibimizle paketleyip, sökme-kurma dahil yeni evinize güvenle taşıyoruz." },
      { icon: "box", title: "Paketleme Hizmeti", text: "Profesyonel ambalaj malzemeleriyle her parçayı tek tek koruyarak hasarsız taşıma sağlıyoruz." },
      { icon: "elevator", title: "Asansörlü Taşıma", text: "Yüksek katlardaki taşımalarda mobil asansör ile hızlı, pratik ve güvenli çözüm sunuyoruz." },
      { icon: "warehouse", title: "Eşya Depolama", text: "Sigortalı, kameralı ve nem kontrollü depolarımızda eşyalarınızı dilediğiniz süre saklıyoruz." },
      { icon: "globe", title: "Şehirler Arası Nakliyat", text: "Bursa'dan tüm Türkiye'ye sigortalı araç filomuzla zamanında ve sorunsuz teslimat." },
      { icon: "truck", title: "Ofis & İşyeri Taşıma", text: "İş akışınızı aksatmadan, planlı ve hızlı kurumsal ofis taşıma organizasyonu." }
    ];
  }

  // ----- Header -----
  function header(active) {
    var links = [
      { href: "index.html", label: "Ana Sayfa", key: "home" },
      { href: "hizmetler.html", label: "Hizmetler", key: "services" },
      { href: "hakkimizda.html", label: "Hakkımızda", key: "about" },
      { href: "galeri.html", label: "Galeri", key: "gallery" },
      { href: "iletisim.html", label: "İletişim", key: "contact" }
    ];
    var nav = links.map(function (l) {
      return '<li><a href="' + l.href + '"' + (l.key === active ? ' class="active"' : "") + ">" + l.label + "</a></li>";
    }).join("");

    return '' +
      '<div class="topbar"><div class="container">' +
        '<div class="topbar-info">' +
          '<span>' + I.phone + " " + PHONE + "</span>" +
          '<span>' + I.mail + " info@veranakliyatbursa.com</span>" +
          '<span>' + I.clock + " Hafta içi 08:00 - 20:00</span>" +
        "</div>" +
        '<div class="topbar-social">' +
          '<a href="#" aria-label="Facebook">' + I.facebook + "</a>" +
          '<a href="#" aria-label="Instagram">' + I.instagram + "</a>" +
          '<a href="' + WHATSAPP + '" aria-label="WhatsApp">' + I.whatsapp + "</a>" +
        "</div>" +
      "</div></div>" +
      '<header class="site-header"><div class="container"><nav class="nav">' +
        '<a class="brand" href="index.html">' +
          getLogoHtml() +
          '<span class="brand-text"><strong>Vera Nakliyat</strong><span>BURSA</span></span>' +
        "</a>" +
        '<ul class="nav-links" id="navLinks">' + nav + "</ul>" +
        '<div class="nav-cta">' +
          '<span class="nav-phone">' + PHONE + "</span>" +
          '<a class="btn btn-primary" href="iletisim.html">Teklif Al</a>' +
          '<button class="nav-toggle" id="navToggle" aria-label="Menü">' + I.menu + "</button>" +
        "</div>" +
      "</nav></div></header>";
  }

  // ----- Footer -----
  function footer() {
    return '' +
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
        "<div>" +
          '<div class="footer-brand">' + getLogoHtml() + "<strong>Vera Nakliyat Bursa</strong></div>" +
          "<p>Bursa'nın güvenilir nakliyat firması. 15 yıllık tecrübemizle evden eve, ofis ve şehirler arası taşımacılıkta yanınızdayız.</p>" +
          '<div class="topbar-social" style="margin-top:18px;">' +
            '<a href="#" aria-label="Facebook" style="color:var(--accent)">' + I.facebook + "</a>" +
            '<a href="#" aria-label="Instagram" style="color:var(--accent)">' + I.instagram + "</a>" +
            '<a href="' + WHATSAPP + '" aria-label="WhatsApp" style="color:var(--accent)">' + I.whatsapp + "</a>" +
          "</div>" +
        "</div>" +
        "<div><h4>Kurumsal</h4><ul>" +
          '<li><a href="hakkimizda.html">Hakkımızda</a></li>' +
          '<li><a href="hizmetler.html">Hizmetlerimiz</a></li>' +
          '<li><a href="galeri.html">Galeri</a></li>' +
          '<li><a href="iletisim.html">İletişim</a></li>' +
        "</ul></div>" +
        "<div><h4>Hizmetler</h4><ul>" +
          '<li><a href="hizmetler.html">Evden Eve Nakliyat</a></li>' +
          '<li><a href="hizmetler.html">Asansörlü Taşıma</a></li>' +
          '<li><a href="hizmetler.html">Eşya Depolama</a></li>' +
          '<li><a href="hizmetler.html">Şehirler Arası</a></li>' +
        "</ul></div>" +
        '<div><h4>İletişim</h4><ul class="footer-contact">' +
          "<li>" + I.pin + "<span>Nilüfer / Bursa, Türkiye</span></li>" +
          "<li>" + I.phone + '<a href="' + PHONE_HREF + '">' + PHONE + "</a></li>" +
          "<li>" + I.mail + "<span>info@veranakliyatbursa.com</span></li>" +
        "</ul></div>" +
      "</div></div>" +
      '<div class="footer-bottom"><div class="container">© ' + new Date().getFullYear() + " Vera Nakliyat Bursa. Tüm hakları saklıdır. | Örnek tanıtım sitesidir.</div></div>" +
      "</footer>" +
      '<a class="float-call" href="' + PHONE_HREF + '" aria-label="Hemen Ara">' + I.phone + "</a>";
  }

  // ----- Mount + interactions -----
  function mount() {
    var h = document.querySelector("[data-header]");
    if (h) h.innerHTML = header(h.getAttribute("data-header"));
    var f = document.querySelector("[data-footer]");
    if (f) f.innerHTML = footer();

    // inject icons into any [data-icon] placeholder
    document.querySelectorAll("[data-icon]").forEach(function (el) {
      var name = el.getAttribute("data-icon");
      if (I[name]) el.innerHTML = I[name];
    });

    // mobile menu
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("navLinks");
    if (toggle && nav) {
      toggle.addEventListener("click", function () { nav.classList.toggle("open"); });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); });
      });
    }

    // reveal on scroll
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

    // contact form (demo)
    var form = document.getElementById("quoteForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = document.getElementById("formSuccess");
        if (ok) { ok.classList.add("show"); ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
        form.reset();
      });
    }
  }

  // expose service data for pages that build cards
  window.BGN = { icons: I, services: svc };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else { mount(); }
})();
