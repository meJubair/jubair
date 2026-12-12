// jubair.me - small enhancements, no dependencies.
(function () {
  "use strict";

  // Theme toggle: saved choice wins, else system preference (set pre-paint in <head>).
  var rootEl = document.documentElement;
  var toggleBtn = document.querySelector(".theme-toggle");
  function applyTheme(t, save) {
    rootEl.dataset.theme = t;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === "light" ? "#f7f5f0" : "#0b0f14";
    if (toggleBtn) {
      var toLight = t !== "light";
      toggleBtn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
      toggleBtn.setAttribute("aria-label", toLight ? toggleBtn.dataset.ariaLight : toggleBtn.dataset.ariaDark);
      var lbl = toggleBtn.querySelector(".tt-label");
      if (lbl) lbl.textContent = toLight ? toggleBtn.dataset.labelLight : toggleBtn.dataset.labelDark;
    }
    if (save) { try { localStorage.setItem("jubair-theme", t); } catch (e) {} }
  }
  applyTheme(rootEl.dataset.theme === "light" ? "light" : "dark", false);
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      applyTheme(rootEl.dataset.theme === "light" ? "dark" : "light", true);
    });
  }
  // Follow system changes only while visitor has not chosen manually.
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: light)");
    var onSys = function (e) {
      var saved = null;
      try { saved = localStorage.getItem("jubair-theme"); } catch (err) {}
      if (saved !== "light" && saved !== "dark") applyTheme(e.matches ? "light" : "dark", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onSys);
  }


  // Sticky CTA appears only after scrolling past the hero.
  function onScroll(){document.body.classList.toggle("scrolled",window.scrollY>520);}
  window.addEventListener("scroll",onScroll,{passive:true}); onScroll();

  // Mobile navigation toggle
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Quote form: no backend, so compose a message the visitor can send.
  // TODO (Jubair): set CONTACT_EMAIL to your real email to enable mailto,
  // and WHATSAPP_NUMBER (international format, digits only) for WhatsApp.
  var CONTACT_EMAIL = ""; // TODO: e.g. "hello@jubair.me"
  var WHATSAPP_NUMBER = ""; // TODO: e.g. "358401234567"

  var form = document.querySelector("form.quote");
  if (!form) return;
  var lang = document.documentElement.lang || "en";
  var out = form.querySelector(".form-output");

  function val(name) {
    var el = form.elements[name];
    return el ? String(el.value || "").trim() : "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = val("name");
    var business = val("business");
    var need = val("need");
    var budget = val("budget");
    var lines =
      lang === "fi"
        ? [
            "Hei Jubair,",
            "",
            "Nimi: " + name,
            "Yritys: " + business,
            "Tarve: " + need,
            "Budjetti: " + budget,
            "",
            "Lähetetty jubair.me-sivulta."
          ]
        : [
            "Hi Jubair,",
            "",
            "Name: " + name,
            "Business: " + business,
            "What I need: " + need,
            "Budget: " + budget,
            "",
            "Sent from jubair.me."
          ];
    var body = lines.join("\n");
    var subject =
      lang === "fi" ? "Tarjouspyyntö verkkosivusta" : "Website quote request";

    if (WHATSAPP_NUMBER) {
      window.open(
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(body),
        "_blank",
        "noopener"
      );
      return;
    }
    if (CONTACT_EMAIL) {
      window.location.href =
        "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      return;
    }
    // No contact channel configured yet: show the composed message to copy.
    if (out) {
      out.hidden = false;
      out.value = subject + "\n\n" + body;
      out.focus();
      out.select();
    }
  });
})();
