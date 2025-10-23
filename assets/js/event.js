// assets/js/event.js
document.addEventListener("DOMContentLoaded", () => {
  // بيانات الأحداث (كما زوّدتني)
  const events = {
    1: {
      title: {
        en: "Cultural Tour: Al-Azm Palace",
        ar: "جولة ثقافية: قصر الأزُّم",
      },
      date: { en: "October 25, 2025", ar: "25 أكتوبر 2025" },
      location: {
        en: "Al-Azm Palace, Old Damascus",
        ar: "قصر الأزُّم، دمشق القديمة",
      },
      category: { en: "Culture", ar: "ثقافة" },
      description: {
        en: "Explore one of Damascus’s most beautiful historical palaces, admire its authentic architecture, and discover its story through time.",
        ar: "استكشف أحد أجمل القصور التاريخية في دمشق، وتأمل العمارة الأصيلة واكتشف قصتها عبر الزمن.",
      },
      gallery: ["ev1.jpg", "h1.jpg", "ev3.jpg"],
    },
    2: {
      title: {
        en: "Street Food Festival: Taste of Al-Jazmatiya",
        ar: "مهرجان المأكولات: نكهة الجزمتية",
      },
      date: { en: "October 26, 2025", ar: "26 أكتوبر 2025" },
      location: {
        en: "Al-Jazmatiya Market, Al-Midan",
        ar: "سوق الجزمتية، الميدان",
      },
      category: { en: "Food", ar: "مأكولات" },
      description: {
        en: "Discover the flavors of Damascus through this vibrant food festival featuring traditional Syrian sweets and authentic street food.",
        ar: "اكتشف نكهات دمشق من خلال هذا المهرجان المليء بالحياة، ويضم الحلويات السورية التقليدية والمأكولات الشعبية الأصيلة.",
      },
      gallery: ["ev2.jpg", "h3.jpg", "ev1.jpg"],
    },
    3: {
      title: {
        en: "Cultural Walk: Al-Bzourieh Market",
        ar: "جولة ثقافية: سوق البزورية",
      },
      date: { en: "October 28, 2025", ar: "28 أكتوبر 2025" },
      location: {
        en: "Near Umayyad Mosque, Old Damascus",
        ar: "قرب الجامع الأموي، دمشق القديمة",
      },
      category: { en: "Culture", ar: "ثقافة" },
      description: {
        en: "Join a walking tour through one of Syria’s oldest spice markets, famous for its herbs, teas, and traditional Damascus fragrances.",
        ar: "انضم إلى جولة سيرًا على الأقدام في أحد أقدم أسواق التوابل في سوريا، المشهور بالأعشاب والشاي وروائح دمشق التقليدية.",
      },
      gallery: ["ev3.jpg", "ev2.jpg", "h3.jpg"],
    },
  };

  // عناصر DOM
  const tEl = document.getElementById("eventTitle");
  const dEl = document.getElementById("eventDate");
  const lEl = document.getElementById("eventLocation");
  const cEl = document.getElementById("eventCategory");
  const descEl = document.getElementById("eventDescription");
  const galEl = document.getElementById("eventGallery");
  const relEl = document.getElementById("relatedEvents");
  const addBtn = document.getElementById("addCalendar");
  const shareBtn = document.getElementById("shareBtn");

  // أي دي الحدث من الـ URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "1";
  const data = events[id];

  function currentLang() {
    return document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en";
  }

  function render() {
    if (!data) return;
    const lang = currentLang();

    // عنوان الصفحة <title> يتولى i18n.js تغييره من data-en/ar لو موجود
    // نصوص التفاصيل
    tEl.textContent = data.title[lang];
    dEl.textContent = data.date[lang];
    lEl.textContent = data.location[lang];
    cEl.textContent = data.category[lang];
    descEl.textContent = data.description[lang];

    // المعرض
    galEl.innerHTML = "";
    data.gallery.forEach((img) => {
      const col = document.createElement("div");
      col.className = "col-md-4";
      col.innerHTML = `<img src="assets/img/${img}" class="img-fluid rounded shadow" alt="">`;
      galEl.appendChild(col);
    });

    // الفعاليات المشابهة
    relEl.innerHTML = "";
    Object.keys(events).forEach((eid) => {
      if (eid === id) return;
      const e = events[eid];
      relEl.insertAdjacentHTML(
        "beforeend",
        `
        <div class="col-md-4 mb-3">
          <div class="card shadow-sm h-100">
            <img src="assets/img/${e.gallery[0]}" class="card-img-top" alt="">
            <div class="card-body">
              <h6>${e.title[lang]}</h6>
              <p class="small text-muted mb-2">${e.date[lang]}</p>
              <a href="event.html?id=${eid}" class="btn btn-success btn-sm w-100" data-en="View Details" data-ar="عرض التفاصيل">
                ${lang === "ar" ? "عرض التفاصيل" : "View Details"}
              </a>
            </div>
          </div>
        </div>
      `
      );
    });

    // أزرار التفاعلات
    addBtn.onclick = () => {
      alert(
        lang === "ar"
          ? "ميزة إضافة إلى التقويم قريباً!"
          : "Feature to add to calendar coming soon!"
      );
    };
    shareBtn.onclick = () => {
      alert(
        lang === "ar" ? "ميزة المشاركة قريباً!" : "Share feature coming soon!"
      );
    };
  }

  // تصيير أولي
  render();

  // راقب تغيّر اللغة (i18n.js يغيّر html[lang])
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes" && m.attributeName === "lang") {
        render();
        break;
      }
    }
  });
  observer.observe(document.documentElement, { attributes: true });

  // في حال تغيير اللغة بزر #lang-toggle، i18n.js يعتني بالنصوص الثابتة وهذا يعيد التصيير الديناميكي
});
