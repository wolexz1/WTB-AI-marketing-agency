(() => {
  const primaryOrigin = "https://wtbaimarketing.com";
  const oldPagesHost = "wtb-ai-marketing-agency.pages.dev";
  const oldGitHubHost = "wolexz1.github.io";
  const oldGitHubBase = /^\/WTB-AI-marketing-agency\/?/;

  if (window.location.hostname === oldGitHubHost) {
    const cleanPath = window.location.pathname.replace(oldGitHubBase, "/");
    window.location.replace(`${primaryOrigin}${cleanPath}${window.location.search}${window.location.hash}`);
  }

  if (window.location.hostname === oldPagesHost) {
    window.location.replace(`${primaryOrigin}${window.location.pathname}${window.location.search}${window.location.hash}`);
  }
})();

(() => {
  if (document.querySelector("script[data-wtb-meta-pixel]")) return;
  const script = document.createElement("script");
  script.src = "/assets/meta-pixel.js?v=20260820-1";
  script.async = true;
  script.dataset.wtbMetaPixel = "true";
  document.head.appendChild(script);
})();

(() => {
  const measurementId = "G-5TNS1X06JM";
  const hasGoogleTag = document.querySelector("script[src*='googletagmanager.com/gtag/js']");

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  if (hasGoogleTag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
})();

const setupTestimonialSlider = () => {
  const track = document.querySelector(".testimonial-track");

  if (!track || track.dataset.cloned === "true") {
    return;
  }

  Array.from(track.children).forEach((card) => {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  track.dataset.cloned = "true";
};

const createBlogBriefModal = () => {
  if (document.querySelector("#briefModal") || (!document.body.classList.contains("blog-article-page") && !document.querySelector(".brief-modal-trigger"))) return;
  const wrapper = document.createElement("div");
  wrapper.className = "brief-modal";
  wrapper.id = "briefModal";
  wrapper.dataset.wtbAutoBrief = "true";
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.innerHTML = `<div class="brief-modal-backdrop" data-modal-close></div>
    <section class="brief-modal-panel" role="dialog" aria-modal="true" aria-labelledby="briefModalTitle">
      <button class="modal-close" type="button" data-modal-close aria-label="Close brief form">Close</button>
      <p class="eyebrow">Let's talk</p><h2 id="briefModalTitle">Tell us what you want to grow.</h2>
      <p>Share a few details and our team will get back to you.</p>
      <form id="quickBriefForm" class="brief-form compact-brief-form" action="/api/submit" method="POST">
        <input type="hidden" name="_subject" value="New WTB website enquiry">
        <input type="hidden" name="source_page">
        <input type="text" name="_honey" class="hidden-field" tabindex="-1" autocomplete="off">
        <label><span>Your name</span><input name="name" autocomplete="name" required></label>
        <label><span>Your email</span><input name="email" type="email" autocomplete="email" required></label>
        <label><span>What do you need?</span><select name="service" required></select></label>
        <label><span>Your brief</span><textarea name="message" rows="3" placeholder="What would you like help with?" required></textarea></label>
        <button class="button" type="submit">Send my brief</button>
        <p id="quickFormNote" class="form-note" role="status" aria-live="polite"></p>
        <a href="https://wa.me/2348097585489?text=Hello%20WTB%2C%20I%20need%20marketing%20support." target="_blank" rel="noopener noreferrer">Or chat with us on WhatsApp</a>
      </form>
    </section>`;
  document.body.appendChild(wrapper);
  wrapper.querySelector('input[name="source_page"]').value = window.location.pathname;
};

createBlogBriefModal();

const setupCompactBriefServiceOptions = () => {
  const options = [
    ["", "Choose a focus"],
    ["AI consultancy, automation and AI agents", "AI consultancy, automation and AI agents"],
    ["Marketing strategy and growth systems", "Marketing strategy and growth systems"],
    ["Content, social media and email marketing", "Content, social media and email marketing"],
    ["SEO and AI search visibility", "SEO and AI search visibility"],
    ["Paid ads, lead generation and funnels", "Paid ads, lead generation and funnels"],
    ["Websites, ecommerce and landing pages", "Websites, ecommerce and landing pages"],
    ["Influencer, UGC and X trend campaigns", "Influencer, UGC and X trend campaigns"],
    ["Events, ticket sales and distribution", "Events, ticket sales and distribution"],
    ["Full growth system - recommend the best fit", "Full growth system - recommend the best fit"],
  ];

  document.querySelectorAll('select[name="service"]').forEach((select) => {
    const currentValue = select.value;
    select.replaceChildren(
      ...options.map(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        return option;
      }),
    );
    if (options.some(([value]) => value === currentValue)) {
      select.value = currentValue;
    }
  });
};

setupCompactBriefServiceOptions();

setupTestimonialSlider();

const setupHolidayHeader = () => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  if (month !== 11 && !(month === 0 && day <= 6)) return;

  const brand = document.querySelector('.site-header .brand-lockup');
  if (!brand || brand.querySelector('.holiday-hat')) return;

  const hat = document.createElement('span');
  hat.className = 'holiday-hat';
  hat.setAttribute('aria-hidden', 'true');
  hat.appendChild(document.createElement('i'));
  brand.appendChild(hat);
  document.documentElement.classList.add('wtb-holiday');

  if (month === 11 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      if (!localStorage.getItem(`wtb-holiday-fireworks-${now.getFullYear()}`)) {
        const script = document.createElement('script');
        script.src = '/assets/holiday-fireworks.js?v=20261206';
        script.async = true;
        document.head.appendChild(script);
      }
    } catch {
      // Private browsing may disable local storage; the decoration is optional.
    }
  }
};

setupHolidayHeader();

const createPageLoader = () => {
  if (window.__wtbPageLoaderReady) return;
  window.__wtbPageLoaderReady = true;

  const loaderText = "WOLEXZTHEBRAND";
  const loader = document.querySelector(".page-loader") || document.createElement("div");
  loader.className = "page-loader";
  loader.setAttribute("aria-hidden", "true");
  if (!loader.parentElement) {
    loader.innerHTML = `
      <div class="page-loader-inner">
        <div class="page-loader-word">${loaderText
          .split("")
          .map((letter, index) => `<span style="--letter-index:${index}">${letter}</span>`)
          .join("")}</div>
        <div class="page-loader-line"></div>
      </div>
    `;
    document.body.appendChild(loader);
  }

  let removeTimer = null;
  let failSafeTimer = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Do not hold a fresh page behind the transition overlay.
  const skipInitialLoader = true;
  const continuedFromNavigation = sessionStorage.getItem("wtb-page-transition") === "1";
  sessionStorage.removeItem("wtb-page-transition");

  const show = () => {
    window.clearTimeout(removeTimer);
    window.clearTimeout(failSafeTimer);
    document.body.classList.add("page-is-loading");
    loader.classList.add("is-active");
    // A navigation transition must never become a stuck screen.
    failSafeTimer = window.setTimeout(hide, 1100);
  };

  const hide = () => {
    window.clearTimeout(failSafeTimer);
    loader.classList.remove("is-active");
    document.body.classList.remove("page-is-loading");
    window.clearTimeout(removeTimer);
    removeTimer = window.setTimeout(() => {
      if (!loader.classList.contains("is-active")) loader.remove();
    }, reduceMotion ? 0 : 280);
  };

  // Give the transition a brief, intentional appearance without waiting for
  // images, analytics, video, or third-party checkout scripts.
  if (!continuedFromNavigation && !skipInitialLoader) {
    show();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => window.setTimeout(hide, reduceMotion ? 0 : 420), { once: true });
    } else {
      window.setTimeout(hide, reduceMotion ? 0 : 360);
    }
  }
  window.addEventListener("pageshow", hide);

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest("a[href]");

      if (
        !link ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const href = link.getAttribute("href") || "";

      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:")
      ) {
        return;
      }

      const nextUrl = new URL(link.href, window.location.href);

      if (nextUrl.origin !== window.location.origin) {
        return;
      }

      if (document.body.classList.contains("blog-article-page") && document.querySelector("#briefModal") && /^\/contact\/?$/.test(nextUrl.pathname) && (!nextUrl.hash || nextUrl.hash === "#briefForm")) {
        return;
      }

      const samePage =
        nextUrl.pathname === window.location.pathname &&
        nextUrl.search === window.location.search;

      if (samePage && nextUrl.hash) {
        return;
      }

      event.preventDefault();
      sessionStorage.setItem("wtb-page-transition", "1");
      show();
      window.setTimeout(() => window.location.assign(nextUrl.href), reduceMotion ? 0 : 180);
    },
    true
  );
};

if (document.body) {
  createPageLoader();
}

const formNote = document.querySelector("#formNote");
const quickFormNote = document.querySelector("#quickFormNote");
const websiteBriefNote = document.querySelector("#websiteBriefNote");
const trackAnalyticsEvent = (eventName, parameters = {}) => {
  const eventParameters = { ...parameters, transport_type: "beacon" };
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParameters);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(["event", eventName, eventParameters]);
};

