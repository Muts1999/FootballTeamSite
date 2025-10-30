function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  // Simple mock login (later we can replace this with real auth)
  const validUser = "manager";
  const validPass = "12345";

  if (username === validUser && password === validPass) {
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "Invalid username or password.";
  }
}

function checkLogin() {
  if (!localStorage.getItem("adminLoggedIn")) {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("adminLoggedIn");
  window.location.href = "login.html";
}

function addAnnouncement(event) {
  event.preventDefault();

  const title = document.getElementById("announcementTitle").value;
  const message = document.getElementById("announcementMessage").value;

  const newAnnouncement = {
    title: title,
    message: message,
    date: new Date().toLocaleString()
  };

  // Get existing announcements
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  announcements.unshift(newAnnouncement); // Add to top
  localStorage.setItem("announcements", JSON.stringify(announcements));

  document.getElementById("announcementForm").reset();
  loadAnnouncements();
  alert("Announcement posted successfully!");
}

function loadAnnouncements() {
  const container = document.getElementById("announcementsContainer");
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  if (announcements.length === 0) {
    container.innerHTML = "<p>No announcements yet.</p>";
    return;
  }

  container.innerHTML = announcements.map((a, i) => `
    <div class="announcement-item">
      <h3>${a.title}</h3>
      <p>${a.message}</p>
      <small>Posted on ${a.date}</small>
      <div style="margin-top:10px;">
        <button onclick="sendToWhatsApp(${i})" class="wa-btn">Send to WhatsApp</button>
      </div>
    </div>
  `).join("");
}

function sendToWhatsApp(index) {
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  const a = announcements[index];

  // Replace spaces and special characters for a proper URL
  const text = encodeURIComponent(`📢 *${a.title}*\n\n${a.message}\n\n📅 Posted on ${a.date}\n#TeamNameFC`);
  
  // Example WhatsApp group or player number (replace below)
  const phone = ""; // e.g. 2547XXXXXXXX (no + sign)

  if (phone) {
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  } else {
    // If no number is set, open WhatsApp Web chat chooser
    window.open(`https://wa.me/?text=${text}`, "_blank");
  }
}

function addFixture(event) {
  event.preventDefault();

  const opponent = document.getElementById("opponent").value;
  const venue = document.getElementById("venue").value;
  const matchDate = document.getElementById("matchDate").value;

  const newFixture = {
    opponent: opponent,
    venue: venue,
    date: matchDate
  };

  const fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];
  fixtures.push(newFixture);
  localStorage.setItem("fixtures", JSON.stringify(fixtures));

  document.getElementById("fixtureForm").reset();
  loadFixtures();
  alert("Fixture added successfully!");
}

function loadFixtures() {
  const container = document.getElementById("fixturesContainer");
  const fixtures = JSON.parse(localStorage.getItem("fixtures")) || [];

  if (fixtures.length === 0) {
    container.innerHTML = "<p>No upcoming fixtures yet.</p>";
    return;
  }

  container.innerHTML = fixtures.map(f => `
    <div class="fixture-item">
      <h3>${f.opponent}</h3>
      <p><strong>Date:</strong> ${f.date}</p>
      <p><strong>Venue:</strong> ${f.venue}</p>
    </div>
  `).join("");
}

/* =============================
   ADMIN PLAYERS MANAGEMENT
   ============================= */
function addPlayer(event) {
  event.preventDefault();

  const name = document.getElementById("playerName").value;
  const position = document.getElementById("playerPosition").value;
  const number = document.getElementById("playerNumber").value;
  const photo = document.getElementById("playerPhoto").value;

  const newPlayer = { name, position, number, photo };

  const players = JSON.parse(localStorage.getItem("players")) || [];
  players.push(newPlayer);
  localStorage.setItem("players", JSON.stringify(players));

  document.getElementById("playerForm").reset();
  loadPlayers();
  alert("Player added successfully!");
}

function loadPlayers() {
  const container = document.getElementById("playersContainer");
  const players = JSON.parse(localStorage.getItem("players")) || [];

  if (players.length === 0) {
    container.innerHTML = "<p>No players added yet.</p>";
    return;
  }

  container.innerHTML = players.map(p => `
    <div class="player-card">
      <img src="${p.photo}" alt="${p.name}">
      <div>
        <p><strong>${p.name}</strong></p>
        <p>Position: ${p.position}</p>
        <p>Jersey #: ${p.number}</p>
      </div>
    </div>
  `).join("");
}

/* =============================
   ADMIN TEAM STATISTICS
   ============================= */
function addStat(event) {
  event.preventDefault();

  const category = document.getElementById("statCategory").value.trim();
  const player = document.getElementById("playerName").value.trim();
  const value = parseInt(document.getElementById("statValue").value);

  if (!category || !player || isNaN(value)) return;

  let stats = JSON.parse(localStorage.getItem("teamStats")) || [];

  // Check if entry exists
  const index = stats.findIndex(s => s.category === category && s.player === player);
  if (index >= 0) {
    stats[index].value = value; // update
  } else {
    stats.push({ category, player, value });
  }

  localStorage.setItem("teamStats", JSON.stringify(stats));
  document.getElementById("statsForm").reset();
  loadStats();
}

function loadStats() {
  const container = document.getElementById("statsContainer");
  const stats = JSON.parse(localStorage.getItem("teamStats")) || [];

  if (stats.length === 0) {
    container.innerHTML = "<p>No statistics added yet.</p>";
    return;
  }

  // Group stats by category
  const categories = [...new Set(stats.map(s => s.category))];
  let html = "";

  categories.forEach(cat => {
    html += `<h3>${cat}</h3>`;
    html += `<table><tr><th>Player</th><th>Value</th></tr>`;
    stats.filter(s => s.category === cat).forEach(s => {
      html += `<tr><td>${s.player}</td><td>${s.value}</td></tr>`;
    });
    html += "</table>";
  });

  container.innerHTML = html;
}

