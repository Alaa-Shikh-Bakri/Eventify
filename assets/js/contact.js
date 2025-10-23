// assets/js/contact.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const msgEl = document.getElementById("message");

  const nameErr = document.getElementById("nameError");
  const emailErr = document.getElementById("emailError");
  const msgErr = document.getElementById("messageError");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // اللغة الحالية من <html lang>
  const lang = () =>
    document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";

  // تعيين رسالة لحقل محدد بحسب اللغة
  function setError(el, errEl, messageKey = null) {
    // إذا زوّدنا messageKey نستخدم قاموس، وإلا نستخدم data-en/data-ar المكتوبة في الـHTML
    let text = "";
    if (messageKey) {
      const dict = {
        nameRequired: {
          en: "Please enter your full name.",
          ar: "يرجى إدخال اسمك الكامل.",
        },
        emailRequired: {
          en: "Please enter your email address.",
          ar: "يرجى إدخال بريدك الإلكتروني.",
        },
        emailInvalid: {
          en: "Please enter a valid email address.",
          ar: "يرجى إدخال بريد إلكتروني صحيح.",
        },
        msgRequired: {
          en: "Please type your message.",
          ar: "يرجى كتابة رسالتك.",
        },
      };
      text = dict[messageKey][lang()];
    } else {
      text = errEl.dataset[lang()];
    }

    errEl.textContent = text;
    el.classList.add("is-invalid");
  }

  function clearError(el, errEl) {
    el.classList.remove("is-invalid");
    // يمكن ترك النص، Bootstrap يخفيه آليًا عندما تزول is-invalid
  }

  // إزالة الخطأ أثناء الكتابة
  [nameEl, emailEl, msgEl].forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameVal = nameEl.value.trim();
    const emailVal = emailEl.value.trim();
    const msgVal = msgEl.value.trim();

    let hasError = false;

    // التحقق لكل حقل
    if (!nameVal) {
      setError(nameEl, nameErr, "nameRequired");
      hasError = true;
    } else {
      clearError(nameEl, nameErr);
    }

    if (!emailVal) {
      setError(emailEl, emailErr, "emailRequired");
      hasError = true;
    } else if (!emailRegex.test(emailVal)) {
      setError(emailEl, emailErr, "emailInvalid");
      hasError = true;
    } else {
      clearError(emailEl, emailErr);
    }

    if (!msgVal) {
      setError(msgEl, msgErr, "msgRequired");
      hasError = true;
    } else {
      clearError(msgEl, msgErr);
    }

    // إن لم توجد أخطاء: نجاح وهمي
    if (!hasError) {
      // تنظيف الحقول وإزالة حالات الخطأ
      form.reset();
      [nameEl, emailEl, msgEl].forEach((el) =>
        el.classList.remove("is-invalid")
      );

      // تنبيه نجاح بسيط عبر Alert Bootstrap (اختياري)
      const alertBox = document.getElementById("alertBox");
      if (alertBox) {
        alertBox.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
            ${
              lang() === "ar"
                ? "تم إرسال رسالتك بنجاح! ✅"
                : "Your message has been sent successfully! ✅"
            }
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>`;
        // تمرير الصفحة للأعلى قليلًا ليرى المستخدم التنبيه
        alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  });

  // عند تبديل اللغة عبر i18n.js، لو كانت هناك حقول عليها is-invalid
  // غيّر نصوص الأخطاء المعروضة فورًا دون الحاجة لإعادة الإرسال.
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "lang") {
        if (nameEl.classList.contains("is-invalid")) {
          // إذا الاسم فارغ استعمل رسالة required، وإلا استخدم الـdataset الموجود
          if (!nameEl.value.trim()) setError(nameEl, nameErr, "nameRequired");
          else nameErr.textContent = nameErr.dataset[lang()];
        }
        if (emailEl.classList.contains("is-invalid")) {
          // اختر الرسالة المناسبة حسب السبب المرجّح
          let key = !emailEl.value.trim()
            ? "emailRequired"
            : !emailRegex.test(emailEl.value.trim())
            ? "emailInvalid"
            : null;
          if (key) setError(emailEl, emailErr, key);
          else emailErr.textContent = emailErr.dataset[lang()];
        }
        if (msgEl.classList.contains("is-invalid")) {
          if (!msgEl.value.trim()) setError(msgEl, msgErr, "msgRequired");
          else msgErr.textContent = msgErr.dataset[lang()];
        }
        break;
      }
    }
  });
  observer.observe(document.documentElement, { attributes: true });
});
