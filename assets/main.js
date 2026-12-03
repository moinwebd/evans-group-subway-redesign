// Evans Group demo — mobile nav, scroll reveals, demo contact form.
(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close menu" : "Menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  // Staggered scroll reveals
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }

  // Demo contact form — opens a mail draft, never pretends to send.
  var form = document.getElementById("demo-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var store = form.querySelector("#store").value;
      var name = form.querySelector("#name").value.trim();
      var message = form.querySelector("#message").value.trim();
      var phone = store === "cwmbran" ? "01633 454028" : "01633 454027";
      var subject = encodeURIComponent("Evans Group enquiry — " + (name || "website visitor"));
      var body = encodeURIComponent(
        "Hello Evans Group team,\n\n" + message +
        "\n\n— " + (name || "Website visitor") +
        "\n\n(This message was drafted from the Evans Group website demo. " +
        "Please call the store directly on " + phone + " for the fastest reply.)"
      );
      window.location.href = "mailto:?subject=" + subject + "&body=" + body;
      var note = document.getElementById("form-note");
      if (note) {
        note.textContent = "Your email app should now open with the message ready to send. If it did not open, call the store directly — Cwmbran 01633 454028 or Magor 01633 454027.";
      }
    });
  }
})();
