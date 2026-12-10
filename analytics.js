// Google Analytics 4（Consent Mode v2）と、LP で数えるイベント。index.html と ai-setup/ の head で読む。
(function () {
  var ID = "G-C7JF56RKYT";
  var KEY = "flix_ge_consent";
  // WhyNot: 同意の既定を世界中で denied にしない — 日本の訪問者が大半で、全員にバナーを出すと最初の画面を塞ぐ。
  // 同意が要る地域（EEA・英国・スイス）だけ denied にし、地域の判定は Google の側に任せる。
  var EEA = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV", "LI",
    "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH"];
  var DENIED = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag("consent", "default", Object.assign({ region: EEA, wait_for_update: 500 }, DENIED));
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });

  var saved = null;
  try { saved = window.localStorage.getItem(KEY); } catch (_) {}
  if (saved === "granted") gtag("consent", "update", { analytics_storage: "granted" });
  if (saved === "denied") gtag("consent", "update", { analytics_storage: "denied" });

  // WhyNot: 手元（localhost）と github.io の転送前の頁からは送らない — 確かめた回数が数に混ざる。
  if (window.location.hostname === "flixge.dev") {
    gtag("js", new Date());
    gtag("config", ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }

  function lang() { return document.documentElement.lang === "en" ? "en" : "ja"; }

  // WhyNot: 地域を IP で引かない — 静的な頁でサーバーが無い。タイムゾーンが Europe/ の人にだけ聞く（同意の状態そのものは上の region が決める）。
  function inEurope() {
    try { return /^Europe\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ""); } catch (_) { return false; }
  }

  function showBanner() {
    var ja = lang() === "ja";
    var box = document.createElement("div");
    box.className = "consent-banner";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", ja ? "Cookie の同意" : "Cookie consent");
    box.innerHTML =
      '<p>' + (ja
        ? "アクセス解析（Google アナリティクス）に Cookie を使ってよいですか？ 広告には使いません。"
        : "May we use cookies for analytics (Google Analytics)? We never use them for ads.") +
      ' <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">' +
      (ja ? "詳しく" : "Learn more") + "</a></p>" +
      '<div class="consent-actions"><button type="button" data-consent="denied">' + (ja ? "拒否" : "Decline") +
      '</button><button type="button" data-consent="granted" class="consent-accept">' + (ja ? "許可" : "Accept") + "</button></div>";
    box.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute("data-consent");
      if (v !== "granted" && v !== "denied") return;
      try { window.localStorage.setItem(KEY, v); } catch (_) {}
      gtag("consent", "update", { analytics_storage: v });
      box.remove();
    });
    document.body.appendChild(box);
  }

  function track(name, params) { gtag("event", name, Object.assign({ lang: lang() }, params || {})); }

  function inferPlace(el) {
    if (el.hasAttribute("data-ga-place")) return el.getAttribute("data-ga-place");
    if (el.closest("header, nav")) return "nav";
    if (el.closest("footer")) return "footer";
    if (el.closest(".ne-hero, .hero")) return "hero";
    if (el.closest(".demo-banner")) return "demo_banner";
    return "body";
  }

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest(
      ".copy-btn, a.game-card, #hero-stage-link, .lang-btn, .github-btn, .star-cta, [data-discussions-place], " +
      "a[href='novel-editor/'], a[href$='/novel-editor/'], a[href='demo/'], a[href$='/novel-editor/demo/'], " +
      "a[href='#wishlist'], a[href*='#wishlist'], a[href='../']"
    ) : null;
    if (!el || (el.tagName === "A" && !el.getAttribute("href"))) return;
    var href = el.getAttribute("href") || "";
    if (el.hasAttribute("data-discussions-place")) {
      track("discussions_click", { place: el.getAttribute("data-discussions-place") });
    } else if (el.classList.contains("copy-btn")) {
      var target = el.getAttribute("data-copy-target") || "";
      track(/prompt/.test(target) ? "copy_prompt" : "copy_command", { target: target });
    } else if (el.classList.contains("github-btn") || el.classList.contains("star-cta")) {
      track("star_click", { place: el.getAttribute("data-star-place") || (el.classList.contains("github-btn") ? "nav" : "quickstart") });
    } else if (el.classList.contains("lang-btn")) {
      track("lang_switch", { to: el.getAttribute("data-set-lang") });
    } else if (href === "demo/" || /\/novel-editor\/demo\/?$/.test(href)) {
      track("novel_demo_click", { place: inferPlace(el), link_url: el.href });
    } else if (href === "novel-editor/" || /\/novel-editor\/?$/.test(href)) {
      track("novel_editor_click", { place: inferPlace(el), link_url: el.href });
    } else if (href.indexOf("#wishlist") !== -1) {
      track("novel_wishlist_click", { place: inferPlace(el), link_url: el.href });
    } else if (href === "../") {
      track("novel_parent_click", { place: inferPlace(el), link_url: el.href });
    } else {
      var title = el.querySelector("h3");
      track("play_click", {
        place: el.id === "hero-stage-link" ? "hero" : "gallery",
        game: title ? title.textContent.trim() : (el.querySelector("img") || {}).alt || "",
        link_url: el.href,
      });
    }
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    // ?consent=ask は欧州の外からバナーを確かめる口。
    if (/[?&]consent=ask\b/.test(window.location.search) || (saved === null && inEurope())) showBanner();
  });
})();
