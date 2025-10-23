// document.addEventListener("DOMContentLoaded", function () {
//   const searchInput = document.getElementById("searchInput");
//   const filterCategory = document.getElementById("filterCategory");
//   const filterDate = document.getElementById("filterDate");
//   const clearBtn = document.getElementById("clearFilters");
//   const eventsList = document.querySelectorAll("#eventsList .col-md-4");

//   function filterEvents() {
//     const searchText = searchInput.value.toLowerCase();
//     const category = filterCategory.value;
//     const date = filterDate.value;

//     eventsList.forEach((card) => {
//       const title = card.querySelector(".card-title").textContent.toLowerCase();
//       const location = card.dataset.location.toLowerCase();
//       const cardCategory = card.dataset.category;
//       const cardDate = card.dataset.date;

//       let show = true;

//       if (category !== "all" && cardCategory !== category) show = false;
//       if (date && cardDate !== date) show = false;
//       if (searchText && !title.includes(searchText) && !location.includes(searchText)) show = false;

//       card.style.display = show ? "block" : "none";
//     });
//   }

//   searchInput.addEventListener("input", filterEvents);
//   filterCategory.addEventListener("change", filterEvents);
//   filterDate.addEventListener("change", filterEvents);

//   clearBtn.addEventListener("click", () => {
//     searchInput.value = "";
//     filterCategory.value = "all";
//     filterDate.value = "";
//     filterEvents();
//   });
// });

// =========================================================================

// assets/js/events.js
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const filterCategory = document.getElementById("filterCategory");
  const filterDate = document.getElementById("filterDate");
  const clearBtn = document.getElementById("clearFilters");
  const cards = document.querySelectorAll("#eventsList .col-md-4");

  function filterEvents() {
    const searchText = (searchInput.value || "").toLowerCase().trim();
    const category = filterCategory.value;
    const date = filterDate.value;

    cards.forEach((card) => {
      const titleEl = card.querySelector(".card-title");
      const title = (titleEl ? titleEl.textContent : "").toLowerCase();
      const location = (card.dataset.location || "").toLowerCase();
      const cardCat = card.dataset.category;
      const cardDate = card.dataset.date;

      let show = true;
      if (category !== "all" && cardCat !== category) show = false;
      if (date && cardDate !== date) show = false;

      // ابحث في النص الظاهر (المترجم) وفي الـlocation الثابت
      if (
        searchText &&
        !title.includes(searchText) &&
        !location.includes(searchText)
      ) {
        show = false;
      }

      card.style.display = show ? "block" : "none";
    });
  }

  searchInput.addEventListener("input", filterEvents);
  filterCategory.addEventListener("change", filterEvents);
  filterDate.addEventListener("change", filterEvents);
  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    filterCategory.value = "all";
    filterDate.value = "";
    filterEvents();
  });

  // تشغيل أولي
  filterEvents();
});
