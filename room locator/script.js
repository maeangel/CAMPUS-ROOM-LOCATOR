
const $ = (selector) => document.querySelector(selector);

const auth = $("#auth");
const app = $("#app");
const content = $("#content");
const modal = $("#modal");
const modalBody = $("#modalBody");

let currentUser = null;
let currentBuilding = 0;
let professorTab = "rooms";


const buildings = [
  {
    name: "OLD BUILDING",
    description: "OLD BUILDING",
    floors: [
      {
        name: "Ground Floor",
        rooms: [
          { number: "G-01", name: "Classroom", status: "available" },
          { number: "G-02", name: "Classroom", status: "occupied" },
          { number: "G-03", name: "Faculty Room", status: "utility" },
          { number: "G-04", name: "Computer Laboratory", status: "available" }
        ]
      },
      {
        name: "Second Floor",
        rooms: [
          { number: "01", name: "MALE CR", status: "utility"},
          { number: "02", name: "FEMALE CR", status: "utility"},
          { number: "03", name: "CAMPUS LIBRARY", status: "available"},
          { number: "207", name: "ROOM 207", status: "available"},
          { number: "205", name: "ROOM 205", status: "available"},
          { number: "203", name: "ROOM 203", status: "available"},
          { number: "07", name: "AUDITORIUM", status: "available"},
          { number: "08", name: "STOCK ROOM", status: "utility"},
          { number: "09", name: "QUARTER", status: "utility"},
          { number: "10", name: "MRF", status: "utility"},
          { number: "201", name: "ROOM 201", status: "available"},
          { number: "202", name: "ROOM 202", status: "available"},
          { number: "204", name: "ROOM 204", status: "available"},
          { number: "206", name: "TESTING ROOM", status: "available"},
          { number: "208", name: "PSYCHOLOGY LAB", status: "available"},
          { number: "209", name: "ROOM 209", status: "available"},
          { number: "210", name: "ROOM 210", status: "available"}
        ]
      },
      {
        name: "Third Floor",
        rooms: [
          { number: "01", name: "MALE CR", status: "utility"},
          { number: "02", name: "FEMALE CR", status: "utility"},
          { number: "311", name: "ROOM 311", status: "available"},
          { number: "310", name: "ROOM 310", status: "available"},
          { number: "308", name: "ROOM 308", status: "available"},
          { number: "306", name: "ROOM 306", status: "available"},
          { number: "304", name: "ROOM 304", status: "available"},
          { number: "302", name: "ROOM 302", status: "available"},
          { number: "09", name: "COMPUTER LABORATORY ROOM 3", status: "available"},
          { number: "10", name: "COMPUTER LABORATORY ROOM 2", status: "available"},
          { number: "11", name: "FEMALE CR", status: "utility"},
          { number: "12", name: "MALE CR", status: "utility"},
          { number: "13", name: "COMPUTER LABORATORY ROOM 1", status: "available"},
          { number: "301", name: "ROOM 301", status: "available"},
          { number: "303", name: "ROOM 303", status: "available"},
          { number: "305", name: "ROOM 305", status: "available"},
          { number: "307", name: "ROOM 307", status: "available"},
          { number: "18", name: "CONTROL ROOM", status: "utility"},
          { number: "19", name: "SERVICE AREA", status: "utility"},
          { number: "309", name: "MULTIMEDIA ROOM", status: "utility"}
        ]
      }
    ]
  },
  {
    name: "NEW BUILDING",
    description: "NEW BUILDING",
    floors: [
      {
        name: "Ground Floor",
        rooms: [
          { number: "A-01", name: "Registrar", status: "utility" },
          { number: "A-02", name: "Office", status: "utility" },
          { number: "A-03", name: "Meeting Room", status: "available" }
        ]
      },
      {
        name: "Second Floor",
        rooms: [
          { number: "A-201", name: "Office", status: "utility" },
          { number: "A-202", name: "Conference Room", status: "available" }
        ]
      }
    ]
  },
  {
    name: "COURT",
    description: "COURT",
    floors: [
      {
        name: "Ground Floor",
        rooms: [
          { number: "L-01", name: "Reading Area", status: "available" },
          { number: "L-02", name: "Library Office", status: "utility" },
          { number: "L-03", name: "Discussion Room", status: "occupied" }
        ]
      },
      {
        name: "Second Floor",
        rooms: [
          { number: "L-201", name: "Study Area", status: "available" },
          { number: "L-202", name: "Discussion Room", status: "available" }
        ]
      }
    ]
  }
];

