(function () {
  "use strict";

  var header = document.getElementById("header");
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  var toTop = document.getElementById("toTop");

  // Mobile menu toggle
  function closeMenu() {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Header shadow + back-to-top on scroll
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("scrolled", y > 8);
    toTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal-on-scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Admission enquiry validation and confirmation
  var form = document.getElementById("enrollForm");
  var note = document.getElementById("formNote");
  var phone = document.getElementById("phone");
  var message = document.getElementById("msg");

  function validatePhone() {
    if (!phone) return;
    var digitCount = phone.value.replace(/\D/g, "").length;
    var valid = !phone.value || (digitCount >= 10 && digitCount <= 15);
    phone.setCustomValidity(valid ? "" : "Enter a phone number containing 10 to 15 digits.");
  }

  function validateMessage() {
    if (!message) return;
    var valid = !message.value || message.value.trim().length >= 10;
    message.setCustomValidity(valid ? "" : "Please enter at least 10 characters.");
  }

  if (form) {
    if (phone) phone.addEventListener("input", validatePhone);
    if (message) message.addEventListener("input", validateMessage);

    form.addEventListener("input", function () {
      if (note) note.hidden = true;
    });

    form.addEventListener("reset", function () {
      if (phone) phone.setCustomValidity("");
      if (message) message.setCustomValidity("");
      if (note) note.hidden = true;
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      validatePhone();
      validateMessage();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.reset();
      if (note) {
        note.hidden = false;
        note.focus();
      }
    });
  }
})();
