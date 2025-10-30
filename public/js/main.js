// main.js — for all public pages
console.log("Public site loaded successfully.");

/* =============================
   LOAD PUBLIC FIXTURES
   ============================= */
function loadPublicFixtures() {
  const container = document.getElementById("publicFixturesContainer");
  if (!container) return;

  // Get the fixtures stored from admin panel
  const fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];

  if (fixtures.length === 0) {
    container.innerHTML = "<p>No upcoming fixtures available at the moment.</p>";
    return;
  }

  // Render fixtures on the page
  container.innerHTML = fixtures.map(f => `
    <div class="fixture-card">
      <h3>${f.opponent}</h3>
      <p><strong>Date:</strong> ${f.date}</p>
      <p><strong>Venue:</strong> ${f.venue}</p>
    </div>
  `).join("");
}

/* =============================
   LOAD HOME NEWS (from admin)
   ============================= */
function loadHomeNews() {
  const container = document.getElementById("homeNewsContainer");
  if (!container) return;

  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  if (announcements.length === 0) {
    container.innerHTML = "<p>No news yet. Check back soon!</p>";
    return;
  }

  // Show the 3 most recent announcements
  const latest = announcements.slice(-3).reverse();

  container.innerHTML = latest.map(a => `
    <div class="news-card">
      <h3>${a.title}</h3>
      <p>${a.message}</p>
      <small>Posted on ${a.date}</small>
    </div>
  `).join("");
}

// Auto-run news when homepage loads
document.addEventListener("DOMContentLoaded", loadHomeNews);

/* =============================
   LOAD ALL NEWS FOR PUBLIC PAGE
   ============================= */
function loadPublicNews() {
  const container = document.getElementById("publicNewsContainer");
  if (!container) return;

  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  if (announcements.length === 0) {
    container.innerHTML = "<p>No announcements yet. Check back soon!</p>";
    return;
  }

  // Show all announcements, newest first
  const sorted = announcements.slice().reverse();

  container.innerHTML = sorted.map(a => `
    <div class="news-card">
      <h3>${a.title}</h3>
      <p>${a.message}</p>
      <small>Posted on ${a.date}</small>
    </div>
  `).join("");
}

/* =============================
   LOAD PUBLIC PLAYERS
   ============================= */
function loadPublicPlayers() {
  const container = document.getElementById("publicPlayersContainer");
  if (!container) return;

  const players = JSON.parse(localStorage.getItem("players")) || [];

  if (players.length === 0) {
    container.innerHTML = "<p>No players added yet.</p>";
    return;
  }

  container.innerHTML = players.map(p => `
    <div class="player-card">
      <img src="${p.photo}" alt="${p.name}">
      <p><strong>${p.name}</strong></p>
      <p>Position: ${p.position}</p>
      <p>Jersey #: ${p.number}</p>
    </div>
  `).join("");
}

/* =============================
   CONTACT FORM SUBMISSION
   ============================= */
function submitContactForm(event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = document.getElementById("contactMessage").value;

  // For now, just show a response (you could later send this via email)
  document.getElementById("contactResponse").innerText = 
    `Thanks ${name}, your message has been received!`;

  document.getElementById("contactForm").reset();
  return false;
}

/* =============================
   LOAD PUBLIC TEAM STATISTICS
   ============================= */
function loadPublicStats() {
  const container = document.getElementById("publicStatsContainer");
  const stats = JSON.parse(localStorage.getItem("teamStats")) || [];

  if (stats.length === 0) {
    container.innerHTML = "<p>No statistics available yet.</p>";
    return;
  }

  // Group by category
  const categories = [...new Set(stats.map(s => s.category))];
  let html = "";

  categories.forEach(cat => {
    html += `<h3>${cat}</h3>`;
    html += `<table><tr><th>Player</th><th>Value</th></tr>`;
    stats.filter(s => s.category === cat).forEach(s => {
      html += `<tr><td>${s.player}</td><td>${s.value}</td></tr>`;
    });
    html += `</table>`;
  });

  container.innerHTML = html;
}

/* =============================
   HERO SLIDER
============================= */
let currentSlide = 0;
function slider() {
  const slides = document.querySelectorAll('.hero-slider .slide');
  slides.forEach(s => s.classList.remove('active'));
  slides[currentSlide].classList.add('active');
  currentSlide = (currentSlide + 1) % slides.length;
}

setInterval(slider, 4000); // Change slide every 4 seconds

function loadLatestNews() {
  const container = document.getElementById('latestNewsContainer');
  const news = JSON.parse(localStorage.getItem('announcements')) || [];
  const latest = news.slice(-3).reverse(); // get last 3 announcements

  if (!container || latest.length === 0) {
    container.innerHTML = "<p>No news available.</p>";
    return;
  }

  container.innerHTML = latest.map(n => `
    <div class="news-card">
      <h3>${n.title}</h3>
      <p>${n.message}</p>
      <small>Posted on ${n.date}</small>
    </div>
  `).join('');
}