const addBlogWhatsAppButton = () => {
  if (!document.body?.classList.contains("blog-article-page") || document.querySelector(".floating-whatsapp")) {
    return;
  }

  const articleTitle = document.querySelector("h1")?.textContent?.trim() || "this WTB guide";
  const message = `Hello WTB, I am reading \"${articleTitle}\" and would like help with my business.`;
  const button = document.createElement("a");
  button.className = "floating-whatsapp";
  button.href = `https://wa.me/2348097585489?text=${encodeURIComponent(message)}`;
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  button.setAttribute("aria-label", "Chat with WTB on WhatsApp about this article");
  button.innerHTML = "<span>Chat with us</span>";
  document.body.appendChild(button);
};

const setupBlogNewsletterPopup = () => {
  const isBlogPage = document.body?.classList.contains("blog-page") || document.body?.classList.contains("blog-article-page");
  const isHomepage = window.location.pathname === "/" || window.location.pathname === "/index.html";

  if ((!isBlogPage && !isHomepage) || document.querySelector("[data-newsletter-modal]")) {
    return;
  }

  const dismissedStorageKey = "wtb-newsletter-dismissed-at";
  const subscribedStorageKey = "wtb-newsletter-subscribed";
  const legacyPromptedAt = Number(localStorage.getItem("wtb-newsletter-prompted-at") || 0);
  const dismissedAt = Number(localStorage.getItem(dismissedStorageKey) || legacyPromptedAt);
  const sevenDays = 7 * 24 * 60 * 60 * 1000;

  if (localStorage.getItem(subscribedStorageKey) === "true" || (dismissedAt && Date.now() - dismissedAt < sevenDays)) {
    return;
  }

  const modal = document.createElement("div");
  modal.className = "newsletter-modal";
  modal.dataset.newsletterModal = "true";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="newsletter-backdrop" data-newsletter-close></div>
    <section class="newsletter-dialog" role="dialog" aria-modal="true" aria-labelledby="newsletterTitle" aria-describedby="newsletterDescription">
      <button class="newsletter-close newsletter-close-desktop" type="button" data-newsletter-close aria-label="Close newsletter signup">&times;</button>
      <div class="newsletter-brand-panel">
        <div class="newsletter-brand-mark" aria-hidden="true">
          <img src="/assets/logo-wtb.png" alt="" width="74" height="74" decoding="async">
          <span>WTB</span>
        </div>
        <button class="newsletter-close newsletter-close-mobile" type="button" data-newsletter-close aria-label="Close newsletter signup">&times;</button>
        <p aria-hidden="true">AI advantage.<br>Practical growth.</p>
        <div class="newsletter-signal-list" aria-hidden="true">
          <span>AI systems</span><span>Smarter marketing</span><span>Nigerian growth</span>
        </div>
      </div>
      <div class="newsletter-content">
        <p class="newsletter-eyebrow">THE WTB AI GROWTH LETTER</p>
        <h2 id="newsletterTitle"><span class="newsletter-title-desktop">The next customer may choose the business that learns AI first.</span><span class="newsletter-title-mobile">Make AI work for your business.</span></h2>
        <p id="newsletterDescription"><span class="newsletter-description-desktop">Get one sharp, practical note on using AI, WhatsApp, content and ads to follow up faster, waste less and grow better.</span><span class="newsletter-description-mobile">Practical AI and marketing ideas for Nigerian businesses. Twice a week.</span></p>
        <form class="newsletter-form" data-newsletter-form novalidate>
          <div class="newsletter-fields">
            <label><span>First name <small>optional</small></span><input name="firstname" type="text" autocomplete="given-name" maxlength="80" placeholder="What should we call you?"></label>
            <label><span>Email address</span><input name="email" type="email" autocomplete="email" inputmode="email" required placeholder="you@business.com"></label>
          </div>
          <label class="newsletter-consent"><input name="consent" type="checkbox" required><span>Yes, send me useful WTB AI and marketing emails. I can unsubscribe anytime.</span></label>
          <input class="newsletter-honeypot" name="company" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
          <button class="newsletter-submit" type="submit"><span>Give me the advantage</span><span aria-hidden="true">&rarr;</span></button>
          <p class="newsletter-note">Practical. Nigerian. No daily noise.</p>
          <p class="newsletter-status" data-newsletter-status role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
  `;
  document.body.appendChild(modal);

  const form = modal.querySelector("[data-newsletter-form]");
  const status = modal.querySelector("[data-newsletter-status]");
  const submit = form.querySelector("button[type='submit']");
  const startedAt = Date.now();
  let previouslyFocused = null;
  let opened = false;

  const close = (dismiss = true) => {
    if (!opened) return;
    opened = false;
    window.clearTimeout(timer);
    modal.classList.remove("is-open");
    document.body.classList.remove("newsletter-open");
    if (dismiss && localStorage.getItem(subscribedStorageKey) !== "true") {
      localStorage.setItem(dismissedStorageKey, String(Date.now()));
    }
    window.setTimeout(() => {
      modal.hidden = true;
      if (dismiss) previouslyFocused?.focus?.();
    }, 220);
  };

  const open = () => {
    if (opened || document.querySelector(".brief-modal.is-open")) return;
    opened = true;
    previouslyFocused = document.activeElement;
    modal.hidden = false;
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      document.body.classList.add("newsletter-open");
      const focusTarget = window.matchMedia("(max-width: 720px)").matches
        ? modal.querySelector(".newsletter-close-mobile")
        : modal.querySelector("input[name='firstname']");
      focusTarget?.focus({ preventScroll: true });
    });
    trackAnalyticsEvent("newsletter_popup_view", { page_path: window.location.pathname });
  };

  modal.querySelectorAll("[data-newsletter-close]").forEach((button) => button.addEventListener("click", () => close()));
  document.addEventListener("wtb:open-brief", () => close(false));
  document.addEventListener("keydown", (event) => {
    if (opened && event.key === "Escape") close();
  });

  const showAfterScroll = () => {
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = documentHeight > 0 ? window.scrollY / documentHeight : 0;
    if (progress >= 0.5 && Date.now() - startedAt >= 30000) {
      window.removeEventListener("scroll", showAfterScroll);
      open();
    }
  };

  window.addEventListener("scroll", showAfterScroll, { passive: true });
  const timer = window.setTimeout(open, 45000);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    window.clearTimeout(timer);
    submit.disabled = true;
    submit.querySelector("span").textContent = "Adding you...";
    status.textContent = "";
    status.className = "newsletter-status";

    const data = new FormData(form);
    const params = new URLSearchParams(window.location.search);
    const payload = {
      firstname: data.get("firstname"),
      email: data.get("email"),
      consent: data.get("consent") === "on",
      company: data.get("company"),
      startedAt,
      source: "WTB blog popup",
      path: window.location.pathname,
      utmSource: params.get("utm_source") || "direct",
      utmMedium: params.get("utm_medium") || "organic",
      utmCampaign: params.get("utm_campaign") || "organic",
    };

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "We could not add you just now.");
      }

      status.textContent = result.message;
      status.classList.add("is-success");
      submit.querySelector("span").textContent = "You are on the list";
      form.querySelectorAll("input").forEach((input) => { input.disabled = true; });
      localStorage.setItem(subscribedStorageKey, "true");
      trackAnalyticsEvent("newsletter_signup", { page_path: window.location.pathname, method: "blog_popup" });
      window.setTimeout(close, 2600);
    } catch (error) {
      status.textContent = error.message || "Something interrupted the signup. Please try again.";
      status.classList.add("is-error");
      submit.disabled = false;
      submit.querySelector("span").textContent = "Give me the advantage";
    }
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    addBlogWhatsAppButton();
    setupBlogNewsletterPopup();
  }, { once: true });
} else {
  addBlogWhatsAppButton();
  setupBlogNewsletterPopup();
}

const addProductGrowthContext = () => {
  const contextByPath = {
    "/blog/app-distribution-strategy-nigeria-2026/": "The same customer-distribution thinking helps a SaaS platform or customer-facing software product earn discovery, sign-ups, adoption, and repeat use.",
    "/blog/go-to-market-strategy-for-apps-nigeria-2026/": "This applies to a mobile app, SaaS product, or customer-facing software platform: the product needs a clear user, commercial promise, acquisition path, and adoption plan.",
    "/blog/vibe-coded-app-needs-users-2026/": "Whether you built a mobile app, SaaS tool, or software product, the market still needs a clear reason to try it and keep using it.",
    "/blog/why-ai-built-app-has-no-users-yet-2026/": "The diagnosis is similar for a SaaS tool or software product: visibility alone cannot fix an unclear promise, weak product proof, or leaky onboarding.",
    "/mobile-app-user-acquisition-nigeria/": "The work also applies to customer-facing software products and SaaS platforms that need qualified sign-ups, product adoption, and retention—not just clicks.",
  };
  const context = contextByPath[window.location.pathname];

  if (!context || document.querySelector("[data-wtb-product-growth-context]")) {
    return;
  }

  const target = document.querySelector(".article-body .answer-panel, .page-hero .section-shell, .page-hero .article-shell");
  if (!target) {
    return;
  }

  const paragraph = document.createElement("p");
  paragraph.dataset.wtbProductGrowthContext = "true";
  paragraph.className = "product-growth-context";
  paragraph.textContent = context;
  target.appendChild(paragraph);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addProductGrowthContext, { once: true });
} else {
  addProductGrowthContext();
}

const addHighIntentConversionLinks = () => {
  const linksByPath = {
    "/blog/elevenlabs-whatsapp-ai-agent-nigeria-2026/": "Need a practical setup rather than another chatbot experiment? Compare <a href=\"../whatsapp-ai-chatbot-cost-nigeria-2026/\">WhatsApp AI chatbot costs in Nigeria</a>, then <a href=\"../../contact/\">send WTB your workflow</a> for a recommendation.",
    "/blog/meta-business-ai-whatsapp-nigeria-2026/": "If WhatsApp is where your customers already ask, compare <a href=\"../whatsapp-ai-chatbot-cost-nigeria-2026/\">WhatsApp AI chatbot costs in Nigeria</a> and <a href=\"../../contact/\">send WTB the questions your team keeps answering</a>.",
    "/blog/google-ads-vs-meta-ads-nigeria-2026/": "Before you choose a channel, use the <a href=\"../../ads-budget-calculator-nigeria/\">Nigeria ads budget calculator</a> and <a href=\"../../contact/\">ask WTB to map the right campaign and follow-up path</a>.",
    "/blog/app-distribution-strategy-nigeria-2026/": "Distribution needs an owner. See how <a href=\"../../app-marketing-agency-nigeria/\">WTB helps apps and SaaS products get users in Nigeria</a>, then <a href=\"../../contact/\">send your product brief</a>.",
    "/blog/app-marketing-cost-nigeria-2026/": "A useful budget starts with the user journey, not a random boosted post. See <a href=\"../../app-marketing-agency-nigeria/\">WTB's app marketing support</a> or <a href=\"../../contact/\">send your app brief</a>.",
    "/blog/go-to-market-strategy-for-apps-nigeria-2026/": "Need a launch plan that turns attention into users? Explore <a href=\"../../app-marketing-agency-nigeria/\">app and SaaS marketing support</a> or <a href=\"../../contact/\">send WTB your product brief</a>.",
    "/blog/social-media-manager-cost-nigeria-2026/": "If you need the work connected to sales, ads and reporting—not just posts—<a href=\"../../contact/\">send WTB your growth brief</a> and we will recommend the right scope.",
  };
  const message = linksByPath[window.location.pathname];
  const article = document.querySelector(".article-body");

  if (!message || !article || article.querySelector("[data-wtb-high-intent-links]")) {
    return;
  }

  const callout = document.createElement("p");
  callout.className = "guide-cta";
  callout.dataset.wtbHighIntentLinks = "true";
  callout.innerHTML = message;
  const finalCta = article.querySelector(".dark-cta");
  if (finalCta) {
    article.insertBefore(callout, finalCta);
  } else {
    article.appendChild(callout);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addHighIntentConversionLinks, { once: true });
} else {
  addHighIntentConversionLinks();
}

const directContactLinks = () => {
  document.querySelectorAll('a[href]').forEach((link) => {
    const destination = new URL(link.href, window.location.href);
    if (destination.origin === window.location.origin && /^\/contact\/?$/.test(destination.pathname) && !destination.hash) {
      destination.hash = 'briefForm';
      link.href = destination.href;
    }
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", directContactLinks, { once: true });
} else {
  directContactLinks();
}

const addXTrendProofPanel = () => {
  if (window.location.pathname === "/x-trend-campaign-nigeria/") {
    return;
  }

  const main = document.querySelector("main");
  const mainText = main?.textContent || "";
  if (!main || !/\bX\s+trend(?:s|ing)?\b|\btrend(?:ing)?\s+on\s+X\b/i.test(mainText) || document.querySelector("[data-wtb-x-trend-proof]")) {
    return;
  }

  const panel = document.createElement("section");
  panel.className = "x-proof-mini";
  panel.dataset.wtbXTrendProof = "true";
  panel.innerHTML = `
    <div class="x-proof-mini-copy">
      <p class="eyebrow">X campaign proof</p>
      <h2>We have helped real campaigns reach Nigeria’s X trend table.</h2>
      <p><strong>#1 Cold Stone Brain Freeze Challenge</strong>, <strong>#2 GCS ISF 2024</strong>, and <strong>#11 Devolution Is The Solution</strong> are documented campaign placements. Your event, app, product or service needs the same serious distribution—not hopeful posting.</p>
    </div>
    <a class="button button-ghost" href="/x-trend-campaign-nigeria/">See the X campaign proof</a>
  `;

  const endCta = main.querySelector(".dark-cta");
  if (endCta) {
    main.insertBefore(panel, endCta);
  } else {
    main.appendChild(panel);
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", addXTrendProofPanel, { once: true });
} else {
  addXTrendProofPanel();
}

const modal = document.querySelector("#briefModal");
const modalTriggers = Array.from(document.querySelectorAll(".brief-modal-trigger"));
const modalClosers = Array.from(document.querySelectorAll("[data-modal-close]"));
const revealItems = Array.from(document.querySelectorAll(".reveal"));
const statNumbers = Array.from(document.querySelectorAll(".stat-number"));
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const heroVideo = document.querySelector(".hero-video");
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktopHeroMotion = window.matchMedia("(min-width: 681px)");
const renderContentImmediately = true;

if (motionAllowed) {
  let cursorFrame = null;

  window.addEventListener(
    "pointermove",
    (event) => {
      if (cursorFrame) {
        return;
      }

      cursorFrame = window.requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5).toFixed(3);
        const y = (event.clientY / window.innerHeight - 0.5).toFixed(3);
        document.documentElement.style.setProperty("--cursor-x", x);
        document.documentElement.style.setProperty("--cursor-y", y);
        cursorFrame = null;
      });
    },
    { passive: true }
  );
}

const loadHeroVideo = () => {
  if (!heroVideo || heroVideo.dataset.loaded === "true") {
    return;
  }

  heroVideo.querySelectorAll("source[data-src]").forEach((source) => {
    source.src = source.dataset.src;
    source.removeAttribute("data-src");
  });
  heroVideo.dataset.loaded = "true";
  heroVideo.load();
  heroVideo.play().catch(() => {});
};

if (heroVideo && motionAllowed && desktopHeroMotion.matches) {
  heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-ready"), { once: true });
  window.addEventListener("load", () => {
    window.setTimeout(loadHeroVideo, 1200);
  }, { once: true });
}

revealItems.forEach((item, index) => {
  const delay = renderContentImmediately ? 0 : Math.min((index % 6) * 70, 350);
  item.style.setProperty("--reveal-delay", `${delay}ms`);
});

const animateStat = (stat) => {
  if (stat.dataset.counted === "true") {
    return;
  }

  stat.dataset.counted = "true";

  const target = Number(stat.dataset.count || 0);
  const suffix = stat.dataset.suffix || "";
  const duration = 2600;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);

    stat.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

if (renderContentImmediately) {
  revealItems.forEach((item) => {
    item.classList.add("is-visible");
    item.querySelectorAll(".stat-number").forEach(animateStat);
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll(".stat-number").forEach(animateStat);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}
statNumbers.forEach((stat) => {
  if (!stat.closest(".reveal")) {
    animateStat(stat);
  }
});

const openModal = () => {
  if (!modal) {
    const briefForm = document.querySelector("#briefForm");
    if (briefForm) {
      briefForm.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.assign("/contact/#briefForm");
    }
    return;
  }

  document.dispatchEvent(new Event("wtb:open-brief"));
  modal?.classList.add("is-open");
  modal?.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal?.querySelector("input[name='name']")?.focus();
};

const closeModal = () => {
  modal?.classList.remove("is-open");
  modal?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

modalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", openModal);
});

modalClosers.forEach((closer) => {
  closer.addEventListener("click", closeModal);
});

if (modal && (document.body.classList.contains("blog-article-page") || modal.dataset.wtbAutoBrief === "true")) {
  let lastBriefTrigger = null;
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const trigger = event.target.closest(".brief-modal-trigger");
    if (trigger) { lastBriefTrigger = trigger; return; }
    if (!document.body.classList.contains("blog-article-page")) return;
    const link = event.target.closest("a[href]");
    if (!link) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || !/^\/contact\/?$/.test(destination.pathname) || (destination.hash && destination.hash !== "#briefForm")) return;
    event.preventDefault();
    lastBriefTrigger = link;
    openModal();
  });
  modal.querySelectorAll("[data-modal-close]").forEach((closer) => {
    closer.addEventListener("click", () => lastBriefTrigger?.focus());
  });
  modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") lastBriefTrigger?.focus();
    if (event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll('button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), select, textarea, a[href]'));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  const blogBriefForm = modal.querySelector("#quickBriefForm");
  blogBriefForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const note = blogBriefForm.querySelector("#quickFormNote");
    const submit = blogBriefForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    note.textContent = "Sending your brief…";
    try {
      const response = await fetch(blogBriefForm.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(blogBriefForm) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || "Please try again or contact us on WhatsApp.");
      blogBriefForm.reset();
      note.textContent = "Thank you. Your brief has been sent and our team will get back to you.";
      const briefType = window.location.pathname.startsWith("/blog/") ? "blog_quick_brief" : "service_quick_brief";
      try { window.gtag?.("event", "form_submit_success", { form_type: briefType, source_path: window.location.pathname }); } catch {}
      try { window.gtag?.("event", "generate_lead", { lead_type: briefType, source_path: window.location.pathname }); } catch {}
    } catch (error) {
      note.textContent = error.message || "We could not send your brief. Please try again or use WhatsApp.";
    } finally {
      submit.disabled = false;
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) {
    closeModal();
  }

  if (event.key === "Escape" && navLinks?.classList.contains("is-open")) {
    navLinks.classList.remove("is-open");
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation menu");
  }
});

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("is-open") || false;
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation menu");
  });
});

const setupFormSpamGuards = () => {
  const forms = Array.from(document.querySelectorAll("form[action='/api/submit']"));
  const startedAt = Date.now();
  const tokenValue = `wtb-${startedAt}-${window.location.hostname.replace(/[^a-z0-9.-]/gi, "")}`;

  forms.forEach((form) => {
    [
      ["_form_started_at", String(startedAt)],
      ["_form_token", tokenValue],
      ["_contact_url", ""],
      ["company_url", ""],
    ].forEach(([name, value]) => {
      if (form.querySelector(`[name="${name}"]`)) {
        return;
      }

      const input = document.createElement("input");
      input.type = name === "_contact_url" || name === "company_url" ? "text" : "hidden";
      input.name = name;
      input.value = value;
      input.className = "hidden-field";
      input.tabIndex = -1;
      input.autocomplete = "off";
      input.setAttribute("aria-hidden", "true");
      form.appendChild(input);
    });

    const select = form.querySelector("select[name='service']");
    if (select && !Array.from(select.options).some((option) => option.value === "AI marketing consultancy" || option.textContent === "AI marketing consultancy")) {
      const option = document.createElement("option");
      option.textContent = "AI marketing consultancy";
      select.appendChild(option);
    }
  });
};

setupFormSpamGuards();

const buildShareLinks = ({ url, title, text, image }) => {
  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);
  const shareText = encodeURIComponent(text || title);
  const shareImage = encodeURIComponent(image || "");

  return [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${shareText}%20${shareUrl}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    },
    {
      label: "Threads",
      href: `https://www.threads.net/intent/post?text=${shareTitle}%20${shareUrl}`,
    },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`,
    },
    {
      label: "Pinterest",
      href: `https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${shareImage}&description=${shareTitle}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${shareTitle}&body=${shareText}%0A%0A${shareUrl}`,
      sameTab: true,
    },
  ];
};

const getShareAssetPath = (fileName) => {
  const prefix = document.body.classList.contains("blog-article-page") ? "../../assets/" : "../assets/";
  return `${prefix}${fileName}`;
};

const shareIcons = {
  WhatsApp: "icon-whatsapp.svg",
  X: "icon-x.svg",
  Facebook: "icon-facebook.svg",
  LinkedIn: "icon-linkedin.svg",
  Threads: "icon-threads.svg",
  Telegram: "icon-telegram.svg",
  Pinterest: "icon-pinterest.svg",
  Email: "icon-email.svg",
};

const renderShareAction = (item) => {
  const icon = shareIcons[item.label];
  const iconMarkup = icon ? `<img src="${getShareAssetPath(icon)}" alt="" aria-hidden="true" loading="lazy" decoding="async">` : "";
  return `<a href="${item.href}" ${item.sameTab ? "" : 'target="_blank" rel="noopener noreferrer"'}>${iconMarkup}<span>${item.label}</span></a>`;
};

const createSharePanel = ({ compact = false, rail = false } = {}) => {
  const canonical = document.querySelector("link[rel='canonical']")?.href || window.location.href;
  const title =
    document.querySelector("meta[property='og:title']")?.content ||
    document.title ||
    "WTB AI Marketing Agency";
  const description =
    document.querySelector("meta[property='og:description']")?.content ||
    document.querySelector("meta[name='description']")?.content ||
    "Useful marketing insight from WTB AI Marketing Agency.";
  const shareImage = document.querySelector("meta[property='og:image']")?.content;
  const panel = document.createElement("section");
  panel.className = rail ? "share-panel share-rail" : compact ? "share-panel share-panel-compact" : "share-panel";
  panel.setAttribute("aria-label", "Share this article");

  const links = buildShareLinks({ url: canonical, title, text: description, image: shareImage })
    .map(renderShareAction)
    .join("");

  const copyIcon = `<img src="${getShareAssetPath("icon-copy.svg")}" alt="" aria-hidden="true" loading="lazy" decoding="async">`;

  panel.innerHTML = rail
    ? `
    <button class="share-rail-toggle" type="button" aria-expanded="false">
      <span>Share blog</span>
    </button>
    <div class="share-popover">
      <div class="share-rail-copy">
        <strong>Share this blog</strong>
        <span>Send this article to someone who needs better marketing clarity.</span>
      </div>
      <div class="share-actions" aria-label="Share links">
        ${links}
        <button class="share-copy-link" type="button">${copyIcon}<span>Copy link</span></button>
      </div>
    </div>
    <p class="share-status" role="status" aria-live="polite"></p>
  `
    : `
    <div class="share-copy">
      <span>Share</span>
      <h2>Found this useful?</h2>
      <p>Share it with someone who needs better marketing clarity.</p>
    </div>
    <div class="share-actions">
      <button class="share-native" type="button">Share</button>
      ${links}
      <button class="share-copy-link" type="button">${copyIcon}<span>Copy link</span></button>
    </div>
    <p class="share-status" role="status" aria-live="polite"></p>
  `;

  const nativeButton = panel.querySelector(".share-native");
  const copyButton = panel.querySelector(".share-copy-link");
  const railToggle = panel.querySelector(".share-rail-toggle");
  const status = panel.querySelector(".share-status");

  if (!navigator.share) {
    nativeButton?.remove();
  } else {
    nativeButton?.addEventListener("click", async () => {
      try {
        await navigator.share({ title, text: description, url: canonical });
        status.textContent = "Thanks for sharing.";
      } catch {
        status.textContent = "";
      }
    });
  }

  copyButton?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(canonical);
      status.textContent = "Link copied.";
    } catch {
      status.textContent = "Copy this link: " + canonical;
    }
  });

  railToggle?.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("is-open");
    railToggle.setAttribute("aria-expanded", String(isOpen));
  });

  if (rail) {
    document.addEventListener("click", (event) => {
      if (!panel.contains(event.target)) {
        panel.classList.remove("is-open");
        railToggle?.setAttribute("aria-expanded", "false");
      }
    });
  }

  return panel;
};

const setupBlogSharing = () => {
  if (document.body.classList.contains("blog-article-page")) {
    document.body.appendChild(createSharePanel({ rail: true }));
  }

  if (document.body.classList.contains("blog-page")) {
    document.body.appendChild(createSharePanel({ rail: true }));
  }
};

setupBlogSharing();

const setupConversionTracking = () => {
  const forms = Array.from(document.querySelectorAll("form[action='/api/submit']"));

  if (document.body.classList.contains("blog-article-page")) {
    const reachedMilestones = new Set();
    const milestones = [50, 90];

    const trackArticleDepth = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const depth = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / scrollableHeight) * 100));
      milestones.forEach((milestone) => {
        if (depth < milestone || reachedMilestones.has(milestone)) return;
        reachedMilestones.add(milestone);
        trackAnalyticsEvent("article_read_depth", {
          article_path: window.location.pathname,
          percent_read: milestone,
        });
      });
    };

    window.addEventListener("scroll", trackArticleDepth, { passive: true });
    trackArticleDepth();
  }

  forms.forEach((form) => {
    let started = false;
    form.addEventListener("focusin", () => {
      if (started) return;
      started = true;
      trackAnalyticsEvent("form_start", { form_id: form.id || "wtb_brief_form" });
    });
    form.addEventListener("submit", () => {
      const parameters = {
        form_id: form.id || "wtb_brief_form",
        service: form.elements.service?.value || "not_selected",
        source_path: window.location.pathname,
      };
      trackAnalyticsEvent("form_submit_attempt", parameters);
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target.closest("a[href], button");
    if (!target) return;

    const href = target.getAttribute("href") || "";
    const clickParameters = {
      cta_text: (target.textContent || "").trim().replace(/\s+/g, " ").slice(0, 100),
      source_path: window.location.pathname,
    };

    if (target.matches(".brief-modal-trigger")) {
      trackAnalyticsEvent("brief_start", { location: "modal_trigger" });
      trackAnalyticsEvent("cta_click", { ...clickParameters, cta_type: "brief" });
    } else if (href.startsWith("https://wa.me/")) {
      const parameters = { ...clickParameters, channel: "whatsapp" };
      trackAnalyticsEvent("contact_click", parameters);
      trackAnalyticsEvent("whatsapp_click", parameters);
    } else if (href.includes("calendly.com")) {
      const parameters = { ...clickParameters, channel: "strategy_call" };
      trackAnalyticsEvent("contact_click", parameters);
      trackAnalyticsEvent("strategy_call_click", parameters);
    } else if (href.startsWith("tel:")) {
      trackAnalyticsEvent("contact_click", { channel: "phone" });
    } else if (/\/contact\/?(?:[?#].*)?$/.test(href)) {
      const parameters = { ...clickParameters, channel: "contact_form" };
      trackAnalyticsEvent("contact_click", parameters);
      trackAnalyticsEvent("cta_click", { ...parameters, cta_type: "contact" });
    } else if (/\/website-brief\/?(?:[?#].*)?$/.test(href)) {
      const parameters = { ...clickParameters, location: "website_brief_link" };
      trackAnalyticsEvent("brief_start", parameters);
      trackAnalyticsEvent("cta_click", { ...parameters, cta_type: "brief" });
    }
  });
};

setupConversionTracking();

if (formNote) {
  document.querySelector("#briefForm")?.addEventListener("submit", () => {
    formNote.textContent = "Sending your brief securely now.";
  });
}

if (quickFormNote) {
  document.querySelector("#quickBriefForm")?.addEventListener("submit", () => {
    quickFormNote.textContent = "Sending your brief securely now.";
  });
}

const websiteBriefForm = document.querySelector("#websiteBriefForm");

const formatNaira = (amount) => `\u20a6${Number(amount || 0).toLocaleString("en-NG")}`;
const basicWebsitePrice = 150000;
const adsBudgetForm = document.querySelector("#adsBudgetForm");
const adsEstimateLeadForm = document.querySelector("#adsEstimateLeadForm");
const adsEstimateNote = document.querySelector("#adsEstimateNote");
const adsCalculatorShareButtons = Array.from(document.querySelectorAll("[data-share-calculator]"));

const getCleanAdsCalculatorUrl = () => {
  const canonical = document.querySelector("link[rel='canonical']")?.href;
  return canonical || `${window.location.origin}${window.location.pathname}`;
};

const hydrateAdsCalculatorFromUrl = () => {
  if (!adsBudgetForm || !window.location.search) {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  const allowedFields = [
    "industry",
    "goal",
    "budget",
    "duration_value",
    "duration_unit",
    "location",
    "platform",
    "creative",
    "destination",
    "actual_cpc",
    "actual_conversion_rate",
    "close_rate",
    "gross_profit",
  ];
  let hydrated = false;

  allowedFields.forEach((field) => {
    const value = params.get(field);
    const control = adsBudgetForm.elements[field];

    if (!value || !control) {
      return;
    }

    if (control.tagName === "SELECT" && !Array.from(control.options).some((option) => option.value === value)) {
      return;
    }

    control.value = value;
    hydrated = true;
  });

  return hydrated;
};

const cleanAdsCalculatorUrl = () => {
  if (!adsBudgetForm || !window.history?.replaceState || !window.location.search) {
    return;
  }

  const cleanUrl = `${window.location.pathname}${window.location.hash || ""}`;
  window.history.replaceState({}, document.title, cleanUrl);
};

const formatCompactNumber = (value) => {
  const number = Math.max(0, Math.round(value || 0));

  if (number >= 1000000) {
    return `${(number / 1000000).toFixed(number >= 10000000 ? 0 : 1)}M`;
  }

  if (number >= 1000) {
    return `${(number / 1000).toFixed(number >= 10000 ? 0 : 1)}k`;
  }

  return number.toLocaleString("en-NG");
};

const calculateAdsEstimate = () => {
  if (!adsBudgetForm) {
    return null;
  }

  const values = Object.fromEntries(new FormData(adsBudgetForm).entries());
  const budget = Math.max(Number(values.budget || 0), 0);
  const actualCpc = Number(values.actual_cpc || 0);
  const actualConversionRate = Number(values.actual_conversion_rate || 0);
  const closeRate = Number(values.close_rate || 0);
  const grossProfit = Number(values.gross_profit || 0);
  const supportsActions = !["awareness", "traffic"].includes(values.goal);
  const durationValue = Math.max(Number(values.duration_value || 30), 1);
  const durationUnit = values.duration_unit || "days";
  const campaignDays =
    durationUnit === "weeks"
      ? durationValue * 7
      : durationUnit === "months"
        ? durationValue * 30
        : durationValue;
  const industryFactors = {
    ecommerce: { cost: 1.12, conversion: 0.92, label: "Ecommerce" },
    real_estate: { cost: 1.72, conversion: 0.72, label: "Real estate" },
    fashion_beauty: { cost: 1.08, conversion: 0.98, label: "Fashion, beauty, or cosmetics" },
    education: { cost: 1.18, conversion: 1.03, label: "Education" },
    food: { cost: 0.92, conversion: 1.1, label: "Food and hospitality" },
    healthcare: { cost: 1.34, conversion: 0.86, label: "Healthcare or wellness" },
    fintech: { cost: 1.62, conversion: 0.74, label: "Fintech or finance" },
    logistics: { cost: 1.22, conversion: 0.9, label: "Logistics or delivery service" },
    travel_hospitality: { cost: 1.26, conversion: 0.88, label: "Travel, hotel, or short-let" },
    events_entertainment: { cost: 1.02, conversion: 1.04, label: "Events or entertainment" },
    automotive: { cost: 1.46, conversion: 0.78, label: "Automotive or car sales" },
    construction: { cost: 1.42, conversion: 0.8, label: "Construction or home services" },
    professional: { cost: 1.36, conversion: 0.88, label: "Professional service" },
    legal: { cost: 1.58, conversion: 0.82, label: "Legal or consulting" },
    personal_brand: { cost: 0.96, conversion: 1.0, label: "Personal brand" },
  };
  const locationFactors = {
    lagos: { cost: 1.24, label: "Lagos" },
    abuja: { cost: 1.15, label: "Abuja / FCT" },
    rivers: { cost: 1.1, label: "Rivers State / Port Harcourt" },
    oyo: { cost: 1.05, label: "Oyo State" },
    ogun: { cost: 1.04, label: "Ogun State" },
    kano: { cost: 1.08, label: "Kano State" },
    kaduna: { cost: 1.03, label: "Kaduna State" },
    edo: { cost: 1.02, label: "Edo State" },
    delta: { cost: 1.01, label: "Delta State" },
    anambra: { cost: 1.03, label: "Anambra State" },
    enugu: { cost: 0.99, label: "Enugu State" },
    akwa_ibom: { cost: 0.98, label: "Akwa Ibom State" },
    kwara: { cost: 0.96, label: "Kwara State" },
    imo: { cost: 0.97, label: "Imo State" },
    nigeria: { cost: 1.0, label: "Nigeria-wide" },
    outside_major: { cost: 0.9, label: "Other Nigerian states" },
  };
  const creativeFactors = {
    weak: { ctr: 0.72, conversion: 0.76, label: "weak or untested creative" },
    average: { ctr: 1, conversion: 1, label: "average creative" },
    strong: { ctr: 1.35, conversion: 1.22, label: "strong creative and offer" },
  };
  const destinationFactors = {
    whatsapp: { conversion: 1.16, label: "WhatsApp chat" },
    landing: { conversion: 1.05, label: "landing page" },
    website: { conversion: 0.9, label: "website page" },
    form: { conversion: 1.1, label: "lead form" },
  };
  const goalFactors = {
    awareness: { conversion: 0.45, label: "brand awareness" },
    traffic: { conversion: 0.65, label: "website traffic" },
    leads: { conversion: 1, label: "leads" },
    whatsapp: { conversion: 1.1, label: "WhatsApp messages" },
    sales: { conversion: 0.52, label: "online sales" },
    bookings: { conversion: 0.84, label: "bookings or calls" },
  };
  const platformMetrics = {
    meta: { label: "Meta", cpm: 2800, ctr: 0.012, cvr: 0.072 },
    google: { label: "Google", cpc: 520, ctr: 0.05, cvr: 0.095 },
    tiktok: { label: "TikTok", cpm: 1900, ctr: 0.009, cvr: 0.045 },
  };
  const recommendedSplits = {
    awareness: { meta: 0.55, google: 0.15, tiktok: 0.3 },
    traffic: { meta: 0.45, google: 0.4, tiktok: 0.15 },
    leads: { meta: 0.45, google: 0.45, tiktok: 0.1 },
    whatsapp: { meta: 0.8, google: 0.2 },
    sales: { meta: 0.55, google: 0.35, tiktok: 0.1 },
    bookings: { meta: 0.35, google: 0.6, tiktok: 0.05 },
  };
  const singlePlatformSplits = {
    meta: { meta: 1 },
    google: { google: 1 },
    tiktok: { tiktok: 1 },
  };

  const industry = industryFactors[values.industry] || industryFactors.ecommerce;
  const location = locationFactors[values.location] || locationFactors.nigeria;
  const creative = creativeFactors[values.creative] || creativeFactors.average;
  const destination = destinationFactors[values.destination] || destinationFactors.whatsapp;
  const goal = goalFactors[values.goal] || goalFactors.leads;
  const split = values.platform === "recommend" ? recommendedSplits[values.goal] || recommendedSplits.leads : singlePlatformSplits[values.platform] || recommendedSplits.leads;
  const dailyBudget = budget / campaignDays;
  const durationEfficiency =
    campaignDays < 7
      ? 0.76
      : campaignDays < 14
        ? 0.88
        : campaignDays > 120
          ? 0.9
          : 1;
  const deliveryPressure =
    dailyBudget < 5000
      ? 0.86
      : dailyBudget > 100000
        ? 0.94
        : 1;

  const qualityMultiplier = industry.conversion * creative.conversion * destination.conversion * goal.conversion * durationEfficiency * deliveryPressure;
  const costMultiplier = industry.cost * location.cost;
  let impressions = 0;
  let clicks = 0;
  let actions = 0;

  Object.entries(split).forEach(([platform, ratio]) => {
    const spend = budget * ratio;
    const metric = platformMetrics[platform];
    const ctr = metric.ctr * creative.ctr;
    let platformClicks = 0;
    let platformImpressions = 0;

    if (actualCpc > 0) {
      platformClicks = spend / actualCpc;
      platformImpressions = platformClicks / Math.max(ctr, 0.001);
    } else if (metric.cpc) {
      const cpc = metric.cpc * costMultiplier;
      platformClicks = spend / cpc;
      platformImpressions = platformClicks / Math.max(ctr, 0.001);
    } else {
      const cpm = metric.cpm * costMultiplier;
      platformImpressions = (spend / cpm) * 1000;
      platformClicks = platformImpressions * ctr;
    }

    impressions += platformImpressions;
    clicks += platformClicks;
    if (supportsActions) {
      actions += platformClicks * (actualConversionRate > 0 ? actualConversionRate / 100 : metric.cvr * qualityMultiplier);
    }
  });

  const conservative = supportsActions ? Math.round(actions * 0.5) : null;
  const expected = supportsActions ? Math.round(actions) : null;
  const strong = supportsActions ? Math.max(expected, Math.round(actions * 1.5)) : null;
  const costPerAction = expected > 0 ? budget / expected : null;
  const breakEvenCost = grossProfit > 0 && supportsActions && (values.goal === "sales" || closeRate > 0)
    ? grossProfit * (values.goal === "sales" ? 1 : closeRate / 100)
    : null;
  const actionLabel = values.goal === "sales" ? "orders" : values.goal === "whatsapp" ? "WhatsApp enquiries" : values.goal === "bookings" ? "booking enquiries" : "enquiries";
  const runway =
    campaignDays < 7
      ? "Too short"
      : campaignDays < 14
        ? "Tight"
        : campaignDays < 45
          ? "Good"
          : "Long enough";
  const budgetAdvice =
    dailyBudget < 5000
      ? "Your daily budget is tight. Focus on one clear objective, one strong offer, and fewer platforms."
      : campaignDays < 7
        ? "The campaign window is short. Expect higher pressure and less learning time."
        : budget < 500000
          ? "This is a useful testing budget. Use it to validate creative, offer, and lead quality."
          : "This budget can support creative testing and weekly optimization. Add retargeting only if you have a usable warm audience.";
  const durationLabel = `${campaignDays} day${campaignDays === 1 ? "" : "s"}`;
  const difficultyScore =
    industry.cost * location.cost * (1 / Math.max(industry.conversion, 0.45)) * (1 / Math.max(goal.conversion, 0.45));
  const difficultyLevel =
    difficultyScore >= 3.2
      ? "Very high"
      : difficultyScore >= 2.2
        ? "High"
        : difficultyScore >= 1.35
          ? "Moderate"
          : "Lower";
  const difficultyNote =
    difficultyLevel === "Very high"
      ? `${industry.label} in ${location.label} is a difficult lead environment. Use stronger proof, sharper creative, and clearer conversion paths before scaling.`
      : difficultyLevel === "High"
        ? `${industry.label} in ${location.label} is competitive, so weak creative, unclear offers, or weak conversion pages can raise your cost per lead quickly.`
        : difficultyLevel === "Moderate"
          ? `${industry.label} in ${location.label} has normal campaign pressure. Creative quality, offer clarity, and destination quality will decide how close you get to the strong range.`
          : `${industry.label} in ${location.label} usually gives more room to test, but the offer and creative still need to be clear.`;
  const methodologyNote = `${actualCpc > 0 ? "Your CPC" : "Illustrative platform cost"} and ${actualConversionRate > 0 ? "your click-to-action rate" : "illustrative conversion rates"} used. Other assumptions: ${industry.label.toLowerCase()}, ${location.label}, ${goal.label}, ${creative.label}, ${destination.label}, platform mix, and ${durationLabel}. These are not measured local market benchmarks.`;
  const splitText = Object.entries(split)
    .map(([platform, ratio]) => `${platformMetrics[platform].label}: ${Math.round(ratio * 100)}%`)
    .join(", ");
  const objectiveAdvice =
    values.goal === "awareness"
      ? "Objective setup: optimize for reach, video views, or engagement before asking cold audiences to buy."
      : values.goal === "traffic"
        ? "Objective setup: optimize for quality traffic and retarget people who visit the page."
        : values.goal === "sales"
          ? "Objective setup: use conversion or sales campaigns only when tracking, offer, and product page are ready."
          : values.goal === "whatsapp"
            ? "Objective setup: keep the WhatsApp path fast, direct, and ready for immediate replies."
            : "Objective setup: optimize for leads or enquiries, then qualify and follow up quickly.";
  const summary = supportsActions
    ? `${formatNaira(budget)} over ${durationLabel} for ${industry.label.toLowerCase()} in ${location.label}: about ${formatCompactNumber(clicks)} clicks and ${conservative}-${strong} possible ${actionLabel} in illustrative scenarios.`
    : `${formatNaira(budget)} over ${durationLabel}: about ${formatCompactNumber(impressions)} impressions and ${formatCompactNumber(clicks)} clicks in an illustrative scenario. No leads are forecast for this goal.`;
  const businessCheck = !supportsActions
    ? { title: "Choose a conversion goal", note: "Awareness and traffic estimates do not establish customer value. Select leads, WhatsApp, sales, or bookings to compare costs with your economics." }
    : !breakEvenCost
      ? { title: "Add your business numbers", note: values.goal === "sales" ? "Enter gross profit per order to see the maximum break-even cost per order." : "Enter gross profit per customer and your enquiry-to-customer rate to see the maximum break-even cost per enquiry." }
      : !costPerAction
        ? { title: "Not enough estimated actions", note: "This scenario rounds to no actions. Test a longer period, improve the offer, or add your actual conversion rate before spending." }
        : { title: costPerAction <= breakEvenCost ? "Within your break-even threshold" : "Above your break-even threshold", note: `Illustrative cost: ${formatNaira(Math.round(costPerAction))} per ${values.goal === "sales" ? "order" : "enquiry"}. Your maximum from the numbers entered: ${formatNaira(Math.round(breakEvenCost))}. This comparison excludes overhead, agency fees, and repeat purchases.` };
  const improvementLever =
    values.creative === "weak"
      ? "Biggest lever: improve the creative and offer before increasing budget."
      : values.destination === "website"
          ? "Biggest lever: improve the landing page or lead path before scaling spend."
          : "Biggest lever: test creative angles, lead quality, and follow-up speed before increasing spend.";

  return {
    budget,
    impressions,
    clicks,
    conservative,
    expected,
    strong,
    costPerAction,
    breakEvenCost,
    actionLabel,
    supportsActions,
    dailyBudget,
    campaignDays,
    runway,
    split,
    splitText,
    goal,
    budgetAdvice,
    summary,
    improvementLever,
    objectiveAdvice,
    difficultyLevel,
    difficultyNote,
    methodologyNote,
    businessCheck,
    hasOwnData: actualCpc > 0 || actualConversionRate > 0,
    hiddenSummary: `${summary} Daily budget: ${formatNaira(Math.round(dailyBudget))}. Platform split: ${splitText}. ${businessCheck.title}: ${businessCheck.note} Creative: ${creative.label}. Destination: ${destination.label}. ${objectiveAdvice} This is a planning scenario, not a guaranteed result.`,
  };
};

const renderAdsEstimate = () => {
  const estimate = calculateAdsEstimate();

  if (!estimate) {
    return;
  }

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) {
      element.textContent = value;
    }
  };

  setText("[data-ads-summary]", estimate.summary);
  setText("[data-ads-fit]", estimate.budgetAdvice);
  setText("[data-ads-impressions]", formatCompactNumber(estimate.impressions));
  setText("[data-ads-clicks]", formatCompactNumber(estimate.clicks));
  setText("[data-ads-action-label]", estimate.supportsActions ? (estimate.actionLabel === "orders" ? "Orders" : "Enquiries") : "Enquiries / orders");
  setText("[data-ads-cost-label]", estimate.actionLabel === "orders" ? "Cost per order" : "Cost per enquiry");
  setText("[data-ads-leads]", estimate.supportsActions ? `${estimate.conservative}-${estimate.strong}` : "Not forecast");
  setText("[data-ads-cpl]", estimate.costPerAction ? formatNaira(Math.round(estimate.costPerAction)) : "Not forecast");
  setText("[data-ads-daily]", formatNaira(Math.round(estimate.dailyBudget)));
  setText("[data-ads-duration]", `${estimate.campaignDays} days`);
  setText("[data-ads-break-even]", estimate.breakEvenCost ? formatNaira(Math.round(estimate.breakEvenCost)) : "Add your numbers");
  setText("[data-ads-runway]", estimate.runway);
  setText("[data-ads-conservative]", estimate.supportsActions ? estimate.conservative : "—");
  setText("[data-ads-expected]", estimate.supportsActions ? estimate.expected : "—");
  setText("[data-ads-strong]", estimate.supportsActions ? estimate.strong : "—");
  setText("[data-ads-range]", estimate.supportsActions ? `Possible ${estimate.actionLabel}; scenario bands are not probabilities or guaranteed results.` : "Awareness and traffic goals do not produce a credible enquiry or sales forecast from this model.");
  setText("[data-ads-business-check]", estimate.businessCheck.title);
  setText("[data-ads-business-note]", estimate.businessCheck.note);
  setText("[data-ads-difficulty]", estimate.difficultyLevel);
  setText("[data-ads-methodology]", `${estimate.difficultyNote} ${estimate.methodologyNote}`);
  setText("[data-ads-lever]", estimate.improvementLever);
  setText("[data-ads-objective]", estimate.objectiveAdvice);

  const splitContainer = document.querySelector("[data-platform-split]");
  if (splitContainer) {
    splitContainer.innerHTML = Object.entries(estimate.split)
      .map(([platform, ratio]) => {
        const label = { meta: "Meta", google: "Google", tiktok: "TikTok", retargeting: "Retarget" }[platform] || platform;
        const percent = Math.round(ratio * 100);
        return `<div class="split-row"><span>${label}</span><div class="split-bar"><span style="width:${percent}%"></span></div><strong>${percent}%</strong></div>`;
      })
      .join("");
  }

  const hiddenEstimate = document.querySelector("[data-ads-hidden-estimate]");
  if (hiddenEstimate) {
    hiddenEstimate.value = estimate.hiddenSummary;
  }

  const whatsappLink = document.querySelector("[data-ads-whatsapp]");
  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/2348097585489?text=${encodeURIComponent(`Hello WTB, I used your ads calculator. ${estimate.summary} Please help me review the plan.`)}`;
  }
};

adsBudgetForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const resultCard = document.querySelector("[data-ads-result-card]");
  const submitButton = adsBudgetForm.querySelector(".calculator-submit");

  if (resultCard) {
    resultCard.classList.add("is-calculating");
  }

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Calculating...";
  }

  setTimeout(() => {
    renderAdsEstimate();
    const estimate = calculateAdsEstimate();
    if (estimate) {
      trackAnalyticsEvent("ads_calculator_complete", {
        goal: adsBudgetForm.elements.goal.value,
        platform: adsBudgetForm.elements.platform.value,
        has_own_data: estimate.hasOwnData,
      });
    }
    cleanAdsCalculatorUrl();

    if (resultCard) {
      resultCard.classList.remove("is-calculating");
      resultCard.classList.add("has-calculated");
    }

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Calculate estimate";
    }
  }, 900);
});

document.querySelector("[data-ads-cta]")?.addEventListener("click", () => {
  trackAnalyticsEvent("ads_calculator_review_click", { source_path: window.location.pathname });
});

if (adsBudgetForm) {
  const resultCard = document.querySelector("[data-ads-result-card]");
  resultCard?.classList.remove("has-calculated");

  if (hydrateAdsCalculatorFromUrl()) {
    renderAdsEstimate();
    resultCard?.classList.add("has-calculated");
    cleanAdsCalculatorUrl();
  }
}

