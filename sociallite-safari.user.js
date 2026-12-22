// ==UserScript==
// @name         SocialLite Safari
// @namespace    local.sociallite
// @version      1.0.1
// @description  Remove Instagram Reels & Explore, YouTube Shorts, and Snapchat Spotlight in Safari.
// @match        *://*.instagram.com/*
// @match        *://*.youtube.com/*
// @match        *://*.snapchat.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const SETTINGS = {
    igBlockReels: true,
    igBlockExplore: true,
    igDmOnly: false,
    ytBlockShorts: true,
    ytHideHome: false,
    scBlockSpotlight: true,
    scBlockStories: false
  };

  const STYLE_ID = "sociallite-safari-style";
  const host = window.location.hostname.toLowerCase();
  const platform = host.includes("instagram.com")
    ? "instagram"
    : host.includes("youtube.com")
      ? "youtube"
      : host.includes("snapchat.com")
        ? "snapchat"
        : null;

  if (!platform) return;

  function buildCSS() {
    const rules = [];

    if (platform === "instagram") {
      if (SETTINGS.igBlockReels) {
        rules.push(`
          a[href^="/reels"],
          a[href*="/reels/"],
          a[href*="/reel/"],
          svg[aria-label="Reels"] {
            display: none !important;
          }
        `);
      }
      if (SETTINGS.igBlockExplore) {
        rules.push(`
          a[href^="/explore"],
          a[href*="/explore/"],
          svg[aria-label="Explore"] {
            display: none !important;
          }
        `);
      }
      if (SETTINGS.igDmOnly) {
        rules.push(`
          main article,
          div[role="feed"] {
            display: none !important;
          }
        `);
      }
    }

    if (platform === "youtube") {
      if (SETTINGS.ytBlockShorts) {
        rules.push(`
          ytm-reel-shelf-renderer,
          ytd-reel-shelf-renderer,
          ytm-pivot-bar-item-renderer:has(a[href*="/shorts"]),
          ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
          a[title="Shorts"],
          a[href^="/shorts"] {
            display: none !important;
          }
        `);
      }
      if (SETTINGS.ytHideHome) {
        rules.push(`
          ytm-browse[page-subtype="home"] ytm-rich-grid-renderer,
          ytd-browse[page-subtype="home"] ytd-rich-grid-renderer {
            display: none !important;
          }
        `);
      }
    }

    if (platform === "snapchat") {
      if (SETTINGS.scBlockSpotlight) {
        rules.push(`
          a[href*="spotlight"],
          [data-testid*="spotlight"],
          [aria-label*="Spotlight"] {
            display: none !important;
          }
        `);
      }
      if (SETTINGS.scBlockStories) {
        rules.push(`
          [data-testid*="stories"],
          [aria-label*="Stories"] {
            display: none !important;
          }
        `);
      }
    }

    return rules.join("\n");
  }

  function applyStylesOnce() {
    if (document.getElementById(STYLE_ID)) return;
    const parent = document.head || document.documentElement;
    if (!parent) return;
    const styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = buildCSS();
    parent.appendChild(styleEl);
  }

  function hideIfNeeded(el) {
    if (el && el.style && el.style.display !== "none") {
      el.style.setProperty("display", "none", "important");
    }
  }

  function enforceRoutePolicy() {
    const path = window.location.pathname.toLowerCase();

    if (platform === "instagram") {
      if (SETTINGS.igBlockReels && (path.startsWith("/reels") || path.startsWith("/reel/"))) {
        window.location.replace("https://www.instagram.com/direct/inbox/");
        return;
      }
      if (SETTINGS.igBlockExplore && path.startsWith("/explore")) {
        window.location.replace("https://www.instagram.com/");
        return;
      }
      if (SETTINGS.igDmOnly) {
        const allowed = ["/direct", "/accounts", "/challenge", "/login"];
        if (!allowed.some((p) => path.startsWith(p))) {
          window.location.replace("https://www.instagram.com/direct/inbox/");
          return;
        }
      }
    }

    if (platform === "youtube" && SETTINGS.ytBlockShorts && path.startsWith("/shorts")) {
      window.location.replace("https://m.youtube.com/");
      return;
    }

    if (platform === "snapchat" && SETTINGS.scBlockSpotlight && path.includes("spotlight")) {
      window.location.replace("https://web.snapchat.com/");
    }
  }

  function cleanupDOM() {
    applyStylesOnce();

    if (platform === "instagram") {
      if (SETTINGS.igBlockReels) {
        document.querySelectorAll('a[href*="/reels"], a[href*="/reel/"]').forEach((el) => {
          hideIfNeeded(el.closest('div[role="listitem"], li, nav a') || el);
        });
      }
      if (SETTINGS.igBlockExplore) {
        document.querySelectorAll('a[href*="/explore"]').forEach((el) => {
          hideIfNeeded(el.closest('div[role="listitem"], li, nav a') || el);
        });
      }
    }

    if (platform === "youtube" && SETTINGS.ytBlockShorts) {
      document
        .querySelectorAll("ytm-pivot-bar-item-renderer, ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer")
        .forEach((el) => {
          if ((el.textContent || "").trim().toLowerCase() === "shorts") {
            hideIfNeeded(el);
          }
        });
      document
        .querySelectorAll("ytm-video-with-context-renderer, ytd-video-renderer, ytd-rich-item-renderer")
        .forEach((card) => {
          if (card.querySelector('a[href*="/shorts/"]')) {
            hideIfNeeded(card);
          }
        });
    }

    if (platform === "snapchat" && SETTINGS.scBlockSpotlight) {
      document.querySelectorAll('button, a, div[role="tab"]').forEach((el) => {
        const label = ((el.getAttribute("aria-label") || "") + " " + (el.textContent || "")).toLowerCase();
        if (label.includes("spotlight")) {
          hideIfNeeded(el);
        }
      });
    }
  }

  let timer = null;
  function scheduleCleanup() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      enforceRoutePolicy();
      cleanupDOM();
    }, 250);
  }

  enforceRoutePolicy();
  cleanupDOM();

  const origPush = history.pushState;
  history.pushState = function () {
    const result = origPush.apply(this, arguments);
    scheduleCleanup();
    return result;
  };

  const origReplace = history.replaceState;
  history.replaceState = function () {
    const result = origReplace.apply(this, arguments);
    scheduleCleanup();
    return result;
  };

  window.addEventListener("popstate", scheduleCleanup);

  if (document.body) {
    const observer = new MutationObserver(scheduleCleanup);
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