let roomRequests = [
  {
    id: 1,
    professor: "Prof. Demo",
    from: "G-01",
    to: "G-04",
    date: "2026-11-25",
    reason: "Need a computer laboratory for the class.",
    status: "Pending"
  }
];

/* TERMS AND CONDITIONS */

let termsAccepted = false;

function showTerms() {
  modalBody.innerHTML = `
    <h2 id="modalTitle">Terms & Conditions</h2>
    <p class="muted">Please read and accept all required agreements before signing in.</p>

    <div class="terms-content">
      <h3>1. Purpose of the System</h3>
      <p>The Campus Room Locator is a demonstration system designed to help students and faculty locate campus rooms and view sample room information.</p>

      <h3>2. Proper Use</h3>
      <p>Users must provide accurate account information and use the system responsibly. Users must not attempt to access features that are not authorized for their account.</p>

      <h3>3. Room Information</h3>
      <p>Room availability and room assignments displayed in this prototype are sample information. Always confirm actual room assignments with authorized campus personnel.</p>

      <h3>4. Privacy Notice</h3>
      <p>Information entered in this front-end demonstration is used only to demonstrate the interface. This prototype does not provide secure account authentication or a production database.</p>

      <h3>5. Room Change Requests</h3>
      <p>Professors may submit room-change requests through the prototype. A displayed status does not represent an official university approval.</p>

      <h3>6. Agreement</h3>
      <p>By accepting these conditions, you acknowledge that this is a system and that the displayed room records may not reflect actual campus information.</p>
    </div>

    <div class="terms-checks">
      <label><input type="checkbox" class="term-check"> I have read and understood the Terms & Conditions.</label>
      <label><input type="checkbox" class="term-check"> I have read the Privacy Notice.</label>
    </div>

    <p id="termsError" class="error"></p>
    <div class="terms-actions">
      <button class="btn light" id="declineTerms">Decline</button>
      <button class="btn primary" id="acceptTerms" disabled>Accept All</button>
    </div>
  `;

  openModal();

  const checks = [...document.querySelectorAll(".term-check")];
  const acceptButton = $("#acceptTerms");

  checks.forEach(check => {
    check.addEventListener("change", () => {
      acceptButton.disabled = !checks.every(item => item.checked);
    });
  });

  acceptButton.addEventListener("click", () => {
    if (!checks.every(item => item.checked)) return;
    termsAccepted = true;
    $("#consent").checked = true;
    $("#loginButton").disabled = false;
    closeModal();
  });

  $("#declineTerms").addEventListener("click", () => {
    termsAccepted = false;
    $("#consent").checked = false;
    $("#loginButton").disabled = true;
    closeModal();
  });
}

