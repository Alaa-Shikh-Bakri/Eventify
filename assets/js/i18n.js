// assets/js/i18n.js
(function () {
  const HTML = document.documentElement;
  const BODY = document.body;

  // Helpers
  const $all = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const get = (el, k) => el.getAttribute(k);
  const set = (el, k, v) => el.setAttribute(k, v);

  function applyDirAndFont(lang) {
    const isAr = lang === "ar";
    HTML.setAttribute("lang", isAr ? "ar" : "en");
    HTML.setAttribute("dir", isAr ? "rtl" : "ltr");
    BODY.classList.toggle("rtl", isAr);
    BODY.style.fontFamily = isAr
      ? "'Cairo', sans-serif"
      : "'Poppins', sans-serif";
  }

  function translateAll(lang) {
    const isAr = lang === "ar";
    const from = isAr ? "data-ar" : "data-en";

    // <title>
    const t = document.querySelector("title[data-en]");
    if (t) t.textContent = get(t, from) || t.textContent;

    // كل العناصر ذات data-en/data-ar
    $all("[data-en]").forEach((el) => {
      const txt = get(el, from);
      if (!txt) return;

      const tag = el.tagName.toLowerCase();
      const isInput = tag === "input" || tag === "textarea";
      const isSelect = tag === "select";
      const isOption = tag === "option";

      if (isInput && el.hasAttribute("placeholder")) {
        el.placeholder = txt; // تبديل placeholder
      }

      if (isOption) {
        el.textContent = txt;
      } else if (!isInput && !isSelect) {
        el.textContent = txt; // لا نستخدم innerHTML للحفاظ على الأيقونات
      }

      // سمات اختيارية
      const altKey = isAr ? "data-alt-ar" : "data-alt-en";
      const titleKey = isAr ? "data-title-ar" : "data-title-en";
      const ariaKey = isAr ? "data-aria-ar" : "data-aria-en";

      if (el.hasAttribute(altKey)) set(el, "alt", get(el, altKey));
      if (el.hasAttribute(titleKey)) set(el, "title", get(el, titleKey));
      if (el.hasAttribute(ariaKey)) set(el, "aria-label", get(el, ariaKey));
    });

    // زر تبديل اللغة الأحادي إن وُجد
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = isAr ? "🇬🇧 English" : "🇸🇦 العربية";
  }

  function setLanguage(lang) {
    if (!["ar", "en"].includes(lang)) lang = "en";
    localStorage.setItem("lang", lang);
    applyDirAndFont(lang);
    translateAll(lang);
  }

  function bindLanguageSwitchers() {
    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = HTML.getAttribute("lang") === "ar" ? "ar" : "en";
        setLanguage(current === "ar" ? "en" : "ar");
      });
    }
    // دعم زرين ثابتين إن استُخدما لاحقاً
    $all("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () =>
        setLanguage(btn.getAttribute("data-lang"))
      );
    });
  }

  function bindTheme() {
    const darkToggle = document.getElementById("dark-toggle");
    if (!darkToggle) return;

    function applyTheme(theme) {
      BODY.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
      darkToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    }

    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    darkToggle.addEventListener("click", () => {
      const current = BODY.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("theme", next);
      applyTheme(next);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("lang");
    const initial =
      saved || ((navigator.language || "").startsWith("ar") ? "ar" : "en");
    setLanguage(initial);
    bindLanguageSwitchers();
    bindTheme();
  });

  // لو حبيت تناديها يدوياً من الكونسول
  window.i18nSetLanguage = setLanguage;
})();