document.querySelector("[data-copy-estimate]")?.addEventListener("click", async () => {
  const estimate = calculateAdsEstimate();

  if (!estimate) {
    return;
  }

  try {
    await navigator.clipboard.writeText(estimate.hiddenSummary);
    document.querySelector("[data-copy-estimate]").textContent = "Estimate copied";
  } catch {
    document.querySelector("[data-copy-estimate]").textContent = "Copy unavailable";
  }
});

adsCalculatorShareButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const shareData = {
      title: "Ads Budget Calculator Nigeria",
      text: "Use this free Nigerian ads budget calculator to estimate reach, clicks, leads, CPL, and campaign pressure before spending.",
      url: getCleanAdsCalculatorUrl(),
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard.writeText(shareData.url);
      button.textContent = "Link copied";
      window.setTimeout(() => {
        button.textContent = "Share calculator";
      }, 1800);
    } catch {
      button.textContent = "Copy link";
    }
  });
});

const adsReviewTrigger = document.querySelector("[data-ads-review]");
const adsLeadSection = document.querySelector("#ads-lead");
const adsLeadCard = adsLeadSection?.querySelector(".ads-lead-card");

adsReviewTrigger?.addEventListener("click", (event) => {
  if (!adsLeadCard || typeof HTMLDialogElement === "undefined") return;
  event.preventDefault();
  let dialog = document.querySelector("#adsReviewDialog");
  if (!dialog) {
    dialog = document.createElement("dialog");
    dialog.id = "adsReviewDialog";
    dialog.setAttribute("aria-label", "Request an ads budget review");
    dialog.style.cssText = "width:min(94vw,850px);max-height:90vh;overflow:auto;padding:1rem;border:1px solid #4b5563;border-radius:16px;background:#15191d;color:#fff";
    const close = document.createElement("button");
    close.type = "button";
    close.className = "button button-ghost";
    close.textContent = "Close";
    close.addEventListener("click", () => dialog.close());
    dialog.append(close);
    document.body.append(dialog);
    dialog.addEventListener("close", () => {
      adsLeadSection.append(adsLeadCard);
      adsReviewTrigger.focus();
    });
  }
  dialog.append(adsLeadCard);
  dialog.showModal();
});

adsEstimateLeadForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  renderAdsEstimate();
  const submit = adsEstimateLeadForm.querySelector('button[type="submit"]');
  if (submit) submit.disabled = true;
  if (adsEstimateNote) {
    adsEstimateNote.textContent = "Sending your estimate and campaign details securely now.";
  }
  try {
    const response = await fetch(adsEstimateLeadForm.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(adsEstimateLeadForm) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.success) throw new Error(result.message || "Please try again or contact us on WhatsApp.");
    adsEstimateLeadForm.reset();
    if (adsEstimateNote) adsEstimateNote.textContent = "Thank you. Your request has been sent. Our team will get back to you.";
    trackAnalyticsEvent("form_submit_success", { form_type: "ads_budget_review", source_path: window.location.pathname });
    trackAnalyticsEvent("generate_lead", { lead_type: "ads_budget_review", source_path: window.location.pathname });
  } catch (error) {
    if (adsEstimateNote) adsEstimateNote.textContent = error.message || "We could not send your request. Please try again or use WhatsApp.";
  } finally {
    if (submit) submit.disabled = false;
  }
});

const updateWebsiteBriefPricing = () => {
  if (!websiteBriefForm) {
    return null;
  }

  const enteredBaseValue = Number(websiteBriefForm.querySelector("[name='budget']")?.value || 0);
  const baseValue = enteredBaseValue > 0 ? Math.max(enteredBaseValue, basicWebsitePrice) : basicWebsitePrice;
  const websiteType = websiteBriefForm.querySelector("[name='website_type']")?.value || "";
  const pages = Array.from(websiteBriefForm.querySelectorAll("[name='pages[]']:checked")).map((item) => item.value);
  const features = Array.from(websiteBriefForm.querySelectorAll("[name='features[]']:checked")).map((item) => item.value);
  const premiumAddons = Array.from(websiteBriefForm.querySelectorAll("[name='premium_addons[]']:checked")).map((item) => item.value);
  const ecommerceAddon = websiteBriefForm.querySelector("[name='ecommerce_addon']")?.value || "";
  const seoAddon = websiteBriefForm.querySelector("[name='seo_addon']")?.value || "";
  const ecommerceSuggested = websiteType === "Ecommerce store" || pages.includes("Shop") || features.includes("Product checkout");
  const seoSuggested = features.includes("SEO setup");
  const ecommerceSelected = premiumAddons.includes("Ecommerce setup") || ecommerceAddon === "Ecommerce setup" || ecommerceSuggested;
  const seoSelected = premiumAddons.includes("SEO setup") || seoAddon === "SEO setup" || seoSuggested;
  const addonRules = [
    { feature: "SEO setup", label: "SEO setup", amount: 100000 },
    { feature: "Payment gateway", label: "Payment gateway integration", amount: 150000 },
    { feature: "Newsletter", label: "Newsletter signup setup", amount: 80000 },
    { feature: "Blog", label: "Blog setup", amount: 120000 },
    { feature: "Live chat", label: "Live chat setup", amount: 75000 },
    { feature: "User login", label: "User login/member access", amount: 500000 },
    { feature: "File upload", label: "File upload system", amount: 250000 },
    { feature: "Google Analytics", label: "Google Analytics setup", amount: 50000 },
    { feature: "Search Console", label: "Google Search Console setup", amount: 50000 },
    { feature: "Social preview", label: "Social preview image setup", amount: 50000 },
    { feature: "Custom domain", label: "Custom domain payment for 1 year", amount: 70000 },
  ];
  const addons = addonRules
    .filter((rule) => features.includes(rule.feature))
    .map(({ label, amount }) => ({ label, amount }));

  if (seoSelected && !addons.some((item) => item.label === "SEO setup")) {
    addons.push({ label: "SEO setup", amount: 100000 });
  }

  if (ecommerceSelected) {
    addons.push({ label: "Ecommerce setup", amount: 400000 });
  }

  const addonTotal = addons.reduce((sum, item) => sum + item.amount, 0);
  const finalTotal = baseValue + addonTotal;
  const addonText = addons.length
    ? addons.map((item) => `${item.label}: ${formatNaira(item.amount)}`).join("; ")
    : "No paid add-ons selected.";
  const totalText = baseValue
    ? `${formatNaira(finalTotal)} total (${formatNaira(baseValue)} base + ${formatNaira(addonTotal)} add-ons)`
    : `Basic website base starts from ${formatNaira(basicWebsitePrice)}.`;

  websiteBriefForm.querySelector("[name='base_budget_amount']").value = formatNaira(baseValue);
  websiteBriefForm.querySelector("[name='selected_addons']").value = addonText;
  websiteBriefForm.querySelector("[name='final_budget_amount']").value = formatNaira(finalTotal);
  websiteBriefForm.querySelector("[data-budget-total]").textContent = totalText;
  websiteBriefForm.querySelector("[data-budget-addons]").textContent = addonText;

  return { baseValue, addonTotal, finalTotal, addonText };
};