function openModal() {
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

$("#closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

$("#termsLink").addEventListener("click", showTerms);

/* LOGIN */

$("#consent").addEventListener("change", (event) => {
  if (!event.target.checked) {
    termsAccepted = false;
    $("#loginButton").disabled = true;
    return;
  }

  event.target.checked = false;
  showTerms();
});

$("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = $("#email").value.trim().toLowerCase();
  const password = $("#password").value;
  const error = $("#loginError");

  if (!termsAccepted) {
    error.textContent = "Please accept all Terms & Conditions first.";
    showTerms();
    return;
  }

  let role = "";
  let name = "";

  if (email === "student@cvsu.edu" && password === "student123") {
    role = "Student";
    name = "Student";
  } else if (email === "professor@cvsu.edu" && password === "prof123") {
    role = "Professor";
    name = "Professor";
  } else {
    error.textContent = "Incorrect email or password. Try the demo accounts.";
    return;
  }

  currentUser = { email, name, role };
  error.textContent = "";
  auth.classList.add("hidden");
  app.classList.remove("hidden");

  $("#headerName").textContent = name;
  $("#profileName").textContent = name;
  $("#profileRole").textContent = role;
  $("#professorNav").classList.toggle("hidden", role !== "Professor");

  renderPage(role === "Professor" ? "professor" : "home");
  startClock();
});

$("#togglePassword").addEventListener("click", () => {
  const password = $("#password");
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  $("#togglePassword").textContent = show ? "Hide" : "Show";
});

$("#forgotLink").addEventListener("click", () => {
  modalBody.innerHTML = `
    <h2 id="modalTitle">Forgot Password?</h2>
    <p>For this demonstration, please contact your system administrator to reset your account.</p>
    <button class="btn primary full" id="forgotClose">Close</button>
  `;

  openModal();
  $("#forgotClose").addEventListener("click", closeModal);
});

/* NAVIGATION */

document.querySelectorAll(".nav").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    if (page === "professor" && currentUser?.role !== "Professor") return;

    document.querySelectorAll(".nav").forEach(nav => nav.classList.remove("active"));
    button.classList.add("active");

    renderPage(page);

    $("#profileMenu").classList.add("hidden");
    $("#sidebar").classList.remove("open");
    $("#scrim").classList.add("hidden");
  });
});

function renderPage(page) {
  if (page === "professor" && currentUser?.role !== "Professor") {
    renderPage("home");
    return;
  }

  if (page === "home") renderHome();
  else if (page === "map") renderMap();
  else if (page === "professor") renderProfessor();
  else if (page === "schedule") renderSchedule();
  else if (page === "help") renderHelp();
  else if (page === "profile") renderProfile();
}

/* HOME PAGE */

function renderHome() {
  content.innerHTML = `
    <div class="section-heading">
      <div>
        <h1 class="page-title">Welcome, ${escapeHTML(currentUser.name)}!</h1>
        <p class="page-sub">Find your classroom and explore the campus.</p>
      </div>
    </div>

    <div class="grid-cards">
      <div class="stat-card"><small>Buildings listed</small><strong>${buildings.length}</strong></div>
      <div class="stat-card"><small>Rooms</small><strong>${countRooms()}</strong></div>
      <div class="stat-card"><small>Your account</small><strong>${currentUser.role}</strong></div>
    </div>

    <div class="dashboard-grid">
      <div class="card upcoming-card">
        <h3>Find a Room</h3>
        <p class="muted">Search the room list by room number, building, or room type.</p>
        <div class="search-box">
          <span class="search-icon">⌕</span>
          <input id="homeSearch" placeholder="Search room or building...">
        </div>
        <div id="homeSearchResults" class="room-result-list"></div>
      </div>

      <div class="card">
        <h3>Campus Map</h3>
        <div class="map-preview">
          <div class="map-icon">🏫</div>
          <strong>${buildings.length} buildings</strong>
          <p class="muted">Browse buildings, floors, and rooms.</p>
        </div>
        <button class="btn primary full" id="goMap">Open Campus Map →</button>
      </div>
    </div>
  `;

  $("#homeSearch").addEventListener("input", (event) => {
    showHomeSearch(event.target.value);
  });

  $("#goMap").addEventListener("click", () => {
    setActiveNav("map");
    renderMap();
  });
}

