// jubair.me - small enhancements, no dependencies.
(function () {
  "use strict";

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