websiteBriefForm?.addEventListener("input", updateWebsiteBriefPricing);
websiteBriefForm?.addEventListener("change", updateWebsiteBriefPricing);
updateWebsiteBriefPricing();

const addAiExplorersFooterLink = () => {
  document.querySelectorAll(".footer-grid").forEach((footerGrid) => {
    if (footerGrid.querySelector(".footer-products")) return;
    const productColumn = document.createElement("div");
    productColumn.className = "footer-column footer-products";
    productColumn.innerHTML = '<h3>Products</h3><a href="/ai-explorers/">AI Explorers</a><small>Family AI workbook for ages 5-11.</small>';
    const socials = footerGrid.querySelector(".footer-socials");
    footerGrid.insertBefore(productColumn, socials || null);
  });
};

addAiExplorersFooterLink();

const hydrateLatestBlogStrips = async () => {
  const strips = document.querySelectorAll(".top-posts-strip");

  if (!strips.length) {
    return;
  }

  try {
    const response = await fetch("/blog/", { credentials: "same-origin" });

    if (!response.ok) {
      return;
    }

    const blogHtml = await response.text();
    const blogDoc = new DOMParser().parseFromString(blogHtml, "text/html");
    const blogCards = Array.from(blogDoc.querySelectorAll(".blog-card-link"))
      .map((card) => {
        const href = card.getAttribute("href");
        const absoluteUrl = new URL(href, `${window.location.origin}/blog/`);

        if (absoluteUrl.origin !== window.location.origin || !absoluteUrl.pathname.startsWith("/blog/")) {
          return null;
        }

        const title = card.querySelector("h2")?.textContent?.trim();
        const category = card.querySelector("span")?.textContent?.trim() || "WTB blog";

        if (!title) {
          return null;
        }

        return {
          href: absoluteUrl.pathname,
          title,
          category,
        };
      })
      .filter(Boolean)
      .slice(0, 5);

    if (blogCards.length < 5) {
      return;
    }

    const renderCards = [...blogCards, ...blogCards]
      .map((post, index) => {
        const hiddenAttrs = index >= blogCards.length ? ' aria-hidden="true" tabindex="-1"' : "";
        return `<a class="top-post-card" href="${post.href}"${hiddenAttrs}><span>${post.category}</span><strong>${post.title}</strong><small>Read the guide</small></a>`;
      })
      .join("");

    strips.forEach((strip) => {
      const track = strip.querySelector(".top-posts-track");

      if (track) {
        track.innerHTML = renderCards;
      }
    });
  } catch {
    // Keep the static fallback cards if the blog index cannot be read, such as local file previews.
  }
};

