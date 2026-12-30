/* ==========================================================================
   YAMI Influencer Campaign Guideline — Renderer & Interactive Behavior
   Pure vanilla JS, works on GitHub Pages and file:// without fetch().
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_LANG_KEY = "yami_2027_01_guide_lang";
  var STORAGE_CHECK_PREFIX = "yami_2027_01_guide_checks_";
  var SESSION_GIFT_RETURN_KEY = "yami_2027_01_guide_gift_return";

  var data = window.GUIDE_CONTENT;
  if (!data) return;

  var appEl = document.getElementById("app");
  var pageId = (appEl && appEl.getAttribute("data-page")) || "landing";

  var state = {
    lang: "ko",
    activePart: "part-1",
    jumpOpen: false,
    checks: {},
    giftBrandFilter: "all"
  };

  /* Cache video elements by src so language toggling does not interrupt playback */
  var videoCache = {};

  /* Cache Instagram embed containers & lazy script loader state */
  var igEmbedCache = {};
  var igScriptStatus = "idle"; /* idle | loading | loaded | error */

  function processInstagramEmbeds() {
    try {
      if (window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function") {
        window.instgrm.Embeds.process();
      }
    } catch (e) {
      /* ignore Instagram embed errors; fallback card stays usable */
    }
  }

  function loadInstagramEmbedScriptOnce() {
    if (igScriptStatus === "loaded") {
      processInstagramEmbeds();
      return;
    }
    if (igScriptStatus === "loading" || igScriptStatus === "error") return;
    igScriptStatus = "loading";
    var s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    s.onload = function () {
      igScriptStatus = "loaded";
      processInstagramEmbeds();
    };
    s.onerror = function () {
      igScriptStatus = "error";
    };
    document.body.appendChild(s);
  }

  function getOrCreateInstagramEmbed(url, fallbackPair) {
    var entry = igEmbedCache[url];
    if (!entry) {
      var wrap = el("div", "ig-embed-wrap");
      var bq = document.createElement("blockquote");
      bq.className = "instagram-media";
      bq.setAttribute("data-instgrm-permalink", url);
      bq.setAttribute("data-instgrm-version", "14");
      bq.setAttribute("data-instgrm-captioned", "");

      var fbLink = el("a", "ig-fallback-card");
      fbLink.href = url;
      var fbLabel = el("span", "ig-fallback-cta", escapeHtml(t(fallbackPair)));
      fbLink.appendChild(fbLabel);
      bq.appendChild(fbLink);
      wrap.appendChild(bq);

      var triggered = false;
      function triggerLazyLoad() {
        if (triggered) return;
        triggered = true;
        loadInstagramEmbedScriptOnce();
      }

      if (typeof window.IntersectionObserver === "function") {
        var obs = new window.IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].isIntersecting) {
                obs.disconnect();
                triggerLazyLoad();
                break;
              }
            }
          },
          { rootMargin: "200px 0px" }
        );
        obs.observe(wrap);
      } else {
        triggerLazyLoad();
      }

      entry = { wrap: wrap, fbLabel: fbLabel };
      igEmbedCache[url] = entry;
    } else if (entry.fbLabel) {
      entry.fbLabel.textContent = t(fallbackPair);
    }
    return entry.wrap;
  }

  function renderBestSampleBlock(bs) {
    var outer = el("div", "best-sample-section");

    /* Best Sample Video Card */
    var card = el("div", "best-sample-card");
    if (bs.badge) {
      card.appendChild(el("span", "best-sample-badge", escapeHtml(t(bs.badge))));
    }
    if (bs.heading) {
      card.appendChild(el("h4", "best-sample-heading", escapeHtml(t(bs.heading))));
    }
    if (bs.intro) {
      card.appendChild(el("p", "card-lead", formatInline(bs.intro)));
    }
    if (bs.bullets && bs.bullets.length > 0) {
      var ul = el("ul", "guide-list");
      bs.bullets.forEach(function (b) {
        ul.appendChild(el("li", "", formatInline(b)));
      });
      card.appendChild(ul);
    }
    if (bs.instagramUrl) {
      var embedBox = el("div", "best-sample-embed");
      embedBox.appendChild(getOrCreateInstagramEmbed(bs.instagramUrl, bs.fallbackCta));
      card.appendChild(embedBox);
    }
    outer.appendChild(card);

    /* Price Comparison Callout */
    if (bs.priceComparison) {
      var pc = bs.priceComparison;
      var pcBox = el("div", "price-compare-callout");
      if (pc.title) {
        pcBox.appendChild(el("h4", "price-compare-title", escapeHtml(t(pc.title))));
      }
      var pcUl = el("ul", "guide-list");
      if (pc.leadBullet) {
        pcUl.appendChild(el("li", "", formatInline(pc.leadBullet)));
      }
      if (pc.compareLinks && pc.compareLinks.length > 0) {
        var cmpLi = document.createElement("li");
        if (pc.compareHeading) {
          cmpLi.appendChild(el("span", "", escapeHtml(t(pc.compareHeading))));
        }
        var subUl = el("ul", "guide-sublist");
        pc.compareLinks.forEach(function (lnk) {
          var subLi = document.createElement("li");
          subLi.appendChild(document.createTextNode(lnk.platform + ": "));
          var a = el("a", "inline-link", escapeHtml(t(lnk.label)));
          var href = lnk.href || (state.lang === "en" ? lnk.hrefEn : lnk.hrefKo);
          a.href = href;
          subLi.appendChild(a);
          subUl.appendChild(subLi);
        });
        cmpLi.appendChild(subUl);
        pcUl.appendChild(cmpLi);
      }
      if (pc.closingBullet) {
        pcUl.appendChild(el("li", "", formatInline(pc.closingBullet)));
      }
      pcBox.appendChild(pcUl);
      outer.appendChild(pcBox);
    }

    /* Claim Wording Small Note */
    if (bs.claimNote) {
      outer.appendChild(el("div", "claim-wording-note", formatInline(bs.claimNote)));
    }

    return outer;
  }

  /* ---------- Safe storage helpers ---------- */
  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (e) {
      /* ignore storage errors (private mode / restricted file://) */
    }
  }

  function saveGiftReturnState() {
    try {
      var payload = {
        page: pageId,
        scrollY: window.scrollY || window.pageYOffset || 0,
        brand: state.giftBrandFilter || "all",
        lang: state.lang || "ko"
      };
      window.sessionStorage.setItem(SESSION_GIFT_RETURN_KEY, JSON.stringify(payload));
    } catch (e) {
      /* ignore sessionStorage errors */
    }
  }

  function readGiftReturnState() {
    try {
      var raw = window.sessionStorage.getItem(SESSION_GIFT_RETURN_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || parsed.page !== pageId) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function clearGiftReturnState() {
    try {
      window.sessionStorage.removeItem(SESSION_GIFT_RETURN_KEY);
    } catch (e) {
      /* ignore */
    }
  }

  function setScrollRestoration(mode) {
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = mode;
      }
    } catch (e) {
      /* ignore */
    }
  }

  function restoreGiftReturnState(fromBfcache) {
    var saved = readGiftReturnState();
    if (!saved) return;

    setScrollRestoration("manual");

    var desiredLang = getUrlLang() || (saved.lang === "en" || saved.lang === "ko" ? saved.lang : state.lang);
    var desiredBrand = saved.brand || "all";
    var needsRender = false;

    if (desiredLang !== state.lang) {
      state.lang = desiredLang;
      document.documentElement.lang = desiredLang;
      safeSet(STORAGE_LANG_KEY, desiredLang);
      needsRender = true;
    }
    if (desiredBrand !== state.giftBrandFilter) {
      state.giftBrandFilter = desiredBrand;
      needsRender = true;
    }
    if (needsRender) {
      render();
    }

    var targetY = typeof saved.scrollY === "number" && saved.scrollY >= 0 ? saved.scrollY : 0;
    window.scrollTo(0, targetY);
    window.requestAnimationFrame(function () {
      window.scrollTo(0, targetY);
      window.setTimeout(function () {
        window.scrollTo(0, targetY);
        clearGiftReturnState();
        setScrollRestoration("auto");
      }, 120);
    });
  }

  /* ---------- Language resolution ---------- */
  function getUrlLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var l = params.get("lang");
      if (l === "ko" || l === "kr") return "ko";
      if (l === "en") return "en";
    } catch (e) {
      var m = /[?&]lang=(ko|kr|en)(?:&|$)/.exec(window.location.search || "");
      if (m) return m[1] === "en" ? "en" : "ko";
    }
    return null;
  }

  function resolveInitialLang() {
    var fromUrl = getUrlLang();
    if (fromUrl) {
      safeSet(STORAGE_LANG_KEY, fromUrl);
      return fromUrl;
    }
    var fromStorage = safeGet(STORAGE_LANG_KEY);
    if (fromStorage === "ko" || fromStorage === "en") {
      return fromStorage;
    }
    return "ko";
  }

  function updateUrlLang(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState(null, "", url.toString());
    } catch (e) {
      /* ignore on restricted file:// environments */
    }
  }

  function buildPageHref(baseHref) {
    if (state.lang === "en") {
      return baseHref + "?lang=en";
    }
    return baseHref;
  }

  /* ---------- Checklist persistence ---------- */
  function loadChecks() {
    var raw = safeGet(STORAGE_CHECK_PREFIX + pageId);
    if (!raw) return {};
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveChecks() {
    try {
      safeSet(STORAGE_CHECK_PREFIX + pageId, JSON.stringify(state.checks));
    } catch (e) {
      /* ignore */
    }
  }

  /* ---------- Text localization & safe inline formatting ---------- */
  function t(pair) {
    if (!pair) return "";
    if (typeof pair === "string") return pair;
    return pair[state.lang] !== undefined ? pair[state.lang] : (pair.ko || "");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(pair) {
    var raw = escapeHtml(t(pair));
    /* Markdown-style links: [label](href) */
    raw = raw.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      function (_, label, href) {
        var resolvedHref = href;
        var extraAttrs = "";
        if (/^[a-z0-9\-]+\.html(?:#[a-z0-9\-]+)?$/i.test(href)) {
          var parts = href.split("#");
          resolvedHref = buildPageHref(parts[0]) + (parts[1] ? "#" + parts[1] : "");
        } else if (href === "#part-1" || href === "#part-2") {
          extraAttrs = ' data-jump-part="' + href.slice(1) + '"';
        } else if (/^https?:\/\//i.test(href)) {
          extraAttrs = ' target="_blank" rel="noopener noreferrer"';
        }
        return '<a class="inline-link" href="' + resolvedHref + '"' + extraAttrs + ">" + label + "</a>";
      }
    );
    /* Auto-link bare email addresses as mailto: */
    raw = raw.replace(
      /(^|[\s:(])([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/g,
      '$1<a class="inline-link" href="mailto:$2">$2</a>'
    );
    /* Inline code: `text` */
    raw = raw.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    /* Bold: **text** */
    raw = raw.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    /* Italic: *text* */
    raw = raw.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    /* Visible placeholder highlighting: [UPPER_CASE_TOKEN] */
    raw = raw.replace(
      /\[([A-Z0-9_]{3,})\]/g,
      '<span class="placeholder-token">[$1]</span>'
    );
    return raw;
  }

  /* ---------- Reusable DOM helpers ---------- */
  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function getOrCreateVideo(src) {
    if (videoCache[src]) {
      return videoCache[src];
    }
    var video = document.createElement("video");
    video.setAttribute("controls", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("preload", "metadata");
    video.src = src;
    videoCache[src] = video;
    return video;
  }

  function createLangToggle() {
    var wrap = el("div", "lang-toggle");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", t(data.ui.langToggleAria));

    var koBtn = el("button", "lang-btn" + (state.lang === "ko" ? " is-active" : ""), "KR");
    koBtn.type = "button";
    koBtn.setAttribute("aria-pressed", state.lang === "ko" ? "true" : "false");
    koBtn.addEventListener("click", function () {
      setLanguage("ko");
    });

    var enBtn = el("button", "lang-btn" + (state.lang === "en" ? " is-active" : ""), "EN");
    enBtn.type = "button";
    enBtn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
    enBtn.addEventListener("click", function () {
      setLanguage("en");
    });

    wrap.appendChild(koBtn);
    wrap.appendChild(enBtn);
    return wrap;
  }

  function createFooter() {
    var footer = el("footer", "site-footer");
    footer.innerHTML = formatInline(data.meta.footer);
    return footer;
  }

  function getCategory(id) {
    if (id === "campaign" && data.campaign) return data.campaign;
    if (id === "sponsorship" && data.sponsorship) return data.sponsorship;
    for (var i = 0; i < data.categories.length; i++) {
      if (data.categories[i].id === id) return data.categories[i];
    }
    return null;
  }

  function getSharedFbyGallery() {
    if (!data.common || !data.common.groundRule || !data.common.groundRule.blocks) return null;
    for (var i = 0; i < data.common.groundRule.blocks.length; i++) {
      if (data.common.groundRule.blocks[i].imageGallery) {
        return data.common.groundRule.blocks[i].imageGallery;
      }
    }
    return null;
  }

  function createFbyGallery(imageGallery) {
    if (!imageGallery) return null;
    var gWrap = el("div", "fby-gallery");
    if (data.ui.tapToZoomHint) {
      gWrap.appendChild(el("p", "fby-gallery-hint", escapeHtml(t(data.ui.tapToZoomHint))));
    }
    if (imageGallery.phone && imageGallery.phone.length > 0) {
      var phoneTrack = el("div", "fby-phone-grid");
      imageGallery.phone.forEach(function (item) {
        phoneTrack.appendChild(createLightboxFigure(item, "fby-shot-card is-phone"));
      });
      gWrap.appendChild(phoneTrack);
    }
    if (imageGallery.desktop) {
      var pcWrap = el("div", "fby-pc-wrap");
      pcWrap.appendChild(createLightboxFigure(imageGallery.desktop, "fby-shot-card is-desktop"));
      gWrap.appendChild(pcWrap);
    }
    return gWrap;
  }

  function createCouponConditionsBox(allowBrandingAddendum) {
    var cc = data.common && data.common.couponConditions;
    if (!cc) return null;
    var box = el("div", "coupon-conditions-box");
    if (cc.title) {
      box.appendChild(el("h4", "coupon-conditions-title", formatInline(cc.title)));
    }
    if (cc.bullets && cc.bullets.length > 0) {
      var ul = el("ul", "guide-list");
      cc.bullets.forEach(function (b) {
        ul.appendChild(el("li", "", formatInline(b)));
      });
      box.appendChild(ul);
    }
    if (allowBrandingAddendum && pageId === "branding" && cc.brandingAddendum) {
      var noteP = el("p", "coupon-conditions-addendum");
      var link = el("a", "inline-link", formatInline(cc.brandingAddendum));
      link.href = "#br-app-coupon-box";
      link.setAttribute("data-jump-part", "part-1");
      link.setAttribute("data-jump-target", "br-app-coupon-box");
      noteP.appendChild(link);
      box.appendChild(noteP);
    }
    return box;
  }

  /* ---------- Render Landing Page ---------- */
  function renderLanding() {
    document.title = t(data.meta.siteName);
    var frag = document.createDocumentFragment();

    /* Sticky Top Bar */
    var header = el("header", "topbar");
    var inner = el("div", "topbar-inner");
    var row = el("div", "topbar-row");
    var left = el("div", "topbar-left");
    left.appendChild(el("span", "brand-mark", "YAMI"));
    left.appendChild(el("h1", "topbar-title", escapeHtml(t(data.meta.siteName))));
    row.appendChild(left);
    row.appendChild(createLangToggle());
    inner.appendChild(row);
    header.appendChild(inner);
    frag.appendChild(header);

    /* Main */
    var main = el("main", "container");

    var hero = el("section", "landing-hero");
    hero.appendChild(el("h1", "", escapeHtml(t(data.meta.landingTitle))));
    hero.appendChild(el("p", "", escapeHtml(t(data.meta.landingSubtitle))));

    /* 2-Step Flow (STEP 1 Required -> STEP 2 Optional) */
    var stepFlow = el("div", "step-flow");

    var step1 = el("button", "step-card is-step1");
    step1.type = "button";
    var s1Top = el("div", "step-card-top");
    s1Top.appendChild(el("span", "step-badge is-required", escapeHtml(t(data.ui.badgeRequiredPill))));
    step1.appendChild(s1Top);
    step1.appendChild(el("div", "step-card-title", escapeHtml(t(data.meta.step1Title))));
    step1.appendChild(el("div", "step-card-sub", escapeHtml(t(data.meta.step1Subtitle))));
    step1.addEventListener("click", function () {
      scrollToId("category-list");
    });

    var stepArrow = el("div", "step-arrow", "&rarr;");
    stepArrow.setAttribute("aria-hidden", "true");

    var step2 = el("a", "step-card is-step2");
    step2.href = buildPageHref(data.affiliate ? data.affiliate.href : "affiliate.html");
    var s2Top = el("div", "step-card-top");
    s2Top.appendChild(el("span", "step-badge is-optional", escapeHtml(t(data.ui.badgeOptionalPill))));
    step2.appendChild(s2Top);
    step2.appendChild(el("div", "step-card-title", escapeHtml(t(data.meta.step2Title))));
    step2.appendChild(el("div", "step-card-sub", escapeHtml(t(data.meta.step2Subtitle))));

    stepFlow.appendChild(step1);
    stepFlow.appendChild(stepArrow);
    stepFlow.appendChild(step2);
    hero.appendChild(stepFlow);

    hero.appendChild(el("div", "landing-tip", formatInline(data.meta.landingTip)));
    main.appendChild(hero);

    /* Category List (6 cards in balanced 2-col desktop / 1-col mobile grid) */
    var catSection = el("section", "category-section");
    catSection.id = "category-list";
    catSection.appendChild(
      el("h2", "section-heading-sm", escapeHtml(t(data.meta.landingCategoriesHeading)))
    );

    var grid = el("div", "category-grid");
    var allCards = data.categories.slice();
    if (data.campaign) {
      allCards.push(data.campaign);
    }

    allCards.forEach(function (cat) {
      var isReady = cat.status === "ready";
      var isCamp = !!cat.isCampaign;
      var card = el(
        "a",
        "category-card" + (isReady ? "" : " is-coming-soon") + (isCamp ? " is-campaign-card" : "")
      );
      card.href = buildPageHref(cat.href);

      var top = el("div", "category-card-top");
      var textWrap = el("div", "");
      textWrap.appendChild(el("h2", "", escapeHtml(t(cat.title))));
      textWrap.appendChild(el("p", "", escapeHtml(t(cat.summary))));
      top.appendChild(textWrap);

      var badgeClass = isCamp ? "is-campaign" : (isReady ? "is-ready" : "is-soon");
      var badgePair = isCamp
        ? data.ui.campaignCardBadge
        : (isReady ? data.ui.availableBadge : data.ui.comingSoonBadge);
      top.appendChild(el("span", "status-badge " + badgeClass, escapeHtml(t(badgePair))));
      card.appendChild(top);

      var foot = el("div", "category-card-foot");
      foot.appendChild(el("span", "", escapeHtml(t(isReady ? data.ui.availableBadge : data.ui.goToPart2Cta))));
      foot.appendChild(el("span", "", "&rarr;"));
      card.appendChild(foot);

      grid.appendChild(card);
    });
    catSection.appendChild(grid);
    main.appendChild(catSection);

    /* Neutral Post-Upload Creator Program Card (below category list) */
    if (data.affiliate) {
      var cpCard = el("a", "creator-program-card");
      cpCard.href = buildPageHref(data.affiliate.href);

      var cpLeft = el("div", "creator-program-left");
      var cpTitleRow = el("div", "creator-program-title-row");
      cpTitleRow.appendChild(el("span", "creator-program-icon", "&#128279;"));
      cpTitleRow.appendChild(el("h2", "", escapeHtml(t(data.ui.affiliateCardTitle))));
      cpTitleRow.appendChild(
        el("span", "step-badge is-optional", escapeHtml(t(data.ui.badgeOptionalPill)))
      );
      cpLeft.appendChild(cpTitleRow);
      cpLeft.appendChild(el("p", "creator-program-body", escapeHtml(t(data.ui.affiliateCardBody))));

      var cpRight = el(
        "div",
        "creator-program-cta",
        escapeHtml(t(data.ui.affiliateCardCta)) + " &rarr;"
      );

      cpCard.appendChild(cpLeft);
      cpCard.appendChild(cpRight);
      main.appendChild(cpCard);
    }

    frag.appendChild(main);
    frag.appendChild(createFooter());

    appEl.innerHTML = "";
    appEl.appendChild(frag);
  }

  /* ---------- Shared Video Block Renderer ---------- */
  function createVideoBlock(videos, videoNote, videoLayout, videoAlert) {
    var vBlock = el("div", "video-block");
    var vHead = el("div", "video-block-head");
    var vLabel = el("span", "video-block-label");
    vLabel.appendChild(el("span", "video-dot"));
    vLabel.appendChild(document.createTextNode(t(data.ui.referenceVideo)));
    vHead.appendChild(vLabel);

    if (videoNote) {
      vHead.appendChild(el("span", "video-note", escapeHtml(t(videoNote))));
    }
    vBlock.appendChild(vHead);

    var gridClass = "video-grid";
    if (videoLayout === "row" && videos.length === 2) {
      gridClass += " is-row-2";
    } else if (videos.length > 1 && videoLayout !== "stack") {
      gridClass += " is-multi";
    }
    var vGrid = el("div", gridClass);
    videos.forEach(function (vid, idx) {
      var item = el("div", "video-item");
      if (vid.label) {
        item.appendChild(el("div", "video-item-label", escapeHtml(t(vid.label))));
      } else if (videos.length > 1) {
        item.appendChild(
          el("div", "video-item-label", escapeHtml(t(data.ui.videoClipLabel) + " " + (idx + 1)))
        );
      }
      var videoEl = getOrCreateVideo(vid.src);
      videoEl.textContent = t(data.ui.videoUnsupported);
      item.appendChild(videoEl);
      if (vid.caption) {
        item.appendChild(el("div", "video-item-caption", formatInline(vid.caption)));
      }
      vGrid.appendChild(item);
    });
    vBlock.appendChild(vGrid);

    if (videoAlert) {
      vBlock.appendChild(el("div", "video-alert-box", formatInline(videoAlert)));
    }
    return vBlock;
  }

  /* ---------- Render Section Card (shared by Part 1 & Part 2) ---------- */
  function renderSectionCard(sec) {
    if (sec.comingSoon) {
      var miniSoon = el("article", "coming-soon-card is-compact");
      miniSoon.id = sec.id;
      var sHead = el("div", "card-header");
      sHead.appendChild(el("h3", "card-title", escapeHtml(t(sec.title))));
      sHead.appendChild(el("span", "status-badge is-soon", escapeHtml(t(data.ui.comingSoonBadge))));
      miniSoon.appendChild(sHead);
      if (sec.body) {
        miniSoon.appendChild(el("p", "", formatInline(sec.body)));
      }
      return miniSoon;
    }

    var card = el("article", "guide-card");
    card.id = sec.id;

    /* Title + optional badge */
    var head = el("div", "card-header");
    head.appendChild(el("h3", "card-title", escapeHtml(t(sec.title))));

    if (sec.badge === "required") {
      head.appendChild(el("span", "req-badge is-required", escapeHtml(t(data.ui.badgeRequired))));
    } else if (sec.badge === "optional") {
      head.appendChild(el("span", "req-badge is-optional", escapeHtml(t(data.ui.badgeOptional))));
    } else if (sec.badge === "promo") {
      head.appendChild(el("span", "req-badge is-promo", escapeHtml(t(data.ui.badgePromo))));
    }
    card.appendChild(head);

    /* Optional Purchase Notice Box (directly after title, before reference videos) */
    if (sec.purchaseNotice && sec.purchaseNotice.lines && sec.purchaseNotice.lines.length > 0) {
      var pn = el("div", "dont-callout-box");
      pn.style.marginTop = "0";
      pn.style.marginBottom = "18px";
      sec.purchaseNotice.lines.forEach(function (line) {
        pn.appendChild(el("p", "", formatInline(line)));
      });
      if (sec.purchaseNotice.buttonUrl && sec.purchaseNotice.buttonLabel) {
        var pnBtn = el("a", "cta-btn is-primary", escapeHtml(t(sec.purchaseNotice.buttonLabel)) + " &rarr;");
        pnBtn.href = sec.purchaseNotice.buttonUrl;
        pnBtn.target = "_blank";
        pnBtn.rel = "noopener";
        pnBtn.style.marginTop = "12px";
        pn.appendChild(pnBtn);
      }
      card.appendChild(pn);
    }

    /* Optional Best Sample Video + Price Comparison + Claim Note (before existing reference videos) */
    if (sec.bestSample) {
      card.appendChild(renderBestSampleBlock(sec.bestSample));
    }

    /* Reference Videos */
    if (sec.videos && sec.videos.length > 0) {
      card.appendChild(createVideoBlock(sec.videos, sec.videoNote, sec.videoLayout, sec.videoAlert));
    }

    /* Optional Product Feature Block (right after reference video, before bullets) */
    if (sec.featureBlock) {
      var fb = el("div", "feature-block");
      fb.appendChild(el("h4", "", escapeHtml(t(sec.featureBlock.heading))));
      var fbUl = el("ul", "guide-list");
      sec.featureBlock.bullets.forEach(function (b) {
        fbUl.appendChild(el("li", "", formatInline(b)));
      });
      fb.appendChild(fbUl);
      if (sec.featureBlock.note) {
        fb.appendChild(el("blockquote", "feature-block-note", formatInline(sec.featureBlock.note)));
      }
      card.appendChild(fb);
    }

    /* Optional Table Section placed before bullets (e.g., Video Flow table) */
    if (sec.flowTable) {
      if (sec.flowTable.heading) {
        card.appendChild(el("h4", "section-subhead", escapeHtml(t(sec.flowTable.heading))));
      }
      var fWrap = el("div", "table-wrap");
      var fTable = el("table", "guide-table");
      var fThead = el("thead");
      var fHeadTr = el("tr");
      sec.flowTable.headers.forEach(function (h) {
        fHeadTr.appendChild(el("th", "", escapeHtml(t(h))));
      });
      fThead.appendChild(fHeadTr);
      fTable.appendChild(fThead);

      var fTbody = el("tbody");
      sec.flowTable.rows.forEach(function (row) {
        var tr = el("tr");
        row.forEach(function (cell) {
          tr.appendChild(el("td", "", formatInline(cell)));
        });
        fTbody.appendChild(tr);
      });
      fTable.appendChild(fTbody);
      fWrap.appendChild(fTable);
      card.appendChild(fWrap);
    }

    /* Optional lead paragraph */
    if (sec.lead) {
      card.appendChild(el("p", "card-lead", formatInline(sec.lead)));
    }

    /* Optional Highlighted Callout Box (reuses existing .ground-rule-box style) */
    if (sec.highlightCallout) {
      var hc = el("div", "ground-rule-box");
      if (sec.highlightCallout.title) {
        hc.appendChild(el("h4", "ground-rule-title", escapeHtml(t(sec.highlightCallout.title))));
      }
      if (sec.highlightCallout.body) {
        hc.appendChild(el("p", "card-lead", formatInline(sec.highlightCallout.body)));
      }
      if (sec.highlightCallout.bullets && sec.highlightCallout.bullets.length > 0) {
        var hcUl = el("ul", "guide-list");
        sec.highlightCallout.bullets.forEach(function (b) {
          hcUl.appendChild(el("li", "", formatInline(b)));
        });
        hc.appendChild(hcUl);
      }
      if (sec.highlightCallout.closing) {
        hc.appendChild(el("p", "card-note-after", formatInline(sec.highlightCallout.closing)));
      }
      card.appendChild(hc);
    }

    /* Optional bullets heading */
    if (sec.bulletsHeading) {
      card.appendChild(el("h4", "section-subhead", escapeHtml(t(sec.bulletsHeading))));
    }

    /* Bullets */
    if (sec.bullets && sec.bullets.length > 0) {
      var ul = el("ul", "guide-list");
      sec.bullets.forEach(function (b) {
        ul.appendChild(el("li", "", formatInline(b)));
      });
      card.appendChild(ul);
    }

    /* Optional Shared $10 Coupon Conditions Box (e.g., Common Guide ④) */
    if (sec.embedCouponConditions) {
      var ccBox = createCouponConditionsBox(true);
      if (ccBox) card.appendChild(ccBox);
    }

    /* Optional Reference Video Sub-Cards (each video in its own card with notes) */
    if (sec.refCards && sec.refCards.items && sec.refCards.items.length > 0) {
      if (sec.refCards.heading) {
        card.appendChild(el("h4", "section-subhead", escapeHtml(t(sec.refCards.heading))));
      }
      var listWrap = el("div", "ref-cards-list");
      sec.refCards.items.forEach(function (rc) {
        var rCard = el("div", "ref-subcard");
        if (rc.id) rCard.id = rc.id;
        rCard.appendChild(el("h5", "ref-subcard-title", escapeHtml(t(rc.title))));

        var rBody = el("div", "ref-subcard-body");
        if (rc.videoSrc) {
          var mediaWrap = el("div", "ref-subcard-media");
          var vEl = getOrCreateVideo(rc.videoSrc);
          vEl.textContent = t(data.ui.videoUnsupported);
          mediaWrap.appendChild(vEl);
          rBody.appendChild(mediaWrap);
        }

        if (rc.bullets && rc.bullets.length > 0) {
          var rUl = el("ul", "guide-list");
          rc.bullets.forEach(function (b) {
            rUl.appendChild(el("li", "", formatInline(b)));
          });
          rBody.appendChild(rUl);
        }

        rCard.appendChild(rBody);
        listWrap.appendChild(rCard);
      });
      card.appendChild(listWrap);
    }

    /* Optional Don't / Warning Callout Box */
    if (sec.warningBox && sec.warningBox.lines && sec.warningBox.lines.length > 0) {
      var wb = el("div", "dont-callout-box");
      sec.warningBox.lines.forEach(function (line) {
        wb.appendChild(el("p", "", formatInline(line)));
      });
      card.appendChild(wb);
    }

    /* Optional Sub-block (e.g., Product vs Platform balance) */
    if (sec.subblock) {
      var sub = el("div", "card-subblock");
      sub.appendChild(el("h4", "", escapeHtml(t(sec.subblock.heading))));
      var subUl = el("ul", "guide-list");
      sec.subblock.bullets.forEach(function (b) {
        subUl.appendChild(el("li", "", formatInline(b)));
      });
      sub.appendChild(subUl);
      card.appendChild(sub);
    }

    /* Optional Numbered Steps (e.g., Sponsorship 6 Must-Dos) */
    if (sec.numberedSteps && sec.numberedSteps.length > 0) {
      var ol = el("ol", "guide-steps");
      sec.numberedSteps.forEach(function (step, idx) {
        var li = el("li", "guide-step-item");
        li.appendChild(el("span", "guide-step-num", String(idx + 1)));
        var stepText = step && step.text ? step.text : step;
        var bodyDiv = el("div", "guide-step-body");
        bodyDiv.appendChild(el("div", "guide-step-text", formatInline(stepText)));
        if (step && step.embedCouponConditions) {
          var stepCcBox = createCouponConditionsBox(false);
          if (stepCcBox) bodyDiv.appendChild(stepCcBox);
        }
        li.appendChild(bodyDiv);
        ol.appendChild(li);
      });
      card.appendChild(ol);
    }

    /* Optional Callout Notes (e.g., FTC disclosure & Part 2 reference tip) */
    if (sec.notes && sec.notes.length > 0) {
      var notesWrap = el("div", "section-notes");
      sec.notes.forEach(function (note) {
        var toneClass = note.tone ? " is-" + note.tone : "";
        notesWrap.appendChild(el("div", "section-note-box" + toneClass, formatInline(note.text)));
      });
      card.appendChild(notesWrap);
    }

    /* Optional Feature Table */
    if (sec.table) {
      var hasEmbeddedGallery = sec.table.rows.some(function (row) {
        return !Array.isArray(row) && row && row.embedFbyGallery;
      });
      var wrap = el("div", "table-wrap" + (hasEmbeddedGallery ? " is-gallery-table-wrap" : ""));
      var table = el("table", "guide-table" + (hasEmbeddedGallery ? " has-embedded-gallery" : ""));
      var thead = el("thead");
      var headTr = el("tr");
      sec.table.headers.forEach(function (h) {
        headTr.appendChild(el("th", "", escapeHtml(t(h))));
      });
      thead.appendChild(headTr);
      table.appendChild(thead);

      var tbody = el("tbody");
      sec.table.rows.forEach(function (row) {
        var cells = Array.isArray(row) ? row : (row && row.cells ? row.cells : []);
        var tr = el("tr");
        cells.forEach(function (cell) {
          tr.appendChild(el("td", "", formatInline(cell)));
        });
        tbody.appendChild(tr);

        if (!Array.isArray(row) && row && row.embedFbyGallery) {
          var sharedGal = getSharedFbyGallery();
          if (sharedGal) {
            var galTr = el("tr", "table-gallery-row");
            var galTd = document.createElement("td");
            galTd.colSpan = sec.table.headers.length;
            galTd.className = "table-gallery-cell";
            galTd.appendChild(createFbyGallery(sharedGal));
            galTr.appendChild(galTd);
            tbody.appendChild(galTr);
          }
        }
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      card.appendChild(wrap);
    }

    /* Optional Timeline Graphic (Part 2 - ①) */
    if (sec.timeline && sec.timeline.length > 0) {
      var tBox = el("div", "timeline-box");
      tBox.appendChild(el("div", "timeline-caption", escapeHtml(t(data.ui.timelineLabel))));
      var tSteps = el("div", "timeline-steps");
      sec.timeline.forEach(function (st) {
        var stepEl = el("div", "timeline-step");
        stepEl.appendChild(el("span", "timeline-num", escapeHtml(st.step)));
        stepEl.appendChild(el("span", "timeline-text", escapeHtml(t(st.label))));
        tSteps.appendChild(stepEl);
      });
      tBox.appendChild(tSteps);
      card.appendChild(tBox);
    }

    /* Optional Highlighted Coupon Box (e.g., Branding > App Branding app-only 1st/2nd order coupons) */
    if (sec.couponBox) {
      var cb = el("div", "coupon-highlight-box");
      if (sec.id) cb.id = sec.id + "-coupon-box";
      if (sec.couponBox.title) {
        cb.appendChild(el("h4", "coupon-highlight-title", escapeHtml(t(sec.couponBox.title))));
      }
      if (sec.couponBox.lead) {
        cb.appendChild(el("p", "card-lead", formatInline(sec.couponBox.lead)));
      }
      if (sec.couponBox.table) {
        var cWrap = el("div", "table-wrap is-stacked-wrap");
        var cTable = el("table", "guide-table is-three-col is-stacked-mobile");
        var cThead = el("thead");
        var cHeadTr = el("tr");
        sec.couponBox.table.headers.forEach(function (h) {
          cHeadTr.appendChild(el("th", "", escapeHtml(t(h))));
        });
        cThead.appendChild(cHeadTr);
        cTable.appendChild(cThead);

        var cTbody = el("tbody");
        sec.couponBox.table.rows.forEach(function (row) {
          var tr = el("tr");
          row.forEach(function (cell, colIdx) {
            var td = el("td", "", formatInline(cell));
            if (colIdx > 0 && sec.couponBox.table.headers[colIdx]) {
              td.setAttribute("data-label", t(sec.couponBox.table.headers[colIdx]));
            }
            tr.appendChild(td);
          });
          cTbody.appendChild(tr);
        });
        cTable.appendChild(cTbody);
        cWrap.appendChild(cTable);
        cb.appendChild(cWrap);
      }
      if (sec.couponBox.bullets && sec.couponBox.bullets.length > 0) {
        var cbUl = el("ul", "guide-list card-bullets-after");
        sec.couponBox.bullets.forEach(function (b) {
          cbUl.appendChild(el("li", "", formatInline(b)));
        });
        cb.appendChild(cbUl);
      }
      card.appendChild(cb);
    }

    /* Optional Shared $10 Coupon Conditions Box at End of Section (e.g., Branding > General Branding, no addendum) */
    if (sec.embedCouponConditionsAtEnd) {
      var endCcBox = createCouponConditionsBox(false);
      if (endCcBox) card.appendChild(endCcBox);
    }

    /* Optional Key Point Callout Box */
    if (sec.keyPoint) {
      var kp = el("div", "key-point-box");
      kp.appendChild(el("div", "key-point-label", escapeHtml(t(data.ui.keyPoint))));
      kp.appendChild(el("p", "key-point-text", formatInline(sec.keyPoint)));
      card.appendChild(kp);
    }

    return card;
  }

  /* ---------- Render Standalone Part 1 Checklist (Sponsorship Page) ---------- */
  function renderSponsorshipChecklist(sponsorshipData) {
    var sec = el("section", "checklist-section is-sponsorship-checklist");
    sec.id = "sponsorship-checklist";

    var card = el("div", "checklist-card");
    var items = sponsorshipData.checklist || [];
    var totalReq = items.length;

    function countChecked() {
      var n = 0;
      for (var i = 0; i < items.length; i++) {
        if (state.checks[items[i].id]) n++;
      }
      return n;
    }

    var head = el("div", "checklist-head");
    head.appendChild(el("h2", "", escapeHtml(t(data.ui.checklistTitle))));

    var controls = el("div", "checklist-controls");
    var progressBadge = el("span", "checklist-progress");
    controls.appendChild(progressBadge);

    var resetBtn = el("button", "checklist-reset", escapeHtml(t(data.ui.checklistReset)));
    resetBtn.type = "button";
    resetBtn.addEventListener("click", function () {
      state.checks = {};
      saveChecks();
      render();
    });
    controls.appendChild(resetBtn);
    head.appendChild(controls);
    card.appendChild(head);

    var barTrack = el("div", "checklist-bar-track");
    barTrack.setAttribute("role", "progressbar");
    barTrack.setAttribute("aria-valuemin", "0");
    barTrack.setAttribute("aria-valuemax", String(totalReq));
    var barFill = el("div", "checklist-bar-fill");
    barTrack.appendChild(barFill);
    card.appendChild(barTrack);

    card.appendChild(el("p", "checklist-sub", escapeHtml(t(data.ui.checklistSubtitle))));

    var readyBanner = el("div", "sponsorship-ready-banner");
    readyBanner.hidden = true;
    readyBanner.appendChild(el("span", "ready-upload-icon", "&#10003;"));
    readyBanner.appendChild(
      el("div", "ready-upload-copy", "<strong>" + escapeHtml(t(sponsorshipData.checklistReadyMessage)) + "</strong>")
    );

    function updateProgress() {
      var done = countChecked();
      var pct = totalReq > 0 ? Math.round((done / totalReq) * 100) : 0;
      var allDone = totalReq > 0 && done === totalReq;

      barFill.style.width = pct + "%";
      barFill.classList.toggle("is-done", allDone);
      barTrack.setAttribute("aria-valuenow", String(done));

      progressBadge.classList.toggle("is-done", allDone);
      if (allDone) {
        progressBadge.textContent =
          "✓ " + t(data.ui.checklistDoneLabel) + " (" + done + " / " + totalReq + ")";
      } else {
        progressBadge.textContent =
          t(data.ui.checklistRequiredLabel) + " " + done + " / " + totalReq;
      }

      if (allDone) {
        readyBanner.hidden = false;
        window.requestAnimationFrame(function () {
          readyBanner.classList.add("is-visible");
        });
      } else {
        readyBanner.classList.remove("is-visible");
        readyBanner.hidden = true;
      }
    }

    var ul = el("ul", "checklist-items");
    items.forEach(function (item) {
      var checked = !!state.checks[item.id];
      var li = el("li", "checklist-item" + (checked ? " is-checked" : ""));
      var label = document.createElement("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = checked;
      cb.addEventListener("change", function () {
        state.checks[item.id] = cb.checked;
        li.classList.toggle("is-checked", cb.checked);
        saveChecks();
        updateProgress();
      });
      label.appendChild(cb);
      label.appendChild(el("span", "checklist-text", formatInline(item.text)));
      li.appendChild(label);
      ul.appendChild(li);
    });
    card.appendChild(ul);

    updateProgress();

    sec.appendChild(card);
    sec.appendChild(readyBanner);
    return sec;
  }

  /* ---------- Render Pre-Upload Checklist ---------- */
  function renderChecklist(category) {
    var sec = el("section", "checklist-section");
    sec.id = "checklist";

    var card = el("div", "checklist-card");

    var pageTopReqItems = category.topChecklist || [];
    var topReqItems = data.common.topChecklist || [];
    var requiredItems = pageTopReqItems
      .concat(topReqItems)
      .concat(category.checklist || [])
      .concat(data.common.checklist || []);
    var optionalItems = (category.optionalChecklist || []).concat(data.common.optionalChecklist || []);
    var totalReq = requiredItems.length;

    function countRequiredChecked() {
      var n = 0;
      for (var i = 0; i < requiredItems.length; i++) {
        if (state.checks[requiredItems[i].id]) n++;
      }
      return n;
    }

    var head = el("div", "checklist-head");
    head.appendChild(el("h2", "", escapeHtml(t(data.ui.checklistTitle))));

    var controls = el("div", "checklist-controls");
    var progressBadge = el("span", "checklist-progress");
    controls.appendChild(progressBadge);

    var resetBtn = el("button", "checklist-reset", escapeHtml(t(data.ui.checklistReset)));
    resetBtn.type = "button";
    resetBtn.addEventListener("click", function () {
      state.checks = {};
      saveChecks();
      render();
    });
    controls.appendChild(resetBtn);
    head.appendChild(controls);
    card.appendChild(head);

    /* Required-only progress bar */
    var barTrack = el("div", "checklist-bar-track");
    barTrack.setAttribute("role", "progressbar");
    barTrack.setAttribute("aria-valuemin", "0");
    barTrack.setAttribute("aria-valuemax", String(totalReq));
    var barFill = el("div", "checklist-bar-fill");
    barTrack.appendChild(barFill);
    card.appendChild(barTrack);

    card.appendChild(el("p", "checklist-sub", escapeHtml(t(data.ui.checklistSubtitle))));

    /* Ready-to-upload card (shown below checklist when ALL required items are checked) */
    var readyCard = el("button", "ready-upload-card");
    readyCard.type = "button";
    readyCard.hidden = true;

    var readyLeft = el("div", "ready-upload-left");
    readyLeft.appendChild(el("span", "ready-upload-icon", "&#10003;"));
    var readyCopy = el(
      "div",
      "ready-upload-copy",
      "<strong>" +
        escapeHtml(t(data.ui.checklistReadyTitle)) +
        "</strong> " +
        escapeHtml(t(data.ui.checklistReadyBody))
    );
    readyLeft.appendChild(readyCopy);

    var readyCta = el(
      "span",
      "ready-upload-cta",
      escapeHtml(t(data.ui.checklistReadyCta)) + " &rarr;"
    );

    readyCard.appendChild(readyLeft);
    readyCard.appendChild(readyCta);
    readyCard.addEventListener("click", function () {
      setActivePart("part-2");
      scrollToId("common-6");
    });

    function updateProgress() {
      var done = countRequiredChecked();
      var pct = totalReq > 0 ? Math.round((done / totalReq) * 100) : 0;
      var allDone = totalReq > 0 && done === totalReq;

      barFill.style.width = pct + "%";
      barFill.classList.toggle("is-done", allDone);
      barTrack.setAttribute("aria-valuenow", String(done));

      progressBadge.classList.toggle("is-done", allDone);
      if (allDone) {
        progressBadge.textContent =
          "✓ " + t(data.ui.checklistDoneLabel) + " (" + done + " / " + totalReq + ")";
      } else {
        progressBadge.textContent =
          t(data.ui.checklistRequiredLabel) + " " + done + " / " + totalReq;
      }

      if (allDone) {
        readyCard.hidden = false;
        window.requestAnimationFrame(function () {
          readyCard.classList.add("is-visible");
        });
      } else {
        readyCard.classList.remove("is-visible");
        readyCard.hidden = true;
      }
    }

    function renderGroup(groupTitlePair, items, isOptionalGroup) {
      if (!items || items.length === 0) return;
      var grp = el("div", "checklist-group" + (isOptionalGroup ? " is-optional-group" : ""));
      grp.appendChild(el("h3", "checklist-group-title", escapeHtml(t(groupTitlePair))));
      var ul = el("ul", "checklist-items");

      items.forEach(function (item) {
        var checked = !!state.checks[item.id];
        var liClass =
          "checklist-item" +
          (checked ? " is-checked" : "") +
          (isOptionalGroup ? " is-optional" : "");
        var li = el("li", liClass);
        var label = document.createElement("label");

        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = checked;
        cb.addEventListener("change", function () {
          state.checks[item.id] = cb.checked;
          li.classList.toggle("is-checked", cb.checked);
          saveChecks();
          updateProgress();
        });

        var span = el("span", "checklist-text", formatInline(item.text));
        label.appendChild(cb);
        label.appendChild(span);
        li.appendChild(label);
        ul.appendChild(li);
      });

      grp.appendChild(ul);
      card.appendChild(grp);
    }

    var part1GroupTitle = category.isCampaign
      ? data.ui.checklistCampaignGroup
      : data.ui.checklistPart1Group;
    if (pageTopReqItems.length > 0) {
      renderGroup(data.ui.checklistCampaignFirstGroup, pageTopReqItems, false);
    }
    renderGroup(data.ui.checklistTopRequiredGroup, topReqItems, false);
    renderGroup(part1GroupTitle, category.checklist, false);
    renderGroup(data.ui.checklistPart2Group, data.common.checklist, false);
    renderGroup(data.ui.checklistOptionalGroup, optionalItems, true);

    updateProgress();

    sec.appendChild(card);
    sec.appendChild(readyCard);
    return sec;
  }

  /* ---------- Reusable HTML Table Builder ---------- */
  function createTableElement(tableData) {
    var wrap = el("div", "table-wrap");
    var isThreeCol = tableData.headers && tableData.headers.length >= 3;
    var table = el("table", "guide-table" + (isThreeCol ? " is-three-col" : ""));
    var thead = el("thead");
    var headTr = el("tr");
    tableData.headers.forEach(function (h) {
      headTr.appendChild(el("th", "", escapeHtml(t(h))));
    });
    thead.appendChild(headTr);
    table.appendChild(thead);

    var tbody = el("tbody");
    tableData.rows.forEach(function (row) {
      var tr = el("tr");
      row.forEach(function (cell) {
        if (cell && typeof cell === "object" && cell.buttonUrl) {
          var td = document.createElement("td");
          var btnLink = el(
            "a",
            "table-cta-link" + (cell.variant === "secondary" ? " is-secondary" : ""),
            escapeHtml(t(cell.label))
          );
          btnLink.href = cell.buttonUrl;
          btnLink.target = "_blank";
          btnLink.rel = "noopener noreferrer";
          td.appendChild(btnLink);
          tr.appendChild(td);
        } else {
          tr.appendChild(el("td", "", formatInline(cell)));
        }
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  /* ---------- Render Standalone Affiliate / Creator Program Page ---------- */
  function renderAffiliatePage(aff) {
    document.title = t(aff.pageTitle) + " · " + t(data.meta.siteName);
    var frag = document.createDocumentFragment();

    /* Sticky Top Bar (no Part 1 / Part 2 tabs; jump menu for its sections) */
    var header = el("header", "topbar");
    var inner = el("div", "topbar-inner");

    var row = el("div", "topbar-row");
    var left = el("div", "topbar-left");

    var back = el("a", "back-link", "&larr;");
    back.href = buildPageHref("index.html");
    back.setAttribute("aria-label", t(data.ui.backToHome));
    back.setAttribute("title", t(data.ui.backToHome));
    left.appendChild(back);

    left.appendChild(el("span", "brand-mark", "YAMI"));
    left.appendChild(el("h1", "topbar-title", escapeHtml(t(aff.topbarTitle))));

    row.appendChild(left);
    row.appendChild(createLangToggle());
    inner.appendChild(row);

    /* Second Row: Section jump menu */
    var nav = el("div", "topbar-nav is-single-action");
    nav.appendChild(el("span", "topbar-nav-hint", escapeHtml(t(aff.navHint))));

    var jumpWrap = el("div", "jump-menu-wrap");
    var jumpBtn = el("button", "jump-btn", escapeHtml(t(data.ui.jumpMenuButton)) + " &#9662;");
    jumpBtn.type = "button";
    jumpBtn.setAttribute("aria-expanded", "false");
    jumpBtn.setAttribute("aria-haspopup", "true");

    var popover = el("nav", "jump-popover");
    popover.setAttribute("aria-label", t(data.ui.jumpMenuTitle));
    popover.hidden = true;

    popover.appendChild(el("div", "jump-group-label", escapeHtml(t(data.ui.jumpMenuTitle))));
    aff.sections.forEach(function (sec) {
      var btn = el("button", "jump-item", escapeHtml(t(sec.title)));
      btn.type = "button";
      btn.addEventListener("click", function () {
        state.jumpOpen = false;
        popover.hidden = true;
        jumpBtn.setAttribute("aria-expanded", "false");
        scrollToId(sec.id);
      });
      popover.appendChild(btn);
    });
    if (aff.checklist && aff.checklist.length > 0) {
      var chkBtn = el("button", "jump-item", escapeHtml(t(data.ui.checklistTitle)));
      chkBtn.type = "button";
      chkBtn.addEventListener("click", function () {
        state.jumpOpen = false;
        popover.hidden = true;
        jumpBtn.setAttribute("aria-expanded", "false");
        scrollToId("checklist");
      });
      popover.appendChild(chkBtn);
    }

    jumpBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      state.jumpOpen = !state.jumpOpen;
      popover.hidden = !state.jumpOpen;
      jumpBtn.setAttribute("aria-expanded", state.jumpOpen ? "true" : "false");
    });

    jumpWrap.appendChild(jumpBtn);
    jumpWrap.appendChild(popover);
    nav.appendChild(jumpWrap);
    inner.appendChild(nav);
    header.appendChild(inner);
    frag.appendChild(header);

    /* Main Content */
    var main = el("main", "container");

    var pHead = el("div", "part-header");
    pHead.appendChild(el("span", "part-eyebrow", escapeHtml(t(aff.eyebrow))));
    pHead.appendChild(el("h2", "part-title", escapeHtml(t(aff.pageTitle))));
    pHead.appendChild(el("p", "part-intro", formatInline(aff.intro)));
    if (aff.deadlineNote) {
      pHead.appendChild(el("div", "deadline-callout", formatInline(aff.deadlineNote)));
    }
    main.appendChild(pHead);

    aff.sections.forEach(function (sec) {
      var card = el("article", "guide-card");
      card.id = sec.id;

      var head = el("div", "card-header");
      head.appendChild(el("h3", "card-title", escapeHtml(t(sec.title))));
      card.appendChild(head);

      if (sec.lead) {
        card.appendChild(el("p", "card-lead", formatInline(sec.lead)));
      }

      /* Tables (single or multiple) */
      if (sec.tables && sec.tables.length > 0) {
        sec.tables.forEach(function (tbl) {
          if (tbl.heading) {
            card.appendChild(el("h4", "section-subhead", escapeHtml(t(tbl.heading))));
          }
          if (tbl.note) {
            card.appendChild(el("p", "card-note-after", formatInline(tbl.note)));
          }
          card.appendChild(createTableElement(tbl));
        });
      }

      /* Prominent Tap-Friendly CTA Buttons */
      if (sec.ctaButtons && sec.ctaButtons.length > 0) {
        var btnGroup = el("div", "cta-button-group");
        sec.ctaButtons.forEach(function (b) {
          var a = el(
            "a",
            "cta-btn " + (b.variant === "primary" ? "is-primary" : "is-secondary"),
            escapeHtml(t(b.label)) + " &rarr;"
          );
          a.href = b.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          btnGroup.appendChild(a);
        });
        card.appendChild(btnGroup);
      }

      if (sec.noteAfter) {
        card.appendChild(el("p", "card-note-after", formatInline(sec.noteAfter)));
      }

      /* Ordered Steps (e.g., 5-step sign-up) */
      if (sec.steps && sec.steps.length > 0) {
        var ol = el("ol", "guide-steps");
        sec.steps.forEach(function (st, idx) {
          var li = el("li", "guide-step-item");
          li.appendChild(el("span", "guide-step-num", String(idx + 1)));
          li.appendChild(el("div", "guide-step-body", formatInline(st)));
          ol.appendChild(li);
        });
        card.appendChild(ol);
      }

      /* Bullets (or Icon list, with optional nested subBullets) */
      if (sec.bullets && sec.bullets.length > 0) {
        var ulClass = "guide-list" + (sec.iconList ? " is-icon-list" : "") + (sec.tables ? " card-bullets-after" : "");
        var ul = el("ul", ulClass);
        sec.bullets.forEach(function (b) {
          var li = el("li", "", formatInline(b));
          if (b && b.subBullets && b.subBullets.length > 0) {
            var subUl = el("ul", "guide-sublist");
            b.subBullets.forEach(function (sb) {
              subUl.appendChild(el("li", "", formatInline(sb)));
            });
            li.appendChild(subUl);
          }
          ul.appendChild(li);
        });
        card.appendChild(ul);
      }

      /* FAQ Items */
      if (sec.faq && sec.faq.length > 0) {
        var fList = el("div", "faq-list");
        sec.faq.forEach(function (item) {
          var fBox = el("div", "faq-item");
          fBox.appendChild(el("p", "faq-q", formatInline(item.q)));
          fBox.appendChild(el("p", "faq-a", formatInline(item.a)));
          fList.appendChild(fBox);
        });
        card.appendChild(fList);
      }

      main.appendChild(card);
    });

    if (aff.keyPoint) {
      var kp = el("div", "key-point-box part-key-point");
      kp.appendChild(el("div", "key-point-label", escapeHtml(t(data.ui.keyPoint))));
      kp.appendChild(el("p", "key-point-text", formatInline(aff.keyPoint)));
      main.appendChild(kp);
    }

    var affTopItems = data.common.topChecklist || [];
    var affAllChecklist = affTopItems.concat(aff.checklist || []);
    if (affAllChecklist.length > 0) {
      var chkSec = el("section", "checklist-section");
      chkSec.id = "checklist";
      var chkCard = el("div", "checklist-card");
      var total = affAllChecklist.length;

      function countAffChecked() {
        var n = 0;
        for (var i = 0; i < affAllChecklist.length; i++) {
          if (state.checks[affAllChecklist[i].id]) n++;
        }
        return n;
      }

      var cHead = el("div", "checklist-head");
      cHead.appendChild(el("h2", "", escapeHtml(t(data.ui.checklistTitle))));
      var cControls = el("div", "checklist-controls");
      var cProgress = el("span", "checklist-progress");
      function updateAffProgress() {
        cProgress.textContent =
          countAffChecked() + " / " + total + " " + t(data.ui.checklistProgressSuffix);
      }
      updateAffProgress();
      cControls.appendChild(cProgress);

      var cReset = el("button", "checklist-reset", escapeHtml(t(data.ui.checklistReset)));
      cReset.type = "button";
      cReset.addEventListener("click", function () {
        state.checks = {};
        saveChecks();
        render();
      });
      cControls.appendChild(cReset);
      cHead.appendChild(cControls);
      chkCard.appendChild(cHead);
      chkCard.appendChild(el("p", "checklist-sub", escapeHtml(t(data.ui.checklistSubtitle))));

      var cUl = el("ul", "checklist-items");
      affAllChecklist.forEach(function (item) {
        var checked = !!state.checks[item.id];
        var li = el("li", "checklist-item" + (checked ? " is-checked" : ""));
        var label = document.createElement("label");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = checked;
        cb.addEventListener("change", function () {
          state.checks[item.id] = cb.checked;
          li.classList.toggle("is-checked", cb.checked);
          saveChecks();
          updateAffProgress();
        });
        label.appendChild(cb);
        label.appendChild(el("span", "checklist-text", formatInline(item.text)));
        li.appendChild(label);
        cUl.appendChild(li);
      });
      chkCard.appendChild(cUl);
      chkSec.appendChild(chkCard);
      main.appendChild(chkSec);
    }

    frag.appendChild(main);
    frag.appendChild(createFooter());

    appEl.innerHTML = "";
    appEl.appendChild(frag);
  }

  /* ---------- Render Campaign Recommended Products (campaign.html ONLY) ---------- */
  function formatUsd(num) {
    return "$" + Number(num).toFixed(2);
  }

  function renderGiftSetsSection(giftSets) {
    var card = el("article", "guide-card gift-sets-section");
    card.id = giftSets.id || "camp-gift-sets";

    var head = el("div", "card-header");
    head.appendChild(el("h3", "card-title", escapeHtml(t(giftSets.title))));
    card.appendChild(head);

    if (giftSets.intro) {
      card.appendChild(el("p", "card-lead", formatInline(giftSets.intro)));
    }

    /* Priority legend line directly under intro */
    if (giftSets.starLegend) {
      card.appendChild(el("p", "gift-star-legend", formatInline(giftSets.starLegend)));
    }

    /* Highlighted required pre-purchase callout */
    if (giftSets.requiredCallout && giftSets.requiredCallout.text) {
      var reqBox = el("div", "gift-required-callout");
      reqBox.appendChild(
        el("span", "step-badge is-required gift-required-pill", escapeHtml(t(data.ui.badgeRequiredPill)))
      );
      reqBox.appendChild(el("p", "gift-required-text", formatInline(giftSets.requiredCallout.text)));
      card.appendChild(reqBox);
    }

    /* Campaign discount info callout */
    if (giftSets.discountCallout) {
      var dcBox = el("div", "gift-discount-callout");
      if (giftSets.discountCallout.title) {
        dcBox.appendChild(el("h4", "gift-discount-title", escapeHtml(t(giftSets.discountCallout.title))));
      }
      if (giftSets.discountCallout.bullets && giftSets.discountCallout.bullets.length > 0) {
        var dcUl = el("ul", "guide-list");
        giftSets.discountCallout.bullets.forEach(function (b) {
          dcUl.appendChild(el("li", "", formatInline(b)));
        });
        dcBox.appendChild(dcUl);
      }
      card.appendChild(dcBox);
    }

    /* Filter Chips (All, Top picks, plus brand groups — desktop & mobile) */
    var filterBar = el("div", "gift-filter-chips");
    filterBar.setAttribute("role", "group");
    filterBar.setAttribute("aria-label", t(giftSets.title));

    var groupsContainer = el("div", "gift-groups");
    var groupEntries = [];
    var chipButtons = [];

    function applyFilter(filterKey) {
      state.giftBrandFilter = filterKey;
      chipButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-brand") === filterKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
      groupEntries.forEach(function (entry) {
        if (filterKey === "starred") {
          var visibleCount = 0;
          entry.cards.forEach(function (cInfo) {
            var showCard = !!cInfo.isPriority;
            cInfo.node.hidden = !showCard;
            if (showCard) visibleCount++;
          });
          entry.node.hidden = visibleCount === 0;
        } else {
          var showGroup = filterKey === "all" || entry.id === filterKey;
          entry.node.hidden = !showGroup;
          entry.cards.forEach(function (cInfo) {
            cInfo.node.hidden = false;
          });
        }
      });
    }

    var allChip = el("button", "gift-chip", escapeHtml(t(data.ui.giftFilterAll)));
    allChip.type = "button";
    allChip.setAttribute("data-brand", "all");
    allChip.addEventListener("click", function () {
      applyFilter("all");
    });
    filterBar.appendChild(allChip);
    chipButtons.push(allChip);

    var starChip = el("button", "gift-chip is-star-chip", escapeHtml(t(data.ui.giftFilterStarred)));
    starChip.type = "button";
    starChip.setAttribute("data-brand", "starred");
    starChip.addEventListener("click", function () {
      applyFilter("starred");
    });
    filterBar.appendChild(starChip);
    chipButtons.push(starChip);

    var pdpLang = state.lang === "en" ? "en" : "ko";

    (giftSets.groups || []).forEach(function (grp) {
      var chip = el("button", "gift-chip", escapeHtml(t(grp.chipLabel || grp.brand)));
      chip.type = "button";
      chip.setAttribute("data-brand", grp.id);
      chip.addEventListener("click", function () {
        applyFilter(grp.id);
      });
      filterBar.appendChild(chip);
      chipButtons.push(chip);

      var gSec = el("div", "gift-brand-group");
      gSec.setAttribute("data-brand", grp.id);
      gSec.appendChild(el("h4", "gift-brand-heading", escapeHtml(t(grp.brand))));

      var grid = el("div", "gift-cards-grid");
      var cardInfos = [];

      /* Show starred items first within each brand group */
      var sortedItems = (grp.items || []).slice().sort(function (x, y) {
        return (y.priority ? 1 : 0) - (x.priority ? 1 : 0);
      });

      sortedItems.forEach(function (item) {
        var isPriority = !!item.priority;
        var a = el("a", "gift-card" + (isPriority ? " is-priority" : ""));
        a.href = "https://www.yami.com/us/" + pdpLang + "/p/" + item.slug + "/" + item.id;
        a.setAttribute("data-product-id", item.id);
        if (isPriority) a.setAttribute("data-priority", item.priority);
        a.addEventListener("click", saveGiftReturnState);

        var imgWrap = el("div", "gift-card-img-wrap");
        if (isPriority) {
          var badgePair =
            item.priority === "best" ? data.ui.giftStarBest : data.ui.giftStarTrending;
          imgWrap.appendChild(el("span", "gift-star-badge", escapeHtml(t(badgePair))));
        }
        var img = document.createElement("img");
        img.src = item.img;
        img.alt = t(item.title);
        img.loading = "lazy";
        imgWrap.appendChild(img);
        a.appendChild(imgWrap);

        var body = el("div", "gift-card-body");
        body.appendChild(el("span", "gift-card-brand", escapeHtml(t(item.brand || grp.brand))));
        body.appendChild(el("div", "gift-card-title", escapeHtml(t(item.title))));

        if (typeof item.salePrice === "number") {
          var priceBlock = el("div", "gift-card-price");
          var priceRow = el("div", "gift-price-row");
          priceRow.appendChild(el("span", "gift-sale-price", escapeHtml(formatUsd(item.salePrice))));
          if (typeof item.msrp === "number") {
            priceRow.appendChild(el("span", "gift-msrp", escapeHtml(formatUsd(item.msrp))));
            var pct =
              typeof item.discountPct === "number"
                ? item.discountPct
                : Math.round(((item.msrp - item.salePrice) / item.msrp) * 100);
            priceRow.appendChild(el("span", "gift-discount-badge", "-" + pct + "%"));
            priceBlock.appendChild(priceRow);
          } else {
            priceBlock.appendChild(priceRow);
            priceBlock.appendChild(
              el("span", "gift-price-sublabel", escapeHtml(t(data.ui.giftCampaignPriceLabel)))
            );
          }
          body.appendChild(priceBlock);
        }

        body.appendChild(
          el("span", "gift-card-cta", escapeHtml(t(data.ui.giftViewProduct)) + " &rarr;")
        );
        a.appendChild(body);

        grid.appendChild(a);
        cardInfos.push({ node: a, isPriority: isPriority });
      });

      gSec.appendChild(grid);
      groupsContainer.appendChild(gSec);
      groupEntries.push({ id: grp.id, node: gSec, cards: cardInfos });
    });

    card.appendChild(filterBar);
    card.appendChild(groupsContainer);

    applyFilter(state.giftBrandFilter || "all");
    return card;
  }

  /* ---------- Render Category Page ---------- */
  function renderCategoryPage(category) {
    document.title = t(category.title) + " · " + t(data.meta.siteName);
    var frag = document.createDocumentFragment();

    /* Sticky Top Bar */
    var header = el("header", "topbar");
    var inner = el("div", "topbar-inner");

    /* Top Row: Back + Category Name + KR|EN toggle */
    var row = el("div", "topbar-row");
    var left = el("div", "topbar-left");

    var back = el("a", "back-link", "&larr;");
    back.href = buildPageHref("index.html");
    back.setAttribute("aria-label", t(data.ui.backToHome));
    back.setAttribute("title", t(data.ui.backToHome));
    left.appendChild(back);

    left.appendChild(el("span", "brand-mark", "YAMI"));
    left.appendChild(el("h1", "topbar-title", escapeHtml(t(category.title))));

    row.appendChild(left);
    row.appendChild(createLangToggle());
    inner.appendChild(row);

    /* Second Row: Part 1 / Part 2 Tab Switch + Jump-to-section Menu */
    var nav = el("div", "topbar-nav");

    var tabs = el("div", "part-tabs");
    tabs.setAttribute("role", "tablist");

    var part1TabPair = category.part1Tab
      ? category.part1Tab
      : (category.isCampaign ? data.ui.part1CampaignTab : data.ui.part1Tab);
    var part2TabPair = category.part2Tab ? category.part2Tab : data.ui.part2Tab;
    var tab1 = el(
      "button",
      "part-tab" + (state.activePart === "part-1" ? " is-active" : ""),
      escapeHtml(t(part1TabPair))
    );
    tab1.type = "button";
    tab1.setAttribute("role", "tab");
    tab1.setAttribute("data-target-part", "part-1");
    tab1.setAttribute("aria-selected", state.activePart === "part-1" ? "true" : "false");
    tab1.addEventListener("click", function () {
      scrollToId("part-1");
      setActivePart("part-1");
    });

    var tab2 = el(
      "button",
      "part-tab" + (state.activePart === "part-2" ? " is-active" : ""),
      escapeHtml(t(part2TabPair))
    );
    tab2.type = "button";
    tab2.setAttribute("role", "tab");
    tab2.setAttribute("data-target-part", "part-2");
    tab2.setAttribute("aria-selected", state.activePart === "part-2" ? "true" : "false");
    tab2.addEventListener("click", function () {
      scrollToId("part-2");
      setActivePart("part-2");
    });

    tabs.appendChild(tab1);
    tabs.appendChild(tab2);
    nav.appendChild(tabs);

    /* Jump-to-section dropdown menu */
    var jumpWrap = el("div", "jump-menu-wrap");
    var jumpBtn = el("button", "jump-btn", escapeHtml(t(data.ui.jumpMenuButton)) + " &#9662;");
    jumpBtn.type = "button";
    jumpBtn.setAttribute("aria-expanded", "false");
    jumpBtn.setAttribute("aria-haspopup", "true");

    var popover = el("nav", "jump-popover");
    popover.setAttribute("aria-label", t(data.ui.jumpMenuTitle));
    popover.hidden = true;

    function addJumpGroup(labelText, entries) {
      if (!entries || entries.length === 0) return;
      popover.appendChild(el("div", "jump-group-label", escapeHtml(labelText)));
      entries.forEach(function (entry) {
        var btn = el("button", "jump-item", escapeHtml(entry.label));
        btn.type = "button";
        btn.addEventListener("click", function () {
          closeJumpMenu();
          scrollToId(entry.id);
          if (entry.part) setActivePart(entry.part);
        });
        popover.appendChild(btn);
      });
    }

    var part1Entries = [];
    if (category.giftSets) {
      part1Entries.push({
        id: category.giftSets.id || "camp-gift-sets",
        label: t(category.giftSets.title),
        part: "part-1"
      });
    }
    if (category.sections && category.sections.length > 0) {
      category.sections.forEach(function (s) {
        part1Entries.push({ id: s.id, label: t(s.title), part: "part-1" });
      });
    } else {
      part1Entries.push({
        id: "part-1",
        label: t(data.ui.comingSoonCardTitle),
        part: "part-1"
      });
    }
    if (category.isSponsorship && category.checklist && category.checklist.length > 0) {
      part1Entries.push({ id: "sponsorship-checklist", label: t(data.ui.checklistTitle), part: "part-1" });
    }
    addJumpGroup(t(part1TabPair), part1Entries);

    var part2Entries = data.common.sections.map(function (s) {
      return { id: s.id, label: t(s.title), part: "part-2" };
    });
    addJumpGroup(t(part2TabPair), part2Entries);

    if (!category.isSponsorship) {
      addJumpGroup(t(data.ui.checklistTitle), [
        { id: "checklist", label: t(data.ui.checklistTitle), part: "part-2" }
      ]);
    }

    function closeJumpMenu() {
      state.jumpOpen = false;
      popover.hidden = true;
      jumpBtn.setAttribute("aria-expanded", "false");
    }

    jumpBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      state.jumpOpen = !state.jumpOpen;
      popover.hidden = !state.jumpOpen;
      jumpBtn.setAttribute("aria-expanded", state.jumpOpen ? "true" : "false");
    });

    jumpWrap.appendChild(jumpBtn);
    jumpWrap.appendChild(popover);
    nav.appendChild(jumpWrap);

    inner.appendChild(nav);
    header.appendChild(inner);
    frag.appendChild(header);

    /* Main Content */
    var main = el("main", "container");

    /* PART 1 */
    var part1 = el("section", "guide-part");
    part1.id = "part-1";

    var p1Head = el("div", "part-header");
    p1Head.appendChild(el("span", "part-eyebrow", escapeHtml(t(data.ui.part1Label))));
    var p1HeadingText = category.part1Heading
      ? t(category.part1Heading)
      : t(category.title) + " — " + t(data.ui.part1TitlePrefix);
    p1Head.appendChild(el("h2", "part-title", escapeHtml(p1HeadingText)));
    if (category.intro) {
      p1Head.appendChild(el("p", "part-intro", formatInline(category.intro)));
    }
    part1.appendChild(p1Head);

    if (category.status === "ready" && category.sections && category.sections.length > 0) {
      if (category.giftSets) {
        part1.appendChild(renderGiftSetsSection(category.giftSets));
      }
      if (category.videos && category.videos.length > 0) {
        var vCard = el("div", "guide-card part-video-card");
        vCard.appendChild(createVideoBlock(category.videos, category.videoNote));
        part1.appendChild(vCard);
      }
      category.sections.forEach(function (sec) {
        part1.appendChild(renderSectionCard(sec));
      });
      if (category.keyPoint) {
        var partKp = el("div", "key-point-box part-key-point");
        partKp.appendChild(el("div", "key-point-label", escapeHtml(t(data.ui.keyPoint))));
        partKp.appendChild(el("p", "key-point-text", formatInline(category.keyPoint)));
        part1.appendChild(partKp);
      }
      if (category.isSponsorship && category.checklist && category.checklist.length > 0) {
        part1.appendChild(renderSponsorshipChecklist(category));
      }
    } else {
      var soonCard = el("div", "coming-soon-card");
      soonCard.appendChild(
        el("span", "status-badge is-soon", escapeHtml(t(data.ui.comingSoonBadge)))
      );
      soonCard.appendChild(el("h3", "", escapeHtml(t(data.ui.comingSoonCardTitle))));
      soonCard.appendChild(el("p", "", formatInline(data.ui.comingSoonCardBody)));
      var cta = el("button", "primary-link-btn", escapeHtml(t(data.ui.goToPart2Cta)) + " &darr;");
      cta.type = "button";
      cta.addEventListener("click", function () {
        scrollToId("part-2");
        setActivePart("part-2");
      });
      soonCard.appendChild(cta);
      part1.appendChild(soonCard);
    }
    main.appendChild(part1);

    /* PART 2 (Rendered from single shared source: data.common) */
    var part2 = el("section", "guide-part");
    part2.id = "part-2";

    var p2Head = el("div", "part-header");
    p2Head.appendChild(el("span", "part-eyebrow is-part2", escapeHtml(t(data.ui.part2Label))));
    p2Head.appendChild(
      el("h2", "part-title", escapeHtml(t(category.part2Title ? category.part2Title : data.ui.part2Title)))
    );
    if (category.part2Notice) {
      p2Head.appendChild(el("div", "part2-optional-notice", formatInline(category.part2Notice)));
    }
    p2Head.appendChild(el("p", "part-intro", formatInline(data.common.intro)));
    part2.appendChild(p2Head);

    /* Ground Rule Callout (top of Part 2, right after intro and before ①) */
    if (data.common.groundRule) {
      var gr = el("div", "ground-rule-box");
      gr.id = "common-ground-rule";
      gr.appendChild(el("h3", "ground-rule-title", escapeHtml(t(data.common.groundRule.title))));

      if (data.common.groundRule.blocks && data.common.groundRule.blocks.length > 0) {
        data.common.groundRule.blocks.forEach(function (blk) {
          var bEl = el("div", "ground-rule-block");
          if (blk.heading) {
            if (blk.badge) {
              var hRow = el("div", "ground-rule-subhead-row");
              hRow.appendChild(el("h4", "ground-rule-subhead", escapeHtml(t(blk.heading))));
              if (blk.badge === "required") {
                hRow.appendChild(el("span", "req-badge is-required", escapeHtml(t(data.ui.badgeRequired))));
              } else if (blk.badge === "optional") {
                hRow.appendChild(el("span", "req-badge is-optional", escapeHtml(t(data.ui.badgeOptional))));
              }
              bEl.appendChild(hRow);
            } else {
              bEl.appendChild(el("h4", "ground-rule-subhead", escapeHtml(t(blk.heading))));
            }
          }
          if (blk.bullets && blk.bullets.length > 0) {
            var bUl = el("ul", "guide-list");
            blk.bullets.forEach(function (b) {
              bUl.appendChild(el("li", "", formatInline(b)));
            });
            bEl.appendChild(bUl);
          }
          if (blk.timeline && blk.timeline.length > 0) {
            var pTimeline = el("div", "process-timeline");
            blk.timeline.forEach(function (step, idx) {
              if (idx > 0) {
                var arr = el("div", "process-arrow", "&rarr;");
                arr.setAttribute("aria-hidden", "true");
                pTimeline.appendChild(arr);
              }
              var pStep = el("div", "process-step");
              pStep.appendChild(el("div", "process-stage", escapeHtml(t(step.stage))));
              pStep.appendChild(el("div", "process-detail", formatInline(step.detail)));
              pTimeline.appendChild(pStep);
            });
            bEl.appendChild(pTimeline);
          }
          if (blk.imageGallery) {
            bEl.appendChild(createFbyGallery(blk.imageGallery));
          }
          gr.appendChild(bEl);
        });
      } else if (data.common.groundRule.bullets) {
        var grUl = el("ul", "guide-list");
        data.common.groundRule.bullets.forEach(function (b) {
          grUl.appendChild(el("li", "", formatInline(b)));
        });
        gr.appendChild(grUl);
      }

      part2.appendChild(gr);
    }

    data.common.sections.forEach(function (sec) {
      part2.appendChild(renderSectionCard(sec));
    });
    main.appendChild(part2);

    /* Pre-Upload Checklist (hidden on sponsorship page, which has its own Part 1 checklist) */
    if (!category.isSponsorship) {
      main.appendChild(renderChecklist(category));
    }

    frag.appendChild(main);
    frag.appendChild(createFooter());

    appEl.innerHTML = "";
    appEl.appendChild(frag);
  }

  /* ---------- Scroll & Active Tab Sync ---------- */
  function scrollToId(id) {
    var target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setActivePart(partId) {
    state.activePart = partId;
    var buttons = document.querySelectorAll(".part-tab");
    for (var i = 0; i < buttons.length; i++) {
      var isMatch = buttons[i].getAttribute("data-target-part") === partId;
      buttons[i].classList.toggle("is-active", isMatch);
      buttons[i].setAttribute("aria-selected", isMatch ? "true" : "false");
    }
  }

  function onScrollSync() {
    if (pageId === "landing") return;
    var p2 = document.getElementById("part-2");
    if (!p2) return;
    var rect = p2.getBoundingClientRect();
    var nextPart = rect.top <= 160 ? "part-2" : "part-1";
    if (nextPart !== state.activePart) {
      setActivePart(nextPart);
    }
  }

  /* ---------- Main Render & Language Switch ---------- */
  function setLanguage(lang) {
    if (lang !== "ko" && lang !== "en") return;
    if (state.lang === lang) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    safeSet(STORAGE_LANG_KEY, lang);
    updateUrlLang(lang);
    render();
  }

  function render() {
    document.documentElement.lang = state.lang;
    if (pageId === "landing") {
      renderLanding();
      return;
    }
    if (pageId === "affiliate" && data.affiliate) {
      renderAffiliatePage(data.affiliate);
      return;
    }
    var category = getCategory(pageId);
    if (category) {
      renderCategoryPage(category);
    } else {
      renderLanding();
    }
  }

  /* ---------- Image Lightbox ---------- */
  var lightboxEl = null;

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    lightboxEl.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    var lb = el("div", "img-lightbox");
    lb.id = "img-lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.hidden = true;

    var closeBtn = el("button", "img-lightbox-close", "&times;");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      closeLightbox();
    });

    var inner = el("div", "img-lightbox-inner");
    var img = document.createElement("img");
    img.className = "img-lightbox-img";
    var cap = el("div", "img-lightbox-caption");

    inner.appendChild(img);
    inner.appendChild(cap);
    lb.appendChild(closeBtn);
    lb.appendChild(inner);

    lb.addEventListener("click", function () {
      closeLightbox();
    });

    document.body.appendChild(lb);
    lightboxEl = lb;
    return lb;
  }

  function openLightbox(src, altText, captionText) {
    var lb = ensureLightbox();
    var closeBtn = lb.querySelector(".img-lightbox-close");
    var img = lb.querySelector(".img-lightbox-img");
    var cap = lb.querySelector(".img-lightbox-caption");
    if (closeBtn) {
      closeBtn.setAttribute("aria-label", t(data.ui.lightboxClose));
    }
    img.src = src;
    img.alt = altText || "";
    cap.textContent = captionText || "";
    lb.hidden = false;
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function createLightboxFigure(item, className) {
    var fig = el("figure", className);
    var btn = el("button", "fby-shot-btn");
    btn.type = "button";
    var altText = t(item.alt);
    var capText = t(item.caption);
    btn.setAttribute("aria-label", capText + " — " + altText);

    var img = document.createElement("img");
    img.src = item.src;
    img.alt = altText;
    img.loading = "lazy";
    btn.appendChild(img);

    btn.addEventListener("click", function () {
      openLightbox(item.src, altText, capText);
    });

    fig.appendChild(btn);
    if (item.caption) {
      fig.appendChild(el("figcaption", "fby-shot-caption", escapeHtml(capText)));
    }
    return fig;
  }

  /* Handle inline Part 1/Part 2 tab-switch links & close jump popover on outside click */
  document.addEventListener("click", function (e) {
    var jumpLink = e.target && e.target.closest ? e.target.closest("a[data-jump-part]") : null;
    if (jumpLink) {
      var targetPart = jumpLink.getAttribute("data-jump-part");
      var targetId = jumpLink.getAttribute("data-jump-target") || targetPart;
      if (targetPart) {
        e.preventDefault();
        setActivePart(targetPart);
        scrollToId(targetId);
      }
      return;
    }
    if (!state.jumpOpen) return;
    var wrap = document.querySelector(".jump-menu-wrap");
    if (wrap && !wrap.contains(e.target)) {
      var pop = wrap.querySelector(".jump-popover");
      var btn = wrap.querySelector(".jump-btn");
      if (pop) pop.hidden = true;
      if (btn) btn.setAttribute("aria-expanded", "false");
      state.jumpOpen = false;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lightboxEl && !lightboxEl.hidden) {
        closeLightbox();
        return;
      }
      if (state.jumpOpen) {
        var pop = document.querySelector(".jump-popover");
        var btn = document.querySelector(".jump-btn");
        if (pop) pop.hidden = true;
        if (btn) btn.setAttribute("aria-expanded", "false");
        state.jumpOpen = false;
      }
    }
  });

  window.addEventListener("scroll", onScrollSync, { passive: true });
  window.addEventListener("pageshow", function (ev) {
    restoreGiftReturnState(!!(ev && ev.persisted));
  });

  /* Boot */
  var pendingReturn = readGiftReturnState();
  if (pendingReturn) {
    setScrollRestoration("manual");
    if (pendingReturn.brand) {
      state.giftBrandFilter = pendingReturn.brand;
    }
  }
  state.lang = resolveInitialLang();
  if (pendingReturn && !getUrlLang() && (pendingReturn.lang === "ko" || pendingReturn.lang === "en")) {
    state.lang = pendingReturn.lang;
  }
  state.checks = loadChecks();
  render();
  if (pendingReturn && typeof pendingReturn.scrollY === "number" && pendingReturn.scrollY > 0) {
    var bootY = pendingReturn.scrollY;
    window.scrollTo(0, bootY);
    window.requestAnimationFrame(function () {
      window.scrollTo(0, bootY);
    });
  }
})();