function showHomeSearch(query) {
  const results = getAllRooms().filter(room => {
    const text = `${room.number} ${room.name} ${room.building}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  $("#homeSearchResults").innerHTML = results.length
    ? results.map(room => `
      <button class="room-result-card" data-room="${escapeHTML(room.number)}">
        <span class="result-icon">🚪</span>
        <span class="result-info">
          <strong>${escapeHTML(room.number)} · ${escapeHTML(room.name)}</strong>
          <small>${escapeHTML(room.building)} · ${escapeHTML(room.floor)}</small>
        </span>
        <span class="result-arrow">›</span>
      </button>
    `).join("")
    : `<div class="empty-search">No matching rooms found.</div>`;

  document.querySelectorAll("[data-room]").forEach(button => {
    button.addEventListener("click", () => showRoomDetails(button.dataset.room));
  });
}

/* CAMPUS MAP */

function renderMap() {
  currentBuilding = Math.min(currentBuilding, buildings.length - 1);

  content.innerHTML = `
    <div class="section-heading">
      <div>
        <h1 class="page-title">Campus Map</h1>
        <p class="page-sub">Choose a building and floor to view its rooms.</p>
      </div>
    </div>

    <div class="map-layout">
      <div class="card">
        <h3>Buildings</h3>
        <div class="building-list">
          ${buildings.map((building, index) => `
            <button class="building-option ${index === currentBuilding ? "active" : ""}"
              data-building="${index}">
              🏢 ${escapeHTML(building.name)}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div id="buildingDetails"></div>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-building]").forEach(button => {
    button.addEventListener("click", () => {
      currentBuilding = Number(button.dataset.building);
      renderMap();
    });
  });

  renderBuildingRooms();
}

function renderBuildingRooms() {
  const building = buildings[currentBuilding];
  const panel = $("#buildingDetails");

  panel.innerHTML = `
    <h2>${escapeHTML(building.name)}</h2>
    <p class="muted">${escapeHTML(building.description)}</p>

    <div class="room-legend">
      <span class="legend-item"><i class="legend-dot" style="background:#b8dfb8"></i> Available</span>
      <span class="legend-item"><i class="legend-dot" style="background:#e9b9b3"></i> Occupied</span>
      <span class="legend-item"><i class="legend-dot" style="background:#d4efff;"></i> Utility</span>
    </div>

    ${building.floors.map((floor, index) => `
      <div class="floor-section">
        <h3>${escapeHTML(floor.name)}</h3>
        <div class="room-grid">
          ${floor.rooms.map(room => `
            <button class="room-tile ${room.status}"
              data-room="${escapeHTML(room.number)}">
              <strong>${escapeHTML(room.number)}</strong>
              <small>${escapeHTML(room.name)}</small>
              <small>${capitalize(room.status)}</small>
            </button>
          `).join("")}
        </div>
      </div>
    `).join("")}
  `;

  panel.querySelectorAll("[data-room]").forEach(button => {
    button.addEventListener("click", () => showRoomDetails(button.dataset.room));
  });
}

function showRoomDetails(roomNumber) {
  const room = getAllRooms().find(item => item.number === roomNumber);
  if (!room) return;

  modalBody.innerHTML = `
    <h2 id="modalTitle">Room Details</h2>
    <div class="detail-line"><strong>Room:</strong> ${escapeHTML(room.number)}</div>
    <div class="detail-line"><strong>Name:</strong> ${escapeHTML(room.name)}</div>
    <div class="detail-line"><strong>Building:</strong> ${escapeHTML(room.building)}</div>
    <div class="detail-line"><strong>Floor:</strong> ${escapeHTML(room.floor)}</div>
    <div class="detail-line"><strong>Status:</strong> ${capitalize(room.status)}</div>
    <p class="muted">This is sample room information. Confirm actual room availability with campus personnel.</p>
    <button class="btn primary full" id="roomClose">Close</button>
  `;

  openModal();
  $("#roomClose").addEventListener("click", closeModal);
}

/* PROFESSOR PORTAL */

function renderProfessor() {
  if (currentUser?.role !== "Professor") return;

  const myRequests = roomRequests.filter(request => request.professor === currentUser.name);
  const pending = myRequests.filter(request => request.status === "Pending").length;

  content.innerHTML = `
    <div class="section-heading">
      <div>
        <h1 class="page-title">Professor Portal</h1>
        <p class="page-sub">Manage assigned room access and submit room-change requests.</p>
      </div>
    </div>

    <div class="grid-cards">
      <div class="stat-card"><small>Rooms list</small><strong>${countRooms()}</strong></div>
      <div class="stat-card"><small>Your requests</small><strong>${myRequests.length}</strong></div>
      <div class="stat-card"><small>Pending requests</small><strong>${pending}</strong></div>
    </div>

    <div class="portal-tabs">
      <button class="portal-tab ${professorTab === "rooms" ? "active" : ""}" data-tab="rooms">Room Access</button>
      <button class="portal-tab ${professorTab === "request" ? "active" : ""}" data-tab="request">Request Room Change</button>
      <button class="portal-tab ${professorTab === "status" ? "active" : ""}" data-tab="status">My Requests</button>
    </div>

    <div id="professorPanel"></div>
  `;

  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => {
      professorTab = button.dataset.tab;
      renderProfessor();
    });
  });

  if (professorTab === "rooms") renderProfessorRooms();
  if (professorTab === "request") renderRequestForm();
  if (professorTab === "status") renderRequestStatus();
}

function renderProfessorRooms() {
  const panel = $("#professorPanel");
  const rooms = getAllRooms();

  panel.innerHTML = `
    <div class="notice">
      Room access shown here is demonstration information. Actual room authority must be assigned by an authorized campus administrator.
    </div>

    <div class="card">
      <div class="card-head">
        <h3>Room Access / Authority</h3>
        <span class="status-pill status-approved">Professor View</span>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Room</th>
              <th>Building</th>
              <th>Floor</th>
              <th>Room Type</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            ${rooms.map(room => `
              <tr>
                <td>${escapeHTML(room.number)}</td>
                <td>${escapeHTML(room.building)}</td>
                <td>${escapeHTML(room.floor)}</td>
                <td>${escapeHTML(room.name)}</td>
                <td>${capitalize(room.status)}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderRequestForm() {
  const allRooms = getAllRooms();

  $("#professorPanel").innerHTML = `
    <div class="card">
      <h3>Room Change Request Form</h3>
      <p class="muted">Complete the form to submit a request for review.</p>

      <form id="requestForm" class="form-grid">
        <div class="form-group">
          <label for="requestFrom">Current Room</label>
          <select id="requestFrom" required>
            <option value="">Select current room</option>
            ${allRooms.map(room => `<option value="${escapeHTML(room.number)}">${escapeHTML(room.number)} - ${escapeHTML(room.building)}</option>`).join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="requestTo">Requested Room</label>
          <select id="requestTo" required>
            <option value="">Select requested room</option>
            ${allRooms.map(room => `<option value="${escapeHTML(room.number)}">${escapeHTML(room.number)} - ${escapeHTML(room.building)}</option>`).join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="requestDate">Requested Date</label>
          <input type="date" id="requestDate" required>
        </div>

        <div class="form-group">
          <label for="requestTime">Requested Time</label>
          <input type="time" id="requestTime" required>
        </div>

        <div class="form-group full-width">
          <label for="requestReason">Reason for Room Change</label>
          <textarea id="requestReason" required placeholder="Explain why you need to change rooms..."></textarea>
        </div>

        <div class="form-group full-width">
          <button class="btn primary" type="submit">Submit Request →</button>
        </div>
      </form>

      <p id="requestMessage" class="error"></p>
    </div>
  `;

  $("#requestForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const from = $("#requestFrom").value;
    const to = $("#requestTo").value;
    const date = $("#requestDate").value;
    const time = $("#requestTime").value;
    const reason = $("#requestReason").value.trim();

    if (from === to) {
      $("#requestMessage").textContent = "Please select a different requested room.";
      return;
    }

    roomRequests.push({
      id: Date.now(),
      professor: currentUser.name,
      from,
      to,
      date,
      time,
      reason,
      status: "Pending"
    });

    professorTab = "status";
    renderProfessor();
  });
}

function renderRequestStatus() {
  const myRequests = roomRequests.filter(request => request.professor === currentUser.name);

  $("#professorPanel").innerHTML = `
    <div class="card">
      <h3>My Room Change Requests</h3>
      <p class="muted">Track the status of your submitted requests.</p>

      ${myRequests.length ? `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Current Room</th>
                <th>Requested Room</th>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              ${myRequests.map(request => `
                <tr>
                  <td>${escapeHTML(request.from)}</td>
                  <td>${escapeHTML(request.to)}</td>
                  <td>${escapeHTML(request.date)} ${request.time ? escapeHTML(request.time) : ""}</td>
                  <td>${escapeHTML(request.reason)}</td>
                  <td><span class="status-pill ${statusClass(request.status)}">${escapeHTML(request.status)}</span></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="empty-state">You have not submitted any room-change requests yet.</div>`}
    </div>
  `;
}

/* SCHEDULE, HELP, PROFILE */

function renderSchedule() {
  content.innerHTML = `
    <h1 class="page-title">My Schedule</h1>
    <p class="page-sub">Your class schedule.</p>

    <div class="card">
      <div class="notice">No personal schedule is connected in this front-end prototype.</div>
      <div class="empty-state">Your class schedule will appear here once schedule data is added.</div>
    </div>
  `;
}

function renderHelp() {
  content.innerHTML = `
    <h1 class="page-title">Help & Support</h1>
    <p class="page-sub">Information about using the Campus Room Locator.</p>

    <div class="card">
      <h3>How to use the system</h3>
      <p><strong>1.</strong> Sign in using your assigned account.</p>
      <p><strong>2.</strong> Open Campus Map to browse buildings and rooms.</p>
      <p><strong>3.</strong> Select a room to view its sample details.</p>
      <p><strong>4.</strong> Professors can open Professor Portal to view room information and submit room-change requests.</p>
      <p class="muted">For actual room assignments and approvals, contact authorized campus personnel.</p>
    </div>
  `;
}

function renderProfile() {
  content.innerHTML = `
    <h1 class="page-title">My Profile</h1>
    <p class="page-sub">Your account information.</p>

    <div class="card">
      <div class="profile-photo">${escapeHTML(currentUser.name.charAt(0))}</div>
      <div class="detail-line"><strong>Name:</strong> ${escapeHTML(currentUser.name)}</div>
      <div class="detail-line"><strong>Email:</strong> ${escapeHTML(currentUser.email)}</div>
      <div class="detail-line"><strong>Role:</strong> ${escapeHTML(currentUser.role)}</div>
    </div>
  `;
}

/* HEADER AND SIDEBAR */

$("#profileBtn").addEventListener("click", () => {
  $("#profileMenu").classList.toggle("hidden");
});

/* HAMBURGER MENU - STUDENT AND PROFESSOR */

const sidebar = document.querySelector("#sidebar");
const scrim = document.querySelector("#scrim");
const menuBtn = document.querySelector("#menuBtn");

menuBtn.addEventListener("click", () => {
  if (window.innerWidth <= 850) {
    sidebar.classList.remove("closed");
    document.querySelector("#app").classList.remove("sidebar-closed");

    sidebar.classList.toggle("open");

    scrim.classList.toggle(
      "hidden",
      !sidebar.classList.contains("open")
    );
  } else {
    sidebar.classList.toggle("closed");

    document.querySelector("#app").classList.toggle(
      "sidebar-closed",
      sidebar.classList.contains("closed")
    );
  }
});

scrim.addEventListener("click", () => {
  sidebar.classList.remove("open");
  scrim.classList.add("hidden");
});


/* LOGOUT */

$("#logoutBtn").addEventListener("click", () => {
  currentUser = null;
  termsAccepted = false;

  $("#loginForm").reset();
  $("#loginButton").disabled = true;
  $("#loginError").textContent = "";

  $("#profileMenu").classList.add("hidden");

  app.classList.add("hidden");
  auth.classList.remove("hidden");
});

/* UTILITIES */

function getAllRooms() {
  const result = [];

  buildings.forEach(building => {
    building.floors.forEach(floor => {
      floor.rooms.forEach(room => {
        result.push({
          ...room,
          building: building.name,
          floor: floor.name
        });
      });
    });
  });

  return result;
}

function countRooms() {
  return getAllRooms().length;
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function statusClass(status) {
  return `status-${status.toLowerCase()}`;
}

function setActiveNav(page) {
  document.querySelectorAll(".nav").forEach(nav => {
    nav.classList.toggle("active", nav.dataset.page === page);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* LIVE CLOCK AND DATE */

function startClock() {
  function update() {
    const now = new Date();

    const clock = $("#liveClock");
    const date = $("#liveDate");

    if (clock) {
      clock.textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      });
    }

    if (date) {
      date.textContent = now.toLocaleDateString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    }
  }

  update();
  setInterval(update, 1000);
}

/* SHOW TERMS BEFORE LOGIN */

window.addEventListener("DOMContentLoaded", () => {
  $("#loginButton").disabled = true;
  showTerms();
});