hydrateLatestBlogStrips();

const searchVisibilityPath = window.location.pathname.toLowerCase();
if (/^\/(?:seo-(?:agency|expert|pricing)-[^/]+|blog\/(?:[^/]*seo[^/]*|google-ai-search[^/]*|[^/]*ai-search[^/]*|why-website-not-ranking-google[^/]*))\/?$/.test(searchVisibilityPath)) {
  const article = document.querySelector("main .article-body");
  const sections = document.querySelectorAll("main > section");
  const placement = article?.querySelectorAll("h2")[1] || sections[2];
  if (placement) {
    const visual = document.createElement("section");
    visual.className = "search-visibility-illustration";
    visual.setAttribute("aria-label", "How search visibility can look");
    visual.innerHTML = '<div class="section-shell"><div class="search-visibility-illustration-inner"><div><p class="eyebrow">Search and AI discovery</p><h2>Can customers find your business when they search?</h2><p>Useful pages can appear in search results and sometimes be cited or mentioned in AI answers. We help businesses improve their content, technical foundations and route to an enquiry.</p><p class="search-visibility-illustration-note">Illustration based on an example search. Results and AI answers vary by query, location and time; placement is not guaranteed.</p></div><figure><img src="/assets/wtb-ai-search-visibility-illustration.jpg" alt="Illustration of a WTB search result and an AI overview mentioning the agency" width="800" height="999" loading="lazy" decoding="async"><figcaption>Example of search results and AI visibility, presented as an illustration.</figcaption></figure></div></div>';
    placement.before(visual);
  }
}

