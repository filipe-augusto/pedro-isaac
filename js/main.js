(function () {
  "use strict";

  var menuBtn = document.getElementById("menu-btn");
  var mobileMenu = document.getElementById("mobile-menu");
  var yearEl = document.getElementById("year");
  var form = document.getElementById("contact-form");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setMenuOpen(open) {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    var icon = menuBtn.querySelector("i");
    if (icon) {
      icon.className = open ? "fa-solid fa-xmark text-xl" : "fa-solid fa-bars text-xl";
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var open = mobileMenu.classList.contains("hidden");
      setMenuOpen(open);
    });

    mobileMenu.querySelectorAll(".mobile-link").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-link[href^='#']");

  function updateActiveNav() {
    var scrollY = window.scrollY;
    var headerOffset = 100;
    sections.forEach(function (section) {
      var id = section.getAttribute("id");
      if (!id) return;
      var top = section.offsetTop - headerOffset;
      var height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          var href = link.getAttribute("href");
          if (href === "#" + id) {
            link.classList.add("bg-brand-50", "text-brand-800");
            link.classList.remove("text-slate-600");
          } else {
            link.classList.remove("bg-brand-50", "text-brand-800");
            link.classList.add("text-slate-600");
          }
        });
      }
    });
  }

  if (sections.length && navLinks.length) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (!href || href === "#") return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: top, behavior: "smooth" });
      }
    });
  });

  function showFieldError(id, message) {
    var err = document.getElementById(id);
    if (!err) return;
    err.textContent = message;
    err.classList.remove("hidden");
  }

  function clearFieldErrors() {
    ["nome-erro", "email-erro", "mensagem-erro"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.textContent = "";
        el.classList.add("hidden");
      }
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFieldErrors();

      var nome = document.getElementById("nome");
      var email = document.getElementById("email");
      var mensagem = document.getElementById("mensagem");
      var sucesso = document.getElementById("form-sucesso");

      var ok = true;
      if (!nome || !nome.value.trim()) {
        showFieldError("nome-erro", "Informe seu nome.");
        ok = false;
      }
      if (!email || !email.value.trim()) {
        showFieldError("email-erro", "Informe seu e-mail.");
        ok = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        showFieldError("email-erro", "E-mail inválido.");
        ok = false;
      }
      if (!mensagem || !mensagem.value.trim()) {
        showFieldError("mensagem-erro", "Escreva uma mensagem.");
        ok = false;
      }

      if (!ok) return;

      if (sucesso) {
        sucesso.classList.remove("hidden");
        form.reset();
        sucesso.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
})();
