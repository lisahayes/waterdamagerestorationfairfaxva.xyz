/* Fairfax Water Damage Squad — main.js */

(function () {
  "use strict";

  /* --- NAV TOGGLE --- */
  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("navDrawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* --- FAQ ACCORDION --- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var isOpen = btn.classList.contains("open");
      // close all in same block
      var parent = btn.closest(".faq-block") || document;
      parent.querySelectorAll(".faq-q").forEach(function (b) {
        b.classList.remove("open");
        var a = document.getElementById(b.getAttribute("data-answer"));
        if (a) a.classList.remove("open");
      });
      if (!isOpen) {
        btn.classList.add("open");
        var answerId = btn.getAttribute("data-answer");
        var ans = document.getElementById(answerId);
        if (ans) ans.classList.add("open");
      }
    });
  });

  /* --- ACTIVE NAV LINK --- */
  var path = window.location.pathname;
  document.querySelectorAll(".nav-menu a, .nav-drawer a").forEach(function (a) {
    if (a.getAttribute("href") === path || a.getAttribute("href") === path.replace(/\/$/, "")) {
      a.classList.add("active");
    }
  });

  /* --- SMOOTH SCROLL FOR ANCHOR LINKS --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

})();