websiteBriefForm?.addEventListener("submit", (event) => {
  const pricing = updateWebsiteBriefPricing();
  const finalBudget = pricing?.baseValue ? formatNaira(pricing.finalTotal) : formatNaira(basicWebsitePrice);
  const baseBudget = pricing?.baseValue ? formatNaira(pricing.baseValue) : formatNaira(basicWebsitePrice);
  const addons = pricing?.addonText || "No paid add-ons selected.";
  const autoresponse = websiteBriefForm.querySelector("[name='_autoresponse']");

  if (autoresponse) {
    autoresponse.value = `Thank you for sending your website brief to WTB AI Marketing Agency. We have received your details and will review your project. Your base website budget is: ${baseBudget}. Add-ons selected: ${addons}. Your final calculated payment amount is: ${finalBudget}. If anything is missing, do not worry; we can create the missing copy, images, brand direction, page structure, SEO keywords, and other website materials for you so we do not waste time. To proceed, kindly make payment of ${finalBudget} to: Bank: GT Bank. Account Name: Olukoya Oluwole. Account Number: 0116506079. After payment, please send your payment confirmation receipt to wolexzthebrand@gmail.com or WhatsApp +234 809 758 5489. Once confirmed, we will advise the next step for your website project.`;
  }

  websiteBriefNote.textContent = `Sending your website brief securely now. Check your email after submission for payment details matching: ${finalBudget}.`;
});

