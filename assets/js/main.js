// === بيانات الفعاليات ===
const events = [
  {
    title: "Music Festival 2025",
    category: "music",
    date: "2025-08-10",
    image: "assets/img/event1.jpg",
    desc: "Experience an unforgettable night of live performances and music.",
    rating: 4.5
  },
  {
    title: "Damascus Marathon",
    category: "sport",
    date: "2025-09-15",
    image: "assets/img/event2.jpg",
    desc: "Join thousands of runners in Damascus’ biggest sports event.",
    rating: 5
  },
  {
    title: "Art & Design Expo",
    category: "art",
    date: "2025-07-30",
    image: "assets/img/event3.jpg",
    desc: "Discover modern art and creative masterpieces from Syrian artists.",
    rating: 4
  },
  {
    title: "Family Picnic Day",
    category: "family",
    date: "2025-06-21",
    image: "assets/img/event4.jpg",
    desc: "A fun day with games, food, and music for all family members.",
    rating: 3.5
  }
];

// === عرض الفعاليات في الصفحة ===
const eventGrid = document.getElementById("eventGrid");

function renderEvents(filterCategory = "all") {
  eventGrid.innerHTML = "";
  const filtered = filterCategory === "all"
    ? events
    : events.filter(e => e.category === filterCategory);

  filtered.forEach(e => {
    const stars = renderStars(e.rating);
    eventGrid.innerHTML += `
      <div class="col-md-3">
        <div class="card">
          <img src="${e.image}" class="card-img-top" alt="${e.title}">
          <div class="card-body">
            <h5 class="card-title">${e.title}</h5>
            <p class="text-muted"><i class="fa-solid fa-calendar"></i> ${e.date}</p>
            <p class="card-text">${e.desc}</p>
            <div class="rating mb-2">${stars}</div>
            <a href="event.html" class="btn btn-success w-100">View Details</a>
          </div>
        </div>
      </div>`;
  });
}

// === توليد النجوم ===
function renderStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '<i class="fa-solid fa-star"></i>';
    else if (i - rating < 1) stars += '<i class="fa-solid fa-star-half-stroke"></i>';
    else stars += '<i class="fa-regular fa-star"></i>';
  }
  return stars;
}

// === فلترة حسب التصنيفات ===
document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderEvents(btn.dataset.category);
  });
});

// === أول تشغيل ===
renderEvents();

// === بيانات الفريق ===
const teamMembers = [
  { name: "Batool Alsalh", role: "Project Lead", img: "assets/img/team1.jpg" },
  { name: "Ali Dib", role: "Developer", img: "assets/img/team2.jpg" },
  { name: "Nadine Khatib", role: "Designer", img: "assets/img/team3.jpg" },
  { name: "Hossam Obeid", role: "Content Manager", img: "assets/img/team4.jpg" }
];

const teamContainer = document.getElementById("teamContainer");
teamMembers.forEach(member => {
  teamContainer.innerHTML += `
    <div class="col-md-3">
      <div class="card border-0 bg-transparent">
        <img src="${member.img}" alt="${member.name}">
        <h5>${member.name}</h5>
        <p class="text-muted">${member.role}</p>
      </div>
    </div>
  `;
});

