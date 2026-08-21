/* ==========================================================================
   Kohan R&R — site behaviour
   No dependencies. Everything degrades gracefully without JS.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     CONFIG — set this once when you pick a form service.
     Leave it as "" and the quote form opens the customer's email app
     pre-filled instead (works with zero setup, but is less reliable).
     Example: "https://formspree.io/f/abcdwxyz"
     ------------------------------------------------------------------ */
  var FORM_ENDPOINT = "";
  var BUSINESS_EMAIL = "Contact@kohanrandr.ca";

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==================================================================
     1. Header — solid background once scrolled off the hero
     ================================================================== */
  var header = $(".header");
  var mobileCta = $(".mobile-cta");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("header--solid", y > 40);
    if (mobileCta) mobileCta.classList.toggle("is-shown", y > 520);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ==================================================================
     2. Mobile drawer
     ================================================================== */
  var burger = $(".burger");
  var drawer = $(".drawer");

  function setDrawer(open) {
    if (!burger || !drawer) return;
    burger.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("is-open", open);
    document.body.classList.toggle("is-locked", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      var first = $(".drawer__link", drawer);
      if (first) first.focus();
    }
  }

  if (burger) {
    burger.addEventListener("click", function () {
      setDrawer(burger.getAttribute("aria-expanded") !== "true");
    });
  }
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setDrawer(false);
    });
  }

  /* ==================================================================
     3. Scrollspy — highlight the section you are looking at
     ================================================================== */
  var navLinks = $$(".nav__link[href^='#']");
  var sections = navLinks
    .map(function (l) { return document.getElementById(l.getAttribute("href").slice(1)); })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (l) {
          l.setAttribute("aria-current", String(l.getAttribute("href") === "#" + entry.target.id));
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ==================================================================
     4. Reveal on scroll
     ================================================================== */
  var revealables = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = parseInt(el.getAttribute("data-delay") || "0", 10);
        setTimeout(function () { el.classList.add("is-in"); }, delay);
        obs.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    revealables.forEach(function (el) { revealer.observe(el); });
  }

  /* ==================================================================
     5. Work gallery — filtering
     ================================================================== */
  var filters = $$(".filter");
  var cards = $$(".work-card");

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var want = btn.getAttribute("data-filter");
      filters.forEach(function (f) { f.setAttribute("aria-pressed", String(f === btn)); });
      cards.forEach(function (card) {
        var match = want === "all" || card.getAttribute("data-category") === want;
        card.hidden = !match;
      });
    });
  });

  /* ==================================================================
     6. Lightbox
     ================================================================== */
  var lb        = $(".lightbox");
  var lbImg     = $(".lightbox__img");
  var lbTitle   = $(".lightbox__cap strong");
  var lbMeta    = $(".lightbox__cap span");
  var lbCount   = $(".lightbox__count");
  var lastFocus = null;
  var visible   = [];
  var index     = 0;

  function render() {
    var card = visible[index];
    if (!card || !lbImg) return;
    var img = $("img", card);
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.getAttribute("alt") || "";
    if (lbTitle) lbTitle.textContent = card.getAttribute("data-title") || "";
    if (lbMeta)  lbMeta.textContent  = card.getAttribute("data-meta") || "";
    if (lbCount) lbCount.textContent = (index + 1) + " / " + visible.length;
  }

  function openLb(card) {
    if (!lb) return;
    visible = cards.filter(function (c) { return !c.hidden; });
    index = visible.indexOf(card);
    if (index < 0) index = 0;
    lastFocus = document.activeElement;
    render();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    var close = $(".lightbox__btn--close", lb);
    if (close) close.focus();
  }

  function closeLb() {
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }

  function step(dir) {
    if (!visible.length) return;
    index = (index + dir + visible.length) % visible.length;
    render();
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () { openLb(card); });
  });

  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.closest(".lightbox__btn--close")) closeLb();
      if (e.target.closest(".lightbox__btn--prev")) step(-1);
      if (e.target.closest(".lightbox__btn--next")) step(1);
    });

    // Keep tab focus inside the dialog while it is open
    lb.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var focusable = $$("button, [href]", lb).filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (lb && lb.classList.contains("is-open")) {
      if (e.key === "Escape")     closeLb();
      if (e.key === "ArrowLeft")  step(-1);
      if (e.key === "ArrowRight") step(1);
      return;
    }
    if (e.key === "Escape" && burger && burger.getAttribute("aria-expanded") === "true") setDrawer(false);
  });

  /* ==================================================================
     6b. Before / after sliders
     The range input does the work, so keyboard and touch come for free;
     we just mirror its value onto the --pos custom property.
     ================================================================== */
  $$(".ba__frame").forEach(function (frame) {
    var range = $(".ba__range", frame);
    if (!range) return;

    function apply() { frame.style.setProperty("--pos", range.value + "%"); }
    range.addEventListener("input", apply);
    apply();

    // Clicking anywhere on the photo jumps the divider there
    frame.addEventListener("pointerdown", function (e) {
      if (e.target === range) return;
      var r = frame.getBoundingClientRect();
      range.value = String(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
      apply();
    });
  });

  /* ==================================================================
     7. Quote form
     ================================================================== */
  var form = $("#quote-form");

  if (form) {
    var statusEl = $(".form-status", form);
    var submitBtn = $("button[type='submit']", form);
    var submitLabel = submitBtn ? submitBtn.textContent.trim() : "Send";

    var ICON_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    var ICON_ERR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>';

    function say(kind, msg) {
      if (!statusEl) return;
      statusEl.className = "form-status is-shown form-status--" + kind;
      statusEl.innerHTML = (kind === "ok" ? ICON_OK : ICON_ERR) + "<span>" + msg + "</span>";
    }

    function fieldOf(input) { return input.closest(".field"); }

    function validate(input) {
      var wrap = fieldOf(input);
      if (!wrap) return true;
      var ok = input.checkValidity();
      wrap.classList.toggle("is-invalid", !ok);
      var err = $(".field__error", wrap);
      if (err && !ok) {
        err.textContent = input.validity.valueMissing
          ? (input.getAttribute("data-msg-required") || "This field is required.")
          : (input.getAttribute("data-msg-invalid") || "Please check this field.");
      }
      return ok;
    }

    $$("input, select, textarea", form).forEach(function (input) {
      input.addEventListener("blur", function () { validate(input); });
      input.addEventListener("input", function () {
        var wrap = fieldOf(input);
        if (wrap && wrap.classList.contains("is-invalid")) validate(input);
      });
    });

    function mailtoFallback(data) {
      var lines = [
        "New quote request from the website",
        "",
        "Name:          " + (data.name || "-"),
        "Phone:         " + (data.phone || "-"),
        "Email:         " + (data.email || "-"),
        "Project type:  " + (data.project || "-"),
        "Location:      " + (data.location || "-"),
        "Timeline:      " + (data.timeline || "-"),
        "",
        "Details:",
        (data.message || "-")
      ];
      return "mailto:" + BUSINESS_EMAIL +
        "?subject=" + encodeURIComponent("Quote request — " + (data.name || "Website") + " (" + (data.project || "General") + ")") +
        "&body=" + encodeURIComponent(lines.join("\n"));
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Honeypot: silently accept and discard bot submissions
      var hp = $(".hp input", form);
      if (hp && hp.value) { say("ok", "Thanks — we'll be in touch shortly."); form.reset(); return; }

      var inputs = $$("input, select, textarea", form).filter(function (i) { return !i.closest(".hp"); });
      var allValid = true;
      var firstBad = null;
      inputs.forEach(function (i) {
        if (!validate(i) && allValid) { allValid = false; firstBad = i; }
      });
      if (!allValid) {
        say("err", "Please fill in the highlighted fields so we can get back to you.");
        if (firstBad) firstBad.focus();
        return;
      }

      var fd = new FormData(form);
      var data = {};
      fd.forEach(function (v, k) { data[k] = v; });

      if (!FORM_ENDPOINT) {
        // No backend configured — hand off to the visitor's email client.
        window.location.href = mailtoFallback(data);
        say("ok", "Your email app should open with the details filled in — just hit send. " +
                  "If nothing opened, call us at 416-710-7124 or email " + BUSINESS_EMAIL + ".");
        return;
      }

      if (submitBtn) { submitBtn.setAttribute("aria-busy", "true"); submitBtn.textContent = "Sending…"; }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Bad response " + res.status);
          form.reset();
          say("ok", "Thanks — your request is in. Adin will get back to you within one business day.");
        })
        .catch(function () {
          say("err", "Something went wrong sending that. Please call 416-710-7124 or email " +
                     BUSINESS_EMAIL + " and we'll pick it up right away.");
        })
        .finally(function () {
          if (submitBtn) { submitBtn.removeAttribute("aria-busy"); submitBtn.textContent = submitLabel; }
        });
    });
  }

  /* ==================================================================
     8. Footer year
     ================================================================== */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
