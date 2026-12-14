const $ = (selector) => document.querySelector(selector);

const auth = $("#auth");
const app = $("#app");
const content = $("#content");
const modal = $("#modal");
const modalBody = $("#modalBody");

let currentUser = null;
let studentAccounts = [];
let professorAccounts = [];
let registrarAccounts = [];
let requestsData = [];
let requestTab = "rooms";
let currentBuilding = 3;
let currentFloor = 0;
let professorTab = "rooms";
let roomFilter = "All";
let registrarTab = "Pending";
let termsAccepted = false;
let clockInterval = null;
let upcomingClassInterval = null;


/* ==================================================
   BUILDINGS AND ROOM DATA
================================================== */

const buildings = [
  {
    name: "OLD BUILDING",
    description: "OLD BUILDING",
    floors: [
      {
        name: "Ground Floor",
        rooms: [
          { number: "GF01", name: "Canteen's Kitchen", status: "utility" },
          { number: "GF02", name: "Canteen Area", status: "utility" },
          { number: "GF03", name: "School Supplies Store", status: "utility" },
          { number: "GF04", name: "OSAS Office", status: "office" },
          { number: "GF05", name: "CSG Office", status: "office" },
          { number: "GF06", name: "Publication Office", status: "office" },
          { number: "GF07", name: "Campus Guidance Office", status: "utility" },
          { number: "GF08", name: "NSTP Office", status: "office" },
          { number: "GF09", name: "HRDO Office", status: "office" },
          { number: "GF10", name: "Criminology Faculty Room", status: "utility" },
          { number: "GF11", name: "Supply Office", status: "office" },
          { number: "GF12", name: "Supply Office", status: "office" },
          { number: "GF13", name: "Registrar Office", status: "office" },
          { number: "GF14", name: "Finance Office", status: "office" },
          { number: "GF15", name: "Record Office", status: "office" },
          { number: "GF16", name: "Registrar and Cashier Counter", status: "office" },
          { number: "GF17", name: "Dean's Office", status: "office" },
          { number: "GF18", name: "Comfort Room", status: "utility" },
          { number: "GF19", name: "Female Faculty CR", status: "utility" },
          { number: "GF20", name: "Male Faculty CR", status: "utility" },
          { number: "GF21", name: "School Clinic", status: "facilities" },
          { number: "GF22", name: "Criminology Laboratory 2", status: "available" },
          { number: "GF23", name: "Science Laboratory", status: "available" },
          { number: "GF24", name: "Education and Arts Faculty Room", status:"department" },
          { number: "GF25", name: "Computer Studies Faculty Room", status: "department" },
          { number: "GF26", name: "Management Studies Faculty Room", status: "utility" },
          { number: "GF27", name: "Research and Extension Office", status: "utility" },
          { number: "GF28", name: "Accreditation Area", status: "utility" },
          { number: "GF29", name: "Mock Room", status: "available" }
        ]
      },

      {
        name: "Second Floor",
        rooms: [
          { number: "01", name: "MALE CR", status: "utility" },
          { number: "02", name: "FEMALE CR", status: "utility" },
          { number: "03", name: "CAMPUS LIBRARY", status: "facilities" },
          { number: "207", name: "ROOM 207", status: "available" },
          { number: "205", name: "ROOM 205", status: "available" },
          { number: "203", name: "ROOM 203", status: "available" },
          { number: "07", name: "AUDITORIUM", status: "available" },
          { number: "08", name: "STOCK ROOM", status: "utility" },
          { number: "09", name: "QUARTER", status: "utility" },
          { number: "10", name: "MRF", status: "utility" },
          { number: "201", name: "ROOM 201", status: "available" },
          { number: "202", name: "ROOM 202", status: "available" },
          { number: "204", name: "ROOM 204", status: "available" },
          { number: "206", name: "TESTING ROOM", status: "available" },
          { number: "208", name: "PSYCHOLOGY LAB", status: "available" },
          { number: "209", name: "ROOM 209", status: "available" },
          { number: "210", name: "ROOM 210", status: "available" }
        ]
      },

      {
        name: "Third Floor",
        rooms: [
          { number: "01", name: "MALE CR", status: "utility" },
          { number: "02", name: "FEMALE CR", status: "utility" },
          { number: "311", name: "ROOM 311", status: "available" },
          { number: "310", name: "ROOM 310", status: "available" },
          { number: "308", name: "ROOM 308", status: "available" },
          { number: "306", name: "ROOM 306", status: "available" },
          { number: "304", name: "ROOM 304", status: "available" },
          { number: "302", name: "ROOM 302", status: "available" },
          { number: "ROOM 3", name: "COMLAB 3", status: "available" },
          { number: "ROOM 2", name: "COMLAB 2", status: "available" },
          { number: "11", name: "FEMALE CR", status: "utility" },
          { number: "12", name: "MALE CR", status: "utility" },
          { number: "ROOM 1", name: "COMLAB 1", status: "available" },
          { number: "301", name: "ROOM 301", status: "available" },
          { number: "303", name: "ROOM 303", status: "available" },
          { number: "305", name: "ROOM 305", status: "available" },
          { number: "307", name: "ROOM 307", status: "available" },
          { number: "18", name: "CONTROL ROOM", status: "available" },
          { number: "19", name: "SERVICE AREA", status: "available" },
          { number: "20", name: "MULTIMEDIA ROOM", status: "available" }
     ]
  },
{
  name: "Fourth Floor",
  rooms: [
    { number: "401", name: "RM EDUC 401", status: "available" },
    { number: "402", name: "RM EDUC 402", status: "available" },
    { number: "403", name: "RM EDUC 403", status: "available" },
    { number: "404", name: "RM EDUC 404", status: "available" },
    { number: "405", name: "RM EDUC 405", status: "available" },
    { number: "406", name: "RM EDUC 406", status: "available" },

    { number: "407", name: "ROOM 407", status: "available" },
    { number: "408", name: "ROOM 408", status: "available" },
    { number: "409", name: "ROOM 409", status: "available" },
    { number: "410", name: "ROOM 410", status: "available" },
    { number: "411", name: "ROOM 411", status: "available" },
    { number: "412", name: "ROOM 412", status: "available" },
    { number: "413", name: "ROOM 413", status: "available" },
    { number: "414", name: "ROOM 414", status: "available" },

    { number: "4CR01", name: "MALE CR", status: "utility" },
    { number: "4CR02", name: "FEMALE CR", status: "utility" },

    { number: "4FR01", name: "FITNESS ROOM", status: "utility" },
    { number: "4FR02", name: "FITNESS ROOM", status: "utility" },

    { number: "4ST01", name: "STOCK ROOM", status: "utility" }
  ]
},
  {
    name: "Fifth Floor",
    rooms: [
    {
      number: "501",
      name: "Gymnasium",
      status: "facilities"
    }
   ]
  }
]
},

  
{
  name: "NEW BUILDING",
  description: "NEW BUILDING",

  floors: [

    /* GROUND FLOOR */

    {
      name: "Ground Floor",
      rooms: [
        { number: "NB-G01", name: "Elevator", status: "utility" },
        { number: "NB-G02", name: "CR", status: "utility" },
        { number: "NB-G03", name: "Parking Lot", status: "utility" }
      ]
    },

    /* SECOND FLOOR */

    {
      name: "Second Floor",
      rooms: [
        { number: "NB-2E", name: "Elevator", status: "utility" },
        { number: "NB-2CR", name: "CR", status: "utility" },
        { number: "NB-201", name: "Storage Room", status: "utility" },
        { number: "NB-202", name: "Kitchen Laboratory 1", status: "facilities" },
        { number: "NB-203", name: "Kitchen Laboratory 2", status: "facilities" }
      ]
    },

    /* THIRD FLOOR */

    {
      name: "Third Floor",
      rooms: [
        { number: "NB-3E", name: "Elevator", status: "utility" },
        { number: "NB-3CR", name: "CR", status: "utility" },
        {
          number: "NB-301",
          name: "Administration & Support Service Unit Property Management Unit",
          status: "utility"
        },
        {
          number: "CL4",
          name: "Computer Laboratory 4",
          status: "facilities"
        },
        {
          number: "CL5",
          name: "Computer Laboratory 5",
          status: "facilities"
        }
      ]
    },

    /* FOURTH FLOOR */

    {
      name: "Fourth Floor",
      rooms: [
        { number: "NB-4E", name: "Elevator", status: "utility" },
        { number: "NB-4CR", name: "CR", status: "utility" },
        { number: "NB-401", name: "Room 401", status: "available" },
        { number: "NB-402", name: "Room 402", status: "available" },
        { number: "NB-403", name: "Room 403", status: "available" },
        { number: "NB-404", name: "Room 404", status: "available" },
        { number: "NB-405", name: "Room 405", status: "available" }
      ]
    },

    /* FIFTH FLOOR */

    {
      name: "Fifth Floor",
      rooms: [
        { number: "NB-5E", name: "Elevator", status: "utility" },
        { number: "NB-5CR", name: "CR", status: "utility" },
        { number: "NB-501", name: "Gymnasium", status: "utility" },
        { number: "NB-502", name: "Girls' CR", status: "utility" },
        { number: "NB-503", name: "Stock Room", status: "utility" },
        { number: "NB-504", name: "Boys' CR", status: "utility" }
      ]
    }

  ]
},


    {
    name: "CAMPUS GROUNDS",
    description: "Campus grounds and open areas",
    floors: [
      {
        name: "Ground Floor",
        rooms: [
          { number: "CG-STORAGE", name: "Storage Room", status: "utility" },
          { number: "CG-CLINIC", name: "Old Clinic", status: "facilities" },
          { number: "107", name: "Room 107", status: "available" },
          { number: "106", name: "Room 106", status: "available" },
          { number: "105", name: "Room 105", status: "available" },
          { number: "104", name: "Room 104", status: "available" },
          { number: "103", name: "Room 103", status: "available" },
          { number: "102", name: "Room 102", status: "available" },
          { number: "101", name: "Room 101", status: "available" }
        ]
      }
    ]
  }


];


/* ==================================================
   MODAL FUNCTIONS
================================================== */

function openModal() {
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

$("#closeModal")?.addEventListener("click", closeModal);

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});


/* ==================================================
   TERMS AND CONDITIONS
================================================== */

function showTerms() {

  modalBody.innerHTML = `

    <h2 id="modalTitle">Terms & Conditions</h2>

    <p class="muted">
      Please read and accept all required agreements
      before signing in.
    </p>

    <div class="terms-content">

      <h3>1. Purpose of the System</h3>

      <p>
        The Campus Room Locator is a system designed
        to help students and faculty locate 
        campus rooms and view sample room
        information.
      </p>

      <h3>2. Proper Use</h3>

      <p>
        Users must provide accurate account information
        and use the system responsibly. Users must not
        attempt to access features that are not
        authorized for their account.
      </p>

      <h3>3. Room Information</h3>

      <p>
        Users are responsible for checking the room
       availability and room assignments displayed
       in the system. For confirmation or updates,
       coordinate with authorized campus personnel.
      </p>

      <h3>4. Privacy Notice</h3>

      <p>
        Personal information provided by users is
        collected and used for account management
         and system-related purposes. Users are expected
         to keep their account credentials confidential
         and protect their personal information.
      </p>

      <h3>5. Room Change Requests</h3>

      <p>
       Professors may submit and approve room-change
       requests through the system. Approved requests
       will reflect the official room assignment updates.
      </p>

      <h3>6. Agreement</h3>

      <p>
        By accepting these conditions, you
        acknowledge that the displayed room records
        may not reflect actual campus information.
      </p>

    </div>

    <div class="terms-checks">

      <label>
        <input type="checkbox" class="term-check">
        I have read and understood the Terms & Conditions.
      </label>

      <label>
        <input type="checkbox" class="term-check">
        I have read the Privacy Notice.
      </label>

    </div>

    <p id="termsError" class="error"></p>

    <div class="terms-actions">

      <button class="btn light" id="declineTerms">
        Decline
      </button>

      <button class="btn primary" id="acceptTerms" disabled>
        Accept All
      </button>

    </div>

  `;

  openModal();

  const checks = [
    ...document.querySelectorAll(".term-check")
  ];

  const acceptButton = $("#acceptTerms");

  checks.forEach(check => {

    check.addEventListener("change", () => {

      acceptButton.disabled =
        !checks.every(item => item.checked);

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

$("#termsLink")?.addEventListener("click", showTerms);


/* ==================================================
   LOGIN
================================================== */

$("#consent")?.addEventListener("change", (event) => {

  if (!event.target.checked) {

    termsAccepted = false;

    $("#loginButton").disabled = true;

    return;

  }

  event.target.checked = false;

  showTerms();

});


$("#loginForm")?.addEventListener("submit", (event) => {

  // Only the terms are checked here.
  // The real login (and the student/professor redirect) is done by Flask at /login.

  if (!termsAccepted) {

    event.preventDefault();

    $("#loginError").textContent =
      "Please accept all Terms & Conditions first.";

    showTerms();

  }

});


/* ==================================================
   SHOW APPLICATION
================================================== */

function showApplication() {

  auth?.classList.add("hidden");
  app.classList.remove("hidden");

  $("#headerName").textContent = currentUser.name;
  $("#profileName").textContent = currentUser.name;
  $("#profileRole").textContent = currentUser.role;

  $("#professorNav")?.classList.toggle(
    "hidden",
    currentUser.role !== "Professor"
  );

  startClock();

}


/* ==================================================
   PASSWORD VISIBILITY
================================================== */

$("#togglePassword")?.addEventListener("click", () => {

  const password = $("#password");

  const show = password.type === "password";

  password.type = show ? "text" : "password";

  $("#togglePassword").textContent =
    show ? "Hide" : "Show";

});


/* ==================================================
   FORGOT PASSWORD
================================================== */

$("#forgotLink")?.addEventListener("click", () => {

  modalBody.innerHTML = `

    <h2 id="modalTitle">Forgot Password?</h2>

    <p>
      For this demonstration, please contact your
      system administrator to reset your account.
    </p>

    <button class="btn primary full" id="forgotClose">
      Close
    </button>

  `;

  openModal();

  $("#forgotClose").addEventListener(
    "click",
    closeModal
  );

});


/* ==================================================
   NAVIGATION
================================================== */

document.querySelectorAll(".nav").forEach(button => {

  button.addEventListener("click", () => {

    const page = button.dataset.page;

    if (
      page === "professor" &&
      currentUser?.role !== "Professor"
    ) return;

    renderPage(page);

    $("#profileMenu").classList.add("hidden");
    $("#sidebar").classList.remove("open");
    $("#scrim").classList.add("hidden");

  });

});


function renderPage(page) {

  if (!currentUser) return;

  const validPages = [
    "home",
    "map",
    "professor",
    "registrar",
    "schedule",
    "requests",
    "help",
    "profile"
  ];

  if (!validPages.includes(page)) {
    page = "home";
  }

  if (
    page === "professor" &&
    currentUser.role !== "Professor"
  ) {

    page = "home";

  } else if (
    page === "registrar" &&
    currentUser.role !== "Registrar"
  ) {

    page = "home"

  } else if (
    page === "requests" &&
    currentUser.role === "Registrar"
  ) {

    page = "home";

  }

  sessionStorage.setItem("currentPage", page);

  setActiveNav(page);

  if (page === "home") renderHome();

  else if (page === "map") {
  currentBuilding = 3;
  currentFloor = 0;

  saveMapSelection();

  loadRoomStatuses().then(renderMap);
}
  else if (page === "professor") renderProfessor();

  else if (page === "registrar") renderRegistrar();

  else if (page === "schedule") renderSchedule();

  else if (page === "requests") renderRequests();

  else if (page === "help") renderHelp();

  else if (page === "profile") renderProfile();

}



/* ==================================================
   HOME PAGE
================================================== */
/* ==================================================
   WEEKLY CLASS SCHEDULE DATA
================================================== */

const classSchedules = {

  // JOHN CARLO RODENAS - CS
  "carlo.rodenas@cvsu.edu": [

    [2, "07:00", "09:00", "MATH 3 LEC", "301"],
    [2, "09:00", "11:00", "COSC 75 LEC", "307"],
    [2, "13:00", "16:00", "COSC 75 LAB", "CL3"],
    [2, "16:00", "19:00", "DCIT 26 LAB", "CL1"],

    [4, "07:00", "09:00", "COSC 80 LEC", "302"],
    [4, "09:00", "11:00", "COSC 101 LEC", "107"],
    [4, "13:00", "16:00", "COSC 101 LAB", "CL4"],
    [4, "16:00", "19:00", "COSC 80 LAB", "CL3"],

    [6, "07:00", "09:00", "COSC 85 LEC", "304"],
    [6, "09:00", "11:00", "DCIT 65 LEC", "303"],
    [6, "13:00", "15:00", "DCIT 26 LEC", "301"],
    [6, "17:00", "19:00", "COSC 85 LAB", "CL4"]

  ],

  // NEIL BRIAN BUESAS - IT
  "neil.buesas@cvsu.edu": [

    [1, "07:00", "09:00", "DCIT 23 LEC", "301"],
    [1, "13:00", "16:00", "DCIT 23 LAB", "CL1"],
    [1, "17:00", "19:00", "DCIT 24 LEC", "107"],

    [2, "09:00", "12:00", "DCIT 50 LAB", "CL3"],
    [2, "15:00", "17:00", "ITEC 50 LEC", "307"],

    [4, "07:00", "09:00", "DCIT 50 LEC", "302"],
    [4, "13:00", "15:00", "DCIT 24 LEC", "304"],
    [4, "17:00", "19:00", "DCIT 23 LEC", "301"],

    [5, "09:00", "12:00", "ITEC 50 LAB", "CL4"],
    [5, "15:00", "17:00", "DCIT 24 LAB", "CL3"],
    [5, "17:00", "19:00", "DCIT 50 LEC", "302"]

  ],

  // PRECIOUS ANNE TABLATIN - CS PROFESSOR
  "precious.tablatin@cvsu.edu": [

    [1, "09:00", "11:00", "COSC 70 - 2-1", "301"],
    [1, "15:00", "17:00", "DCIT 22 - 1-4", "CL1"],

    [4, "07:00", "09:00", "DCIT 22 - 1-1", "CL3"],
    [4, "13:00", "15:00", "COSC 70 - 2-2", "107"],
    [4, "17:00", "19:00", "DCIT 22 - 1-1", "302"],

    [5, "09:00", "11:00", "COSC 70 - 3-1", "304"],
    [5, "15:00", "17:00", "DCIT 22 - 1-5", "CL4"],

    [6, "07:00", "09:00", "DCIT 22 - 1-2", "CL1"],
    [6, "13:00", "15:00", "DCIT 22 - 1-3", "CL2"]

  ],

  // ALMARIE CRISOLOGO - CS PROFESSOR
  "almarie.crisologo@cvsu.edu": [

    [1, "09:00", "11:00", "COSC 75 - 3-1", "204"],
    [1, "15:00", "17:00", "COSC 80 - 3-4", "CL3"],

    [4, "07:00", "09:00", "COSC 80 - 3-1", "203"],
    [4, "13:00", "15:00", "COSC 75 - 3-3", "CL2"],
    [4, "17:00", "19:00", "COSC 75 - 3-4", "203"],

    [5, "09:00", "11:00", "COSC 75 - 3-2", "205"],
    [5, "17:00", "19:00", "COSC 80 - 3-5", "CL4"],

    [6, "09:00", "11:00", "COSC 80 - 3-2", "206"],
    [6, "13:00", "15:00", "COSC 80 - 3-3", "CL1"]

  ],

  // ANGEL MAE PURGATORIO - IT PROFESSOR
  "angelmae.purgatorio@cvsu.edu": [

    [2, "07:00", "09:00", "ITEC 50 - 1-1", "304"],
    [2, "13:00", "15:00", "DCIT 24 - 2-3", "107"],
    [2, "17:00", "19:00", "ITEC 50 - 1-1", "301"],

    [3, "09:00", "11:00", "DCIT 24 - 2-1", "301"],
    [3, "15:00", "17:00", "ITEC 50 - 1-4", "302"],

    [4, "07:00", "09:00", "ITEC 50 - 1-2", "CL1"],
    [4, "13:00", "15:00", "DCIT 24 - 2-4", "CL4"],
    [4, "17:00", "19:00", "DCIT 24 - 2-1", "304"],

    [5, "09:00", "11:00", "DCIT 24 - 2-2", "CL3"],
    [5, "15:00", "17:00", "ITEC 50 - 1-5", "CL1"],

    [6, "07:00", "09:00", "ITEC 50 - 1-3", "307"],
    [6, "13:00", "15:00", "DCIT 24 - 2-5", "302"]

  ]

};
/* ==================================================
   GET NEAREST UPCOMING CLASS
================================================== */

function getUpcomingClass() {

  const email = (currentUser?.email || "").toLowerCase();

  const schedule = classSchedules[email] || [];

  if (!schedule.length) return null;

  const now = new Date();

  const upcoming = [];

  for (let offset = 0; offset <= 7; offset++) {

    const date = new Date(now);

    date.setDate(now.getDate() + offset);

    schedule.forEach(([day, start, end, subject, room]) => {

      if (date.getDay() !== day) return;

      const [hours, minutes] = start.split(":").map(Number);

      const classStart = new Date(date);

      classStart.setHours(hours, minutes, 0, 0);

      if (classStart >= now) {

        upcoming.push({
          subject,
          room,
          start,
          end,
          date: classStart
        });

      }

    });

  }

  upcoming.sort((a, b) => a.date - b.date);

  return upcoming[0] || null;

}
/* ==================================================
   UPCOMING CLASS ROOM LOCATION
================================================== */

function getClassLocation(room) {

  if (room === "107") {
  return {
    buildingIndex: 2,
    floorIndex: 0,
    buildingName: "CAMPUS GROUNDS",
    floorName: "Ground Floor",
    roomId: "107"
  };
} 

  const roomAliases = {
    "CL1": "ROOM 1",
    "CL2": "ROOM 2",
    "CL3": "ROOM 3"
  };

  const roomId = roomAliases[room] || room;

  for (let b = 0; b < buildings.length; b++) {

    for (let f = 0; f < buildings[b].floors.length; f++) {

      const floor = buildings[b].floors[f];

      const matchedRoom = floor.rooms.find(
        item => item.number === roomId
      );

      if (matchedRoom) {

        return {
          buildingIndex: b,
          floorIndex: f,
          buildingName: buildings[b].name,
          floorName: floor.name,
          roomId: matchedRoom.number
        };

      }

    }

  }

  return null;

}

/* ==================================================
   FORMAT CLASS TIME
================================================== */

function formatClassTime(time) {

  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";

  const hour = hours % 12 || 12;

  return `${hour}:${String(minutes).padStart(2, "0")} ${period}`;

}

/* ==================================================
   NAVIGATE TO UPCOMING CLASS ROOM
================================================== */

async function navigateToClassRoom(room) {

  const location = getClassLocation(room);

  if (!location) {
    alert("Classroom location is not available.");
    return;
  }

  currentBuilding = location.buildingIndex;
  currentFloor = location.floorIndex;

  sessionStorage.setItem("currentPage", "map");

  setActiveNav("map");

  saveMapSelection();

  await loadRoomStatuses();

  renderMap();

  requestAnimationFrame(() => {

    const roomElement = Array.from(
      content.querySelectorAll("[data-room]")
    ).find(
      element => element.dataset.room === location.roomId
    );

    if (!roomElement) {
      alert("Classroom is not available on this floor map.");
      return;
    }

    roomElement.classList.add("target-classroom");

    roomElement.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center"
    });

  });

}

/* ==================================================
   ROOM REQUESTS
================================================== */

function requestTabsFor(role) {
  return role === "Professor"
    ? [["rooms", "Room Access"],
       ["incoming", "Incoming"],
       ["new", "New Request"],
       ["sent", "Sent"],
       ["history", "History"]]
    : [["new", "New Request"],
       ["sent", "Sent"],
       ["history", "History"]];
}

function formatStamp(value) {
  if (!value) return "—";
  const d = new Date(value.replace(" ", "T") + "Z");
  return d.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "numeric", minute: "2-digit"
  });
}

function requestStatusPill(status) {
  const cls = status === "Declined" ? "rejected" : status.toLowerCase();
  return `<span class="status-pill status-${cls}">${escapeHTML(status)}</span>`;
}

function requestsCard(title, note, rows, columns, emptyText) {
  return `
    <div class="card">
      <h3>${title}</h3>
      <p class="muted">${note}</p>
      ${rows.length ? `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>${columns.map(c => `<th>${c.label}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  ${columns.map(c => `
                    <td class="${c.wrap ? "wrap" : ""}">${c.cell(r)}</td>
                  `).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      ` : `<div class="empty-state">${emptyText}</div>`}
    </div>
  `;
}

function requestColumns() {
  return {
    room: {
      label: "Room",
      cell: r => `${escapeHTML(r.room_number)} – ${escapeHTML(r.room_name)}<br>
        <small class="muted">${escapeHTML(r.building)} · ${escapeHTML(r.floor)}</small>`
    },
    when: {
      label: "When",
      cell: r => `${escapeHTML(r.request_date)}<br>
        <small class="muted">${formatClassTime(r.start_time)} – ${formatClassTime(r.end_time)}</small>`
    },
    reason: {
      label: "Reason",
      wrap: true,
      cell: r => escapeHTML(r.reason)
    },
    status: {
      label: "Status",
      cell: r => requestStatusPill(r.status)
    }
  };
}

async function renderRequests() {

  if (!currentUser || currentUser.role === "Registrar") return;

  try {
    const res = await fetch("/api/room-requests");
    requestsData = res.ok ? await res.json() : [];
  } catch {
    requestsData = [];
  }

  const tabs = requestTabsFor(currentUser.role);

  if (!tabs.some(([key]) => key === requestTab)) {
    requestTab = tabs[0][0];
  }

  const waiting = requestsData.filter(
    r => r.direction === "incoming" && r.status === "Pending"
  ).length;

  content.innerHTML = `

    <h1 class="page-title">Room Requests</h1>

    <p class="page-sub">
      Ask a professor if you can use a room, and track the answers.
    </p>

    <div class="portal-tabs">
      ${tabs.map(([key, label]) => `
        <button type="button"
          class="portal-tab ${requestTab === key ? "active" : ""}"
          data-request-tab="${key}">
          ${label}${key === "incoming" && waiting ? ` (${waiting})` : ""}
        </button>
      `).join("")}
    </div>

    <div id="requestsPanel"></div>

  `;

    content.querySelectorAll("[data-request-tab]").forEach(button => {
    button.addEventListener("click", () => {
      requestTab = button.dataset.requestTab;
      renderRequests();
    });
  });

  if (requestTab === "rooms") {
    await loadRoomStatuses();

    $("#requestsPanel").innerHTML =
      '<div id="professorPanel"></div>';

    renderProfessorRooms();
  }
  else if (requestTab === "incoming") {
    renderIncomingRequests();
  }
  else if (requestTab === "new") {
    renderNewRequestForm();
  }
  else if (requestTab === "sent") {
    renderSentRequests();
  }
  else {
    renderRequestHistory();
  }
}

function renderIncomingRequests() {

  const c = requestColumns();

  const rows = requestsData.filter(
    r => r.direction === "incoming" && r.status === "Pending"
  );

  $("#requestsPanel").innerHTML = requestsCard(
    "Incoming Requests",
    "Only requests sent to you appear here. Answered requests move to History.",
    rows,
    [
      {
        label: "From",
        cell: r => `${escapeHTML(r.requester_name)}<br>
          <small class="muted">${escapeHTML(r.requester_role)}</small>`
      },
      c.room, c.when, c.reason,
      {
        label: "Action",
        cell: r => `
          <button type="button" class="small-btn success"
            data-decide="approve" data-id="${r.id}">Approve</button>
          <button type="button" class="small-btn danger"
            data-decide="decline" data-id="${r.id}">Decline</button>
        `
      }
    ],
    "No pending requests."
  );

  $("#requestsPanel").querySelectorAll("[data-decide]").forEach(button => {

    button.addEventListener("click", async () => {

      const action = button.dataset.decide;

      if (action === "decline" && !confirm("Decline this request?")) return;

      button.disabled = true;

      const res = await fetch(
        `/api/room-requests/${button.dataset.id}/${action}`,
        { method: "POST" }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Could not update this request.");
      }

      renderRequests();

    });

  });
}

function renderSentRequests() {

  const c = requestColumns();

  const rows = requestsData.filter(
    r => r.direction === "outgoing" && r.status === "Pending"
  );

  $("#requestsPanel").innerHTML = requestsCard(
    "Sent Requests",
    "Requests you sent that are still waiting for an answer.",
    rows,
    [
      { label: "Sent to", cell: r => escapeHTML(r.to_name) },
      c.room, c.when, c.reason, c.status
    ],
    "You have no pending requests."
  );
}

function renderRequestHistory() {

  const c = requestColumns();

  const rows = requestsData.filter(r => r.status !== "Pending");

  $("#requestsPanel").innerHTML = requestsCard(
    "Request History",
    "Every request that has been approved or declined, sent or received.",
    rows,
    [
      {
        label: "Type",
        cell: r => r.direction === "incoming" ? "Received" : "Sent"
      },
      {
        label: "With",
        cell: r => escapeHTML(
          r.direction === "incoming" ? r.requester_name : r.to_name
        )
      },
      c.room, c.when, c.reason, c.status,
      { label: "Answered", cell: r => formatStamp(r.decided_at) }
    ],
    "No answered requests yet."
  );
}

async function renderNewRequestForm() {

  const panel = $("#requestsPanel");

  let professors = [];

  try {
    const res = await fetch("/api/professors");
    professors = res.ok ? await res.json() : [];
  } catch {
    professors = [];
  }

  const rooms = getAllRooms().filter(
    room => isClassroom(room.building, room.status)
  );

  const now = new Date();
  const today =
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` +
    `-${String(now.getDate()).padStart(2, "0")}`;

  panel.innerHTML = `

    <div class="card">

      <h3>New Room Request</h3>

      <p class="muted">
        The request goes only to the professor you choose.
      </p>

      <form id="newRequestForm" class="form-grid">

        <div class="form-group">
          <label for="reqProfessor">Send to</label>
          <select id="reqProfessor" required>
            <option value="">Select a professor</option>
            ${professors.map(p => `
              <option value="${p.id}">${escapeHTML(p.name)}</option>
            `).join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="reqRoom">Room</label>
          <select id="reqRoom" required>
            <option value="">Select a room</option>
            ${rooms.map(room => `
              <option value="${escapeHTML(room.key)}">
                ${escapeHTML(room.number)} – ${escapeHTML(room.name)}
                – ${escapeHTML(room.building)} – ${escapeHTML(room.floor)}
              </option>
            `).join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="reqDate">Date</label>
          <input type="date" id="reqDate" min="${today}" required>
        </div>

        <div class="form-group">
          <label for="reqStart">Start time</label>
          <input type="time" id="reqStart" required>
        </div>

        <div class="form-group">
          <label for="reqEnd">End time</label>
          <input type="time" id="reqEnd" required>
        </div>

        <div class="form-group full-width">
          <label for="reqReason">Reason</label>
          <textarea id="reqReason" required
            placeholder="Why do you need this room?"></textarea>
        </div>

        <div class="form-group full-width">
          <button class="btn primary" type="submit">Send Request →</button>
        </div>

      </form>

      <p id="newRequestMessage" class="error"></p>

    </div>

  `;

  $("#newRequestForm").addEventListener("submit", async event => {

    event.preventDefault();

    const room = rooms.find(r => r.key === $("#reqRoom").value);
    const message = $("#newRequestMessage");

    if (!room) {
      message.textContent = "Please select a room.";
      return;
    }

    const res = await fetch("/api/room-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        to_professor_id: Number($("#reqProfessor").value),
        building: room.building,
        floor: room.floor,
        room_number: room.number,
        room_name: room.name,
        request_date: $("#reqDate").value,
        start_time: $("#reqStart").value,
        end_time: $("#reqEnd").value,
        reason: $("#reqReason").value.trim()
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      message.textContent = err.error || "Could not send the request.";
      return;
    }

    requestTab = "sent";
    renderRequests();

  });
}

function renderHome() {

  if (upcomingClassInterval) {
    clearInterval(upcomingClassInterval);
    upcomingClassInterval = null;
  }

   const scheduleImages = {
    "carlo.rodenas@cvsu.edu": "student_cs.png",
    "neil.buesas@cvsu.edu": "student_it.png",
    "precious.tablatin@cvsu.edu": "prof_cs_1.png",
    "almarie.crisologo@cvsu.edu": "prof_cs_2.png",
    "angelmae.purgatorio@cvsu.edu": "prof_it.png"
};

  const email = (currentUser?.email || "").toLowerCase();
  const scheduleImage = scheduleImages[email];

  const upcomingClass = getUpcomingClass();

const classLocation = upcomingClass
  ? getClassLocation(upcomingClass.room)
  : null;

 content.innerHTML = `

    <div class="home-dashboard">

      <!-- WELCOME -->
      <div class="home-welcome">
        <h1 class="page-title">
          Welcome, ${escapeHTML(currentUser.name)}!
        </h1>

        <p class="page-sub">
          Find your place. Make every class count.
        </p>
      </div>


      <!-- TOP SECTION -->
      <div class="home-top-grid">

        <!-- UPCOMING CLASSES -->
        <section class="home-panel upcoming-panel">

          <div class="home-panel-heading">
            <h2>▦ Upcoming Classes</h2>
          </div>

        ${upcomingClass ? `

  <div class="upcoming-class-card">

    <span class="upcoming-label">
      NEXT CLASS
    </span>

    <h3>
      ${escapeHTML(upcomingClass.subject)}
    </h3>

    <div class="upcoming-class-info">

      <p>
        📅 ${upcomingClass.date.toLocaleDateString(
          "en-US",
          {
            weekday: "long",
            month: "short",
            day: "numeric"
          }
        )}
      </p>

      <p>
        🕒 ${formatClassTime(upcomingClass.start)}
        – ${formatClassTime(upcomingClass.end)}
      </p>

      <p>
        📍 Room ${escapeHTML(upcomingClass.room)}
      </p>

      <p>
        🏫 ${classLocation
          ? escapeHTML(classLocation.buildingName)
          : "Location to be confirmed"}
      </p>

      <p>
        ${classLocation
          ? escapeHTML(classLocation.floorName)
          : ""}
      </p>

    </div>

  </div>

` : `

  <div class="upcoming-placeholder">
    <div class="upcoming-icon">📚</div>
    <h3>No Upcoming Classes</h3>
    <p>
      Your upcoming classes will appear here
      once your schedule is available.
    </p>
  </div>

`}

          <button
            type="button"
            class="home-navigate-btn"
            id="homeNavigateMap">

            ◇ Navigate Map →

          </button>

        </section>


        <!-- CAMPUS MAP -->
        <section class="home-panel campus-panel">

          <div class="home-panel-heading">
            <h2>◇ Campus Map</h2>
          </div>

          <div class="campus-preview">

            <div class="campus-preview-icon">📍</div>

            <h3>Explore the Campus</h3>

            <p>
              Browse buildings, floors, and room locations.
            </p>

          </div>

          <button
            type="button"
            class="home-campus-btn"
            id="homeCampusMap">

            View Campus Map →

          </button>

        </section>

      </div>


      <!-- SCHEDULE -->
      <section class="home-panel home-schedule">

        <div class="home-panel-heading schedule-heading">

          <h2>▦ Schedule</h2>

        </div>
            
${scheduleImage ? `

  <div class="weekly-schedule-wrapper">

    <img
      src="/static/schedules/${scheduleImage}"
      alt="Weekly class schedule"
      class="weekly-schedule-image"
    >

  </div>

` : `

  <div class="schedule-empty">

    <h3>No Schedule Available</h3>

    <p>Your class schedule has not been assigned yet.</p>

  </div>

`}

      </section>

    </div>

  `;


 // NAVIGATE MAP
$("#homeNavigateMap").addEventListener("click", () => {

  if (!upcomingClass) return;

  navigateToClassRoom(upcomingClass.room);

});


  // CAMPUS MAP
  $("#homeCampusMap").addEventListener("click", () => {
    renderPage("map");
  });

  // LIVE UPCOMING CLASS UPDATE
upcomingClassInterval = setInterval(() => {

  if (sessionStorage.getItem("currentPage") !== "home") {
    clearInterval(upcomingClassInterval);
    upcomingClassInterval = null;
    return;
  }

  const latestClass = getUpcomingClass();

  if (
    latestClass?.date.getTime() !==
    upcomingClass?.date.getTime()
  ) {
    renderHome();
  }

}, 1000);

}


/* ==================================================
   CAMPUS MAP MAIN PAGE
================================================== */

function renderMap() {

  sessionStorage.setItem("currentPage", "map");

  const rooms = getAllRooms();

  const available = rooms.filter(
    room => room.status === "available"
  ).length;

  const occupied = rooms.filter(
    room => room.status === "occupied"
  ).length;


  currentBuilding = Math.max(
  0,
  Math.min(currentBuilding, 3)
);

  content.innerHTML = `

    <div class="section-heading">

      <div>

        <h1 class="page-title">Campus Map</h1>

        <p class="page-sub">
          Choose a building and floor to explore the campus.
        </p>

      </div>

    </div>
    ${currentUser.role === "Professor" ? `

<div class="prof-map-stats">

  <div class="prof-stat-card">
    <small>Total Rooms</small>
    <strong>${rooms.length}</strong>
  </div>

  <div class="prof-stat-card">
    <small>Available Rooms</small>
    <strong>${available}</strong>
  </div>

  <div class="prof-stat-card">
    <small>Occupied Rooms</small>
    <strong>${occupied}</strong>
  </div>

</div>

` : ""}

    <div class="map-layout">

      <div class="card building-panel">

        <h3>Buildings</h3>

        <div class="building-list">

          ${[
  { name: "CAMPUS OVERVIEW", index: 3 },
  { name: "NEW BUILDING", index: 1 },
  { name: "OLD BUILDING", index: 0 },
  { name: "CAMPUS GROUNDS", index: 2 }
].map(building => `

  <button

    type="button"

    class="building-option
    ${building.index === currentBuilding ? "active" : ""}"

    data-building="${building.index}"

  >

    ${escapeHTML(building.name)}

  </button>

`).join("")}

        </div>

      </div>

      <div class="card floor-map-panel">

        <div id="buildingDetails"></div>

      </div>

    </div>

  `;

  content.querySelectorAll("[data-building]")
    .forEach(button => {

      button.addEventListener("click", () => {

        currentBuilding = Number(
          button.dataset.building
        );

        currentFloor = 0;

        saveMapSelection();

        renderMap();

      });

    });

  renderBuildingRooms();

}


/* ==================================================
   SAVE SELECTED BUILDING AND FLOOR
================================================== */

function saveMapSelection() {

  sessionStorage.setItem(
    "currentBuilding",
    String(currentBuilding)
  );

  sessionStorage.setItem(
    "currentFloor",
    String(currentFloor)
  );

}


/* ==================================================
   FLOOR SELECTION
================================================== */

function renderBuildingRooms() {

  if (currentBuilding === 3) {

    renderCampusOverview();

    return;

  }

  const building = buildings[currentBuilding];

  currentFloor = Math.max(
    0,
    Math.min(
      currentFloor,
      building.floors.length - 1
    )
  );

  const floor = building.floors[currentFloor];

  const panel = $("#buildingDetails");

const hasBlueprint =
  (currentBuilding === 0 ||
   currentBuilding === 1 ||
   currentBuilding === 2) &&
  currentFloor >= 0 &&
  currentFloor <= 4;
    
  panel.innerHTML = `

    <h2 class="building-title">
      ${escapeHTML(building.name)}
    </h2>

    <div class="floor-tabs">

      ${building.floors.map((item, index) => `

        <button

          type="button"

          class="floor-tab
          ${index === currentFloor ? "active" : ""}"

          data-floor="${index}"

        >

          ${escapeHTML(item.name)}

        </button>

      `).join("")}

    </div>

    <div class="floor-plan-heading">

      <h3>

        ${escapeHTML(floor.name)}

        ${hasBlueprint ? "Plan" : "Rooms"}

      </h3>

     <div class="room-legend">

  <span class="legend-item">
    <i class="legend-dot available-dot"></i>
    Available
  </span>

  <span class="legend-item">
    <i class="legend-dot occupied-dot"></i>
    Occupied
  </span>

<span class="legend-item">
  <i class="legend-dot reserved-dot"></i>
  Reserved
</span>
        
  <span class="legend-item">
    <i class="legend-dot facilities-dot"></i>
    Facilities
  </span>

  <span class="legend-item">
    <i class="legend-dot office-dot"></i>
    Office
  </span>

  <span class="legend-item">
    <i class="legend-dot department-dot"></i>
    Department
  </span>

  <span class="legend-item">
    <i class="legend-dot utilities-dot"></i>
    Utilities
  </span>

</div>

    </div>

${hasBlueprint
  ? (
      currentBuilding === 2
        ? renderCampusGroundsInteractivePlan()
        : currentBuilding === 1
        ? renderNewBuildingBlueprint()
        : currentFloor === 0
        ? renderGroundFloorBlueprint()
        : currentFloor === 1
        ? renderSecondFloorBlueprint()
        : currentFloor === 2
        ? renderThirdFloorBlueprint()
        : currentFloor === 3
        ? renderFourthFloorBlueprint()
        : currentFloor === 4
        ? renderFifthFloorBlueprint()
        : renderDefaultFloor(floor)
    )
  : renderDefaultFloor(floor)
}

  `;


  panel.querySelectorAll("[data-floor]")
    .forEach(button => {

      button.addEventListener("click", () => {

        currentFloor = Number(
          button.dataset.floor
        );

        saveMapSelection();

        renderBuildingRooms();

      });

    });


  panel.querySelectorAll("[data-room]")
    .forEach(button => {

      button.addEventListener("click", () => {

        showRoomDetails(

          button.dataset.room,

          building.name,

          floor.name

        );

      });

    });


  if (hasBlueprint) {

    initializeFloorScroll();

  }

}


/* ==================================================
   BLUEPRINT ROOM COMPONENT

   number = room number
   x      = position from left
   y      = position from top
   width  = room width
   height = room height
   door   = door position
================================================== */

function blueprintRoom(
  number,
  x,
  y,
  width,
  height,
  door = ""
) {

  const room = buildings[currentBuilding]
    .floors[currentFloor].rooms.find(
        item => item.number === number
    );

  if (!room) return "";

  return `

    <button

      type="button"

      class="blueprint-room
      ${room.status}
      ${door ? "door-" + door : ""}"

      data-room="${escapeHTML(room.number)}"

      style="
        left: ${x}px;
        top: ${y}px;
        width: ${width}px;
        height: ${height}px;
      "

      title="${escapeHTML(room.name)}"

      aria-label="${escapeHTML(
        room.number + " " + room.name + " " + room.status
      )}"

    >

      <strong class="blueprint-room-number">

        ${escapeHTML(room.number)}

      </strong>

      <span class="blueprint-room-name">

        ${escapeHTML(room.name)}

      </span>

    </button>

  `;

}


/* ==================================================
   OLD BUILDING - GROUND FLOOR BLUEPRINT
================================================== */

function renderGroundFloorBlueprint() {
  return `
    <div class="floor-plan-scroll" id="floorPlanScroll" tabindex="0">

      <div class="blueprint-canvas">

        <div class="blueprint-outline"></div>
        <div class="blueprint-green-strip"></div>

        <div class="blueprint-hallway">
          <span>HALLWAY</span>
        </div>

        <!-- LEFT SIDE: CANTEEN -->

        ${blueprintRoom("GF01", 20, 125, 140, 210, "right")}
        ${blueprintRoom("GF02", 160, 105, 440, 260)}
        ${blueprintRoom("GF03", 440, 25, 160, 80, "bottom")}

        <div class="canteen-entrance">
          CANTEEN ENTRANCE
          <span>↓</span>
        </div>

        <div class="canteen-wall-one"></div>
        <div class="canteen-wall-two"></div>

        <div class="canteen-table table-one"></div>
        <div class="canteen-table table-two"></div>
        <div class="canteen-table table-three"></div>
        <div class="canteen-table table-four"></div>

        <!-- TOP ROW OFFICES -->

        ${blueprintRoom("GF04", 600, 105, 140, 185, "bottom")}
        ${blueprintRoom("GF05", 740, 105, 130, 185, "bottom")}
        ${blueprintRoom("GF06", 870, 105, 135, 185, "bottom")}
        ${blueprintRoom("GF07", 1005, 105, 145, 185, "bottom")}
        ${blueprintRoom("GF08", 1150, 105, 135, 185, "bottom")}
        ${blueprintRoom("GF09", 1285, 105, 135, 185, "bottom")}
        ${blueprintRoom("GF10", 1420, 105, 160, 185, "bottom")}
        ${blueprintRoom("GF11", 1580, 105, 130, 185, "bottom")}
        ${blueprintRoom("GF12", 1710, 105, 130, 185, "bottom")}

        <!-- RIGHT SIDE OFFICES -->

        ${blueprintRoom("GF13", 1840, 220, 110, 70, "right")}
        ${blueprintRoom("GF14", 1840, 165, 110, 55, "right")}
        ${blueprintRoom("GF15", 1840, 105, 190, 60, "bottom")}
        ${blueprintRoom("GF16", 1950, 165, 400, 125)}
        ${blueprintRoom("GF17", 2030, 105, 240, 60, "bottom")}
        ${blueprintRoom("GF18", 2270, 105, 80, 60)}

        <div class="registrar-counter">
          REGISTRAR &amp; CASHIER COUNTER
        </div>

        <!-- FACULTY COMFORT ROOMS -->

        ${blueprintRoom("GF19", 2350, 105, 105, 185, "bottom")}
        ${blueprintRoom("GF20", 2455, 105, 105, 185, "bottom")}

        <!-- BOTTOM ROW -->

        ${blueprintRoom("GF29", 350, 365, 250, 190, "top")}
        ${blueprintRoom("GF28", 600, 365, 155, 190, "top")}
        ${blueprintRoom("GF27", 755, 365, 180, 190, "top")}
        ${blueprintRoom("GF26", 935, 365, 245, 190, "top")}
        ${blueprintRoom("GF25", 1180, 365, 245, 190, "top")}
        ${blueprintRoom("GF24", 1425, 365, 245, 190, "top")}
        ${blueprintRoom("GF23", 1670, 365, 230, 190, "top")}
        ${blueprintRoom("GF22", 1900, 365, 225, 190, "top")}
        ${blueprintRoom("GF21", 2125, 365, 225, 190, "top")}

        <!-- LEFT STAIRS -->

        <div class="blueprint-stairs left-stairs">
          <div class="stair-lines"></div>
          <span>STAIRS</span>
        </div>

        <!-- PRINTING SHOP -->

        <div class="blueprint-printing-shop">
          <strong>Printing</strong>
          <span>/ Xerox Shop</span>
        </div>

        <!-- PARKING -->

        <div class="blueprint-parking">
          PARKING
        </div>

        <!-- CANTEEN EXIT -->

        <div class="canteen-exit">
          ← EXIT
        </div>

        <!-- RIGHT STAIRS -->

        <div class="blueprint-stairs right-stairs">
          <div class="stair-lines"></div>
          <span>STAIRS</span>
        </div>

        <!-- RIGHT ENTRANCE -->

        <div class="blueprint-right-entrance">
          <span>→</span>
          <strong>ENTRANCE</strong>
        </div>

      </div>
    </div>

    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button type="button"
        class="floor-scroll-button"
        id="floorScrollLeft">
        ◀
      </button>

      <input type="range"
        id="floorScrollRange"
        min="0"
        max="1000"
        value="0">

      <button type="button"
        class="floor-scroll-button"
        id="floorScrollRight">
        ▶
      </button>

    </div>

    <div class="floor-plan-note">
      <span>ⓘ</span>
      <span>
        Scroll left or right to explore the entire floor plan.
        <strong>Click a room to see its details.</strong>
      </span>
    </div>
  `;
}

/* ==================================================
   DEFAULT ROOM GRID FOR OTHER FLOORS
================================================== */
function renderCampusGroundsInteractivePlan() {

  const rooms = buildings[2].floors[0].rooms;

  return `

    <div class="floor-plan-scroll"
         tabindex="0"
         aria-label="Campus grounds map">

      <div class="cg-plan">

        <!-- ROOM ROW -->

        <div class="cg-room-row">

          ${rooms.map(room => `

            <button
              type="button"
              class="blueprint-room ${room.status}"
              data-room="${escapeHTML(room.number)}"
              aria-label="${escapeHTML(
                room.name + ' ' + room.status
              )}">

              <strong>
                ${escapeHTML(room.name)}
              </strong>

            </button>

          `).join("")}

        </div>

        <!-- HALLWAY -->

        <div class="cg-hallway">
          HALLWAY
        </div>

        <!-- OPEN AREAS -->

        <div class="cg-open-areas">

          <div class="cg-garden">
            Garden
          </div>

          <div class="cg-stage">
            Stage
          </div>

          <div class="cg-court">
            Court
          </div>

        </div>

        <!-- PARKING -->

        <div class="cg-parking">
          Parking
        </div>

      </div>

    </div>

    <div class="floor-plan-note">

      <span>ⓘ</span>

      <span>
        Scroll horizontally to explore the campus.
        <strong>Click a room to see its details.</strong>
      </span>

    </div>

  `;

}

function renderDefaultFloor(floor) {

  return `

    <div class="floor-section">

      <div class="room-grid">

        ${floor.rooms.map(room => `

          <button

            type="button"

            class="room-tile ${room.status}"

            data-room="${escapeHTML(room.number)}"

          >

            <strong>

              ${escapeHTML(room.number)}

            </strong>

            <small>

              ${escapeHTML(room.name)}

            </small>

            <small>

              ${capitalize(room.status)}

            </small>

          </button>

        `).join("")}

      </div>

    </div>

  `;

}


/* ==================================================
   HORIZONTAL SCROLL FUNCTION
================================================== */

let floorResizeObserver = null;

function initializeFloorScroll() {

  const scrollArea = $("#floorPlanScroll");

  const scrollRange = $("#floorScrollRange");

  const leftButton = $("#floorScrollLeft");

  const rightButton = $("#floorScrollRight");

  if (
    !scrollArea ||
    !scrollRange ||
    !leftButton ||
    !rightButton
  ) return;


  function updateScrollbar() {

    const maxScroll =
      scrollArea.scrollWidth -
      scrollArea.clientWidth;

    scrollRange.value = maxScroll > 0

      ? (scrollArea.scrollLeft / maxScroll) * 1000

      : 0;

    scrollRange.disabled = maxScroll <= 0;

    leftButton.disabled =
      scrollArea.scrollLeft <= 0;

    rightButton.disabled =
      scrollArea.scrollLeft >= maxScroll - 1;

  }


  leftButton.addEventListener("click", () => {

    scrollArea.scrollBy({

      left: -400,

      behavior: "smooth"

    });

  });


  rightButton.addEventListener("click", () => {

    scrollArea.scrollBy({

      left: 400,

      behavior: "smooth"

    });

  });


  scrollRange.addEventListener("input", () => {

    const maxScroll =
      scrollArea.scrollWidth -
      scrollArea.clientWidth;

    scrollArea.scrollLeft =

      (Number(scrollRange.value) / 1000) *

      maxScroll;

  });


  scrollArea.addEventListener(
    "scroll",
    updateScrollbar
  );


  if (floorResizeObserver) {

    floorResizeObserver.disconnect();

  }


  if (typeof ResizeObserver !== "undefined") {

    floorResizeObserver = new ResizeObserver(
      updateScrollbar
    );

    floorResizeObserver.observe(scrollArea);

  }


  updateScrollbar();

}


/* ==================================================
   ROOM DETAILS POPUP
================================================== */

function showRoomDetails(
  roomNumber,
  buildingName,
  floorName
) {

  const room = getAllRooms().find(item =>

    item.number === roomNumber &&

    (!buildingName || item.building === buildingName) &&

    (!floorName || item.floor === floorName)

  );

  if (!room) return;


const live = liveRoomStatuses.get(
  roomKey(room.building, room.floor, room.number)
);

const ownsClass =
  currentUser?.role === "Professor" &&
  live?.schedule_id &&
  live?.professor_email === currentUser.email;

const canToggle =
  currentUser?.role === "Professor" &&
  !live?.schedule_id &&
  isClassroom(room.building, room.status);

  modalBody.innerHTML = `

    <h2 id="modalTitle">Room Details</h2>

    <div class="room-popup-heading">

      <div>

        <h1>${escapeHTML(room.number)}</h1>

        <p>${escapeHTML(room.name)}</p>

      </div>

      <span class="map-status ${room.status}">

        ${capitalize(room.status)}

      </span>

    </div>

    <div class="detail-line">
      <strong>Room Number:</strong>
      ${escapeHTML(room.number)}
    </div>

    <div class="detail-line">
      <strong>Room Name:</strong>
      ${escapeHTML(room.name)}
    </div>

    <div class="detail-line">
      <strong>Building:</strong>
      ${escapeHTML(room.building)}
    </div>

    <div class="detail-line">
      <strong>Floor:</strong>
      ${escapeHTML(room.floor)}
    </div>

    <div class="detail-line">
      <strong>Status:</strong>
      ${capitalize(room.status)}
    </div>

    <p class="muted">
      This is the room information.
      Confirm actual room availability with campus personnel.
    </p>

    ${canToggle ? `
      ${live?.subject ? `

  <div class="detail-line">
    <strong>Subject:</strong>
    ${escapeHTML(live.subject)}
  </div>

  <div class="detail-line">
    <strong>Professor:</strong>
    ${escapeHTML(live.professor_email)}
  </div>

  <div class="detail-line">
    <strong>Class Time:</strong>
    ${formatClassTime(live.start_time)}
    –
    ${formatClassTime(live.end_time)}
  </div>

` : ""}

${ownsClass ? `

  <div class="class-session-actions">

    ${room.status === "reserved" ? `

      <button class="btn primary full"
        id="startClassBtn">
        Start Class
      </button>

      <button class="btn light full"
        id="cancelClassBtn">
        Cancel Class
      </button>

    ` : ""}

    ${room.status === "occupied" ? `

      <button class="btn primary full"
        id="endClassBtn">
        End Class
      </button>

    ` : ""}

    <p class="error" id="classSessionError"></p>

  </div>

` : ""}

      <button class="btn primary full" id="roomToggle">
        ${room.status === "occupied"
          ? "Mark as Available"
          : "Mark as Occupied"}
      </button>
      <p id="roomToggleError" class="error"></p>
    ` : ""}

    <button class="btn light full" id="roomClose">
      Close
    </button>

  `;

  openModal();

  $("#roomToggle")?.addEventListener("click", () => toggleRoom(room));

  $("#roomClose").addEventListener(
    "click",
    closeModal
  );

}


/* ==================================================
   PROFESSOR PORTAL
================================================== */

function renderProfessor() {

  if (currentUser?.role !== "Professor") return;

  const myRequests = roomRequests.filter(

    request => request.professor === currentUser.name

  );

  const pending = myRequests.filter(

    request => request.status === "Pending"

  ).length;


  content.innerHTML = `

    <div class="section-heading">
      <div>
        <h1 class="page-title">Professor Portal</h1>
        <p class="page-sub">
          Manage assigned room access and submit
          room-change requests.
        </p>
      </div>
    </div>

    <div class="grid-cards">
      <div class="stat-card">
        <small>Rooms list</small>
        <strong>${countRooms()}</strong>
      </div>

      <div class="stat-card">
        <small>Your requests</small>
        <strong>${myRequests.length}</strong>
      </div>

      <div class="stat-card">
        <small>Pending requests</small>
        <strong>${pending}</strong>
      </div>
    </div>

    <div class="portal-tabs">
      <button
        class="portal-tab
        ${professorTab === "rooms" ? "active" : ""}"
        data-tab="rooms"
      >
        Room Access
      </button>
    </div>

    <div id="professorPanel"></div>

  `;


  content.querySelectorAll("[data-tab]")
    .forEach(button => {

      button.addEventListener("click", () => {

        professorTab = button.dataset.tab;

        renderProfessor();

      });

    });


  if (professorTab === "rooms") {
    renderProfessorRooms();
  }

}


/* ==================================================
   PROFESSOR ROOM ACCESS
================================================== */

function renderProfessorRooms() {

  const panel = $("#professorPanel");

  const filters = ["All", "OLD BUILDING", "NEW BUILDING", "CAMPUS GROUNDS"];

  const rooms = getAllRooms().filter(room =>
    roomFilter === "All" || room.building === roomFilter
  );


  panel.innerHTML = `

    <div class="notice">

      Room access shown here is demonstration
      information. Actual room authority must
      be assigned by an authorized campus
      administrator.

    </div>

    <div class="portal-tabs">
      ${filters.map(name => `
        <button type="button"
          class="portal-tab ${roomFilter === name ? "active" : ""}"
          data-filter="${name}">
          ${name}
        </button>
      `).join("")}
    </div>

    <div class="card">

      <div class="card-head">

        <h3>Room Access / Authority (${rooms.length})</h3>

        <span class="status-pill status-approved">

          Professor View

        </span>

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

  panel.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      roomFilter = button.dataset.filter;
      renderProfessorRooms();
    });
  });

}

/* ==================================================
   MY SCHEDULE
================================================== */
 
function renderSchedule() {

const scheduleImages = {
  "carlo.rodenas@cvsu.edu": "student_cs.png",
  "neil.buesas@cvsu.edu": "student_it.png",
  "precious.tablatin@cvsu.edu": "prof_cs_1.png",
  "almarie.crisologo@cvsu.edu": "prof_cs_2.png",
  "angelmae.purgatorio@cvsu.edu": "prof_it.png"
};


  const email = (currentUser?.email || "").toLowerCase();

  const scheduleImage = scheduleImages[email];

  content.innerHTML = `

    <h1 class="page-title">My Schedule</h1>

    <p class="page-sub">
      Your weekly class schedule.
    </p>

    <div class="card">

      ${scheduleImage ? `

        <div class="weekly-schedule-wrapper">

          <img
            src="/static/schedules/${scheduleImage}"
            alt="Weekly class schedule"
            class="weekly-schedule-image"
          >

        </div>

      ` : `

        <div class="notice">
          Your class schedule is empty
        </div>

        <div class="empty-state">
          Your class schedule will appear here once
          schedule data is added.
        </div>

      `}

    </div>

  `;

}


/* ==================================================
   HELP AND SUPPORT
================================================== */

function renderHelp() {

  content.innerHTML = `

    <h1 class="page-title">Help & Support</h1>

    <p class="page-sub">

      Information about using the Campus Room Locator.

    </p>

    <div class="card">

      <h3>How to use the system</h3>

      <p>

        <strong>1.</strong>

        Sign in using your assigned account.

      </p>

      <p>

        <strong>2.</strong>

        Open Campus Map to browse buildings and rooms.

      </p>

      <p>

        <strong>3.</strong>

        Select your preferred building and floor.

      </p>

      <p>

        <strong>4.</strong>

        Scroll left or right to explore the floor plan.

      </p>

      <p>

        <strong>5.</strong>

        Click a room to view its details.

      </p>

      <p>

        <strong>6.</strong>

        Professors can open Professor Portal to view
        room information and submit room-change requests.

      </p>

      <p class="muted">

        For actual room assignments and approvals,
        contact authorized campus personnel.

      </p>

    </div>

  `;

}


/* ==================================================
   MY PROFILE
================================================== */

function renderProfile() {

  if (!currentUser) return;

  content.innerHTML = `

    <h1 class="page-title">My Profile</h1>

    <p class="page-sub">

      Your account information.

    </p>

    <div class="card">

      <div class="profile-photo">

        ${escapeHTML(currentUser.name.charAt(0))}

      </div>

      <div class="detail-line">

        <strong>Name:</strong>

        ${escapeHTML(currentUser.name)}

      </div>

      <div class="detail-line">

        <strong>Email:</strong>

        ${escapeHTML(currentUser.email)}

      </div>

      <div class="detail-line">

        <strong>Role:</strong>

        ${escapeHTML(currentUser.role)}

      </div>

    </div>

  `;

}


/* ==================================================
   PROFILE MENU
================================================== */

$("#profileBtn")?.addEventListener("click", () => {

  $("#profileMenu").classList.toggle("hidden");

});

if ($("#viewProfile")) {

  $("#viewProfile").addEventListener("click", () => {

    $("#profileMenu").classList.add("hidden");

    renderPage("profile");

  });

}

if ($("#profileLink")) {

  $("#profileLink").addEventListener("click", () => {

    $("#profileMenu").classList.add("hidden");

    renderPage("profile");

  });

}


/* ==================================================
   HAMBURGER MENU
================================================== */

const sidebar = $("#sidebar");

const scrim = $("#scrim");

const menuBtn = $("#menuBtn");


menuBtn?.addEventListener("click", () => {

  if (window.innerWidth <= 850) {

    sidebar.classList.remove("closed");

    app.classList.remove("sidebar-closed");

    sidebar.classList.toggle("open");

    scrim.classList.toggle(

      "hidden",

      !sidebar.classList.contains("open")

    );

  } else {

    sidebar.classList.toggle("closed");

    app.classList.toggle(

      "sidebar-closed",

      sidebar.classList.contains("closed")

    );

  }

});


scrim?.addEventListener("click", () => {

  sidebar.classList.remove("open");

  scrim.classList.add("hidden");

});


/* ==================================================
   LOGOUT
================================================== */

$("#logoutBtn")?.addEventListener("click", () => {

  sessionStorage.clear();

  if (clockInterval) {

    clearInterval(clockInterval);

    clockInterval = null;

  }

  window.location.href = "/logout";

});


/* ==================================================
   GET ALL ROOMS
================================================== */

function getAllRooms() {

  const result = [];

  buildings.forEach((building, buildingIndex) => {

    building.floors.forEach((floor, floorIndex) => {

      floor.rooms.forEach((room, roomIndex) => {

        result.push({

          ...room,

          key: `${buildingIndex}-${floorIndex}-${roomIndex}`,

          building: building.name,

          floor: floor.name

        });

      });

    });

  });

  return result;

}

/* ==================================================
   ROOM AVAILABILITY (TOGGLE)
================================================== */

function isClassroom(buildingName, status) {
  return buildingName !== "CAMPUS GROUNDS" &&
    (
      status === "available" ||
      status === "occupied" ||
      status === "reserved"
    );
}
function roomKey(building, floor, number) {
  return `${building}|${floor}|${number}`;
}

let liveRoomStatuses = new Map();
let roomStatusLoading = false;

async function loadRoomStatuses() {

  if (roomStatusLoading) return false;

  roomStatusLoading = true;

  try {

    const res = await fetch("/api/room-status", {
      cache: "no-store"
    });

    if (!res.ok) return false;

    const rows = await res.json();

    liveRoomStatuses = new Map();

    rows.forEach(room => {

      const key = roomKey(
        room.building,
        room.floor,
        room.room_number
      );

      liveRoomStatuses.set(key, room);

    });

    buildings.forEach(building => {

      building.floors.forEach(floor => {

        floor.rooms.forEach(room => {

          const key = roomKey(
            building.name,
            floor.name,
            room.number
          );

         const canTrack =
  isClassroom(building.name, room.status) ||
  ["CL4", "CL5", "107"].includes(room.number) ||
  (
    building.name === "CAMPUS GROUNDS" &&
    /^10[1-7]$/.test(room.number)
  );

          if (!canTrack) return;

          const live = liveRoomStatuses.get(key);

          room.status = live?.status || "available";

        });

      });

    });

    return true;

  } catch (error) {

    console.error("Room status update failed:", error);
    return false;

  } finally {

    roomStatusLoading = false;

  }

}

async function toggleRoom(room) {

  const makeOccupied = room.status !== "occupied";
  const button = $("#roomToggle");
  const error = $("#roomToggleError");

  button.disabled = true;
  error.textContent = "";

  try {
    const res = await fetch("/api/room-status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        building: room.building,
        floor: room.floor,
        room_number: room.number,
        occupied: makeOccupied
      })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      error.textContent = err.error || "Could not update this room.";
      button.disabled = false;
      return;
    }
  } catch {
    error.textContent = "Could not reach the server.";
    button.disabled = false;
    return;
  }

  const target = buildings
    .find(b => b.name === room.building)
    ?.floors.find(f => f.name === room.floor)
    ?.rooms.find(r => r.number === room.number);

  if (target) {
  target.status = makeOccupied ? "occupied" : "available";
}

await loadRoomStatuses();

  closeModal();

  const scrollLeft = $("#floorPlanScroll")?.scrollLeft || 0;
  renderMap();
  const area = $("#floorPlanScroll");
  if (area) area.scrollLeft = scrollLeft;
}


/* ==================================================
   UTILITIES
================================================== */

function countRooms() {

  return getAllRooms().length;

}


function capitalize(value) {

  const text = String(value || "");

  return text.charAt(0).toUpperCase() + text.slice(1);

}


function statusClass(status) {

  return `status-${String(status).toLowerCase()}`;

}


function setActiveNav(page) {

  document.querySelectorAll(".nav").forEach(nav => {

    nav.classList.toggle(

      "active",

      nav.dataset.page === page

    );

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


/* ==================================================
   LIVE CLOCK AND DATE
================================================== */

function startClock() {

  if (clockInterval) {

    clearInterval(clockInterval);

  }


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

  clockInterval = setInterval(update, 1000);

}


/* ==================================================
   RESTORE LOGIN SESSION

   Keeps the user logged in after refreshing.
   Also restores the selected page, building,
   and floor.
================================================== */

async function restoreSession() {

  // LOGIN PAGE (index.html)

  if ($("#loginForm")) {

    sessionStorage.clear();

    $("#loginButton").disabled = true;

    showTerms();

    return;

  }


  // STUDENT / PROFESSOR PAGES - the user comes from Flask

  if (!window.CURRENT_USER) return;

  currentUser = window.CURRENT_USER;

  termsAccepted = true;


  currentBuilding = Number(

    sessionStorage.getItem("currentBuilding") || 0

  );

  currentFloor = Number(

    sessionStorage.getItem("currentFloor") || 0

  );

  if (!Number.isInteger(currentBuilding)) {

    currentBuilding = 0;

  }

  if (!Number.isInteger(currentFloor)) {

    currentFloor = 0;

  }


  const savedRequests = sessionStorage.getItem(
    "roomRequests"
  );

  if (savedRequests) {

    try {

      const parsedRequests = JSON.parse(savedRequests);

      if (Array.isArray(parsedRequests)) {

        roomRequests = parsedRequests;

      }

    } catch (error) {

      sessionStorage.removeItem("roomRequests");

    }

  }


  showApplication();


  const savedPage =
  currentUser.role === "Registrar"
    ? "registrar"
    : "home";
    await loadRoomStatuses();

    renderPage(savedPage);

}


/* ==================================================
   INITIALIZE SYSTEM
================================================== */

if (document.readyState === "loading") {

  document.addEventListener(

    "DOMContentLoaded",

    restoreSession

  );

} else {

  restoreSession();

}

/* ==================================================
   OLD BUILDING - SECOND FLOOR BLUEPRINT
================================================== */

function renderSecondFloorBlueprint() {

  return `

    <div class="floor-plan-scroll"
         id="floorPlanScroll"
         tabindex="0">

      <div class="blueprint-canvas second-floor-canvas">

        <!-- BUILDING OUTLINE -->

        <div class="blueprint-outline"></div>

        <!-- CENTRAL HALLWAY -->

        <div class="blueprint-hallway">
          <span>HALLWAY</span>
        </div>

        <!-- TOP LEFT COMFORT ROOMS -->

        ${blueprintRoom("01", 20, 40, 85, 185, "bottom")}

        ${blueprintRoom("02", 105, 40, 85, 185, "bottom")}

        <!-- CAMPUS LIBRARY -->

        ${blueprintRoom("03", 190, 40, 460, 185, "bottom")}

        <!-- TOP ROW CLASSROOMS -->

        ${blueprintRoom("207", 650, 40, 230, 185, "bottom")}

        ${blueprintRoom("205", 880, 40, 230, 185, "bottom")}

        ${blueprintRoom("203", 1110, 40, 230, 185, "bottom")}

        <!-- AUDITORIUM -->

        ${blueprintRoom("07", 1340, 40, 660, 185, "bottom")}

        <!-- TOP RIGHT UTILITY ROOMS -->

        ${blueprintRoom("08", 2000, 40, 85, 185, "bottom")}

        ${blueprintRoom("09", 2085, 40, 85, 185, "bottom")}

        <!-- BOTTOM ROW: LEFT TO RIGHT -->

        ${blueprintRoom("210", 150, 300, 240, 190, "top")}

        ${blueprintRoom("209", 390, 300, 240, 190, "top")}

        ${blueprintRoom("208", 630, 300, 240, 190, "top")}

        ${blueprintRoom("206", 870, 300, 240, 190, "top")}

        ${blueprintRoom("204", 1110, 300, 240, 190, "top")}

        ${blueprintRoom("202", 1350, 300, 230, 190, "top")}

        ${blueprintRoom("201", 1580, 300, 230, 190, "top")}

        ${blueprintRoom("10", 1810, 300, 230, 190, "top")}

        <!-- LEFT STAIR LANDING -->

        <div class="second-floor-landing landing-left"></div>

        <!-- RIGHT STAIR LANDING -->

        <div class="second-floor-landing landing-right"></div>

        <!-- LEFT STAIRS -->

        <div class="blueprint-stairs second-left-stairs">

          <div class="stair-lines">
            <div class="stair-divider"></div>
          </div>

          <span>STAIRS</span>

        </div>

        <!-- RIGHT STAIRS -->

        <div class="blueprint-stairs second-right-stairs">

          <div class="stair-lines">
            <div class="stair-divider"></div>
          </div>

          <span>STAIRS</span>

        </div>

      </div>

    </div>

    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollLeft">
        ◀
      </button>

      <input type="range"
             id="floorScrollRange"
             min="0"
             max="1000"
             value="0">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollRight">
        ▶
      </button>

    </div>

    <div class="floor-plan-note">

      <span>ⓘ</span>

      <span>
        Scroll left or right to explore the entire floor plan.
      </span>

    </div>

  `;

}

/* ==================================================
   OLD BUILDING - THIRD FLOOR BLUEPRINT
================================================== */

function renderThirdFloorBlueprint() {

  return `

    <div class="floor-plan-scroll"
         id="floorPlanScroll"
         tabindex="0">

      <div class="blueprint-canvas second-floor-canvas third-floor-canvas">

        <!-- BUILDING OUTLINE -->

        <div class="blueprint-outline"></div>


        <!-- CENTRAL HALLWAY -->

        <div class="blueprint-hallway">
          <span>HALLWAY</span>
        </div>


        <!-- TOP LEFT COMFORT ROOMS -->

        ${blueprintRoom("01", 20, 40, 65, 185, "bottom")}

        ${blueprintRoom("02", 85, 40, 65, 185, "bottom")}


        <!-- TOP ROW CLASSROOMS -->

        ${blueprintRoom("311", 150, 40, 236, 185, "bottom")}

        ${blueprintRoom("310", 386, 40, 236, 185, "bottom")}

        ${blueprintRoom("308", 622, 40, 236, 185, "bottom")}

        ${blueprintRoom("306", 858, 40, 236, 185, "bottom")}

        ${blueprintRoom("304", 1094, 40, 236, 185, "bottom")}

        ${blueprintRoom("302", 1330, 40, 236, 185, "bottom")}


        <!-- COMPUTER LABORATORIES 3 AND 2 -->

        ${blueprintRoom("ROOM 3", 1566, 40, 237, 185, "bottom")}

        ${blueprintRoom("ROOM 2", 1803, 40, 237, 185, "bottom")}


        <!-- TOP RIGHT COMFORT ROOMS -->

        ${blueprintRoom("11", 2040, 40, 65, 185, "bottom")}

        ${blueprintRoom("12", 2105, 40, 65, 185, "bottom")}


        <!-- BOTTOM LEFT MULTIMEDIA ROOM -->

        ${blueprintRoom("20", 150, 300, 472, 190, "top")}


        <!-- CONTROL ROOM -->

        ${blueprintRoom("18", 622, 300, 236, 65, "left")}


        <!-- SERVICE AREA -->

        ${blueprintRoom("19", 622, 365, 236, 125, "left")}


        <!-- BOTTOM ROW CLASSROOMS -->

        ${blueprintRoom("307", 858, 300, 236, 190, "top")}

        ${blueprintRoom("305", 1094, 300, 236, 190, "top")}

        ${blueprintRoom("303", 1330, 300, 236, 190, "top")}

        ${blueprintRoom("301", 1566, 300, 237, 190, "top")}


        <!-- COMPUTER LABORATORY 1 -->

        ${blueprintRoom("ROOM 1", 1803, 300, 237, 190, "top")}


        <!-- LEFT STAIR LANDING -->

        <div class="second-floor-landing landing-left"></div>


        <!-- RIGHT STAIR LANDING -->

        <div class="second-floor-landing landing-right"></div>


        <!-- LEFT STAIRS -->

        <div class="blueprint-stairs second-left-stairs">

          <div class="stair-lines">
            <div class="stair-divider"></div>
          </div>

          <span>STAIRS</span>

        </div>


        <!-- RIGHT STAIRS -->

        <div class="blueprint-stairs second-right-stairs">

          <div class="stair-lines">
            <div class="stair-divider"></div>
          </div>

          <span>STAIRS</span>

        </div>

      </div>

    </div>


    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollLeft">
        ◀
      </button>

      <input type="range"
             id="floorScrollRange"
             min="0"
             max="1000"
             value="0">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollRight">
        ▶
      </button>

    </div>


    <!-- FLOOR PLAN NOTE -->

    <div class="floor-plan-note">

      <span>ⓘ</span>

      <span>
        Scroll left or right to explore the entire floor plan.
        <strong>Click a room to see its details.</strong>
      </span>

    </div>

  `;

}
/* ==================================================
   OLD BUILDING - FOURTH FLOOR BLUEPRINT
================================================== */

function renderFourthFloorBlueprint() {

  const floor = buildings[currentBuilding].floors[currentFloor];

  function room(number, x, y, width, height, door) {

    const item = floor.rooms.find(
      r => r.number === number
    );

    if (!item) return "";

    const isUtility = item.status === "utility";

    const isFitnessRoom =
      number === "4FR01" ||
      number === "4FR02";

    return `
      <button
        type="button"
        class="blueprint-room ${item.status} door-${door}"
        data-room="${item.number}"
        title="${item.name}"
        style="
          left: ${x}px;
          top: ${y}px;
          width: ${width}px;
          height: ${height}px;
        "
      >

        ${isUtility ? `

          <strong class="blueprint-room-number">
            ${item.name}
          </strong>

          ${isFitnessRoom ? `
            <span class="blueprint-room-name">
              Gym Equipment
            </span>
          ` : ""}

        ` : `

          <strong class="blueprint-room-number">
            ${item.number}
          </strong>

          ${Number(number) <= 406 ? `
            <span class="blueprint-room-name">
              RM EDUC
            </span>
          ` : ""}

        `}

      </button>
    `;
  }

  return `

    <div class="floor-plan-scroll"
         id="floorPlanScroll"
         tabindex="0">

      <div class="blueprint-canvas fourth-floor-canvas">

        <!-- BUILDING OUTLINE -->

        <div class="fourth-floor-outline"></div>


        <!-- HALLWAY -->

        <div class="fourth-floor-hallway">
          <span>HALLWAY</span>
        </div>


        <!-- TOP ROW: COMFORT ROOMS -->

        ${room("4CR01", 20, 30, 90, 185, "bottom")}
        ${room("4CR02", 110, 30, 90, 185, "bottom")}


        <!-- TOP FITNESS ROOM -->

        ${room("4FR01", 200, 30, 180, 185, "bottom")}


        <!-- TOP ROW CLASSROOMS -->

        ${room("413", 380, 30, 180, 185, "bottom")}
        ${room("411", 560, 30, 180, 185, "bottom")}
        ${room("409", 740, 30, 180, 185, "bottom")}
        ${room("407", 920, 30, 180, 185, "bottom")}

        ${room("406", 1100, 30, 180, 185, "bottom")}
        ${room("404", 1280, 30, 180, 185, "bottom")}
        ${room("402", 1460, 30, 180, 185, "bottom")}


        <!-- STOCK ROOM -->

        ${room("4ST01", 1640, 30, 180, 185, "bottom")}


        <!-- LEFT STAIRS -->

        <div class="fourth-floor-stairs"
             style="
               left:20px;
               top:360px;
               width:180px;
               height:125px;
             ">

          <div class="fourth-stair-lines"></div>

          <span>STAIRS</span>

        </div>


        <!-- BOTTOM FITNESS ROOM -->

        ${room("4FR02", 200, 300, 180, 185, "top")}


        <!-- BOTTOM ROW CLASSROOMS -->

        ${room("414", 380, 300, 180, 185, "top")}
        ${room("412", 560, 300, 180, 185, "top")}
        ${room("410", 740, 300, 180, 185, "top")}
        ${room("408", 920, 300, 180, 185, "top")}

        ${room("405", 1100, 300, 180, 185, "top")}
        ${room("403", 1280, 300, 180, 185, "top")}
        ${room("401", 1460, 300, 180, 185, "top")}


        <!-- RIGHT STAIRS -->

  <div class="fourth-floor-stairs"
      style="
        left:1640px;
        top:360px;
        width:180px;
        height:125px;
      ">

          <div class="fourth-stair-lines"></div>

          <span>STAIRS</span>

        </div>

      </div>

    </div>


    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button
        type="button"
        class="floor-scroll-button"
        id="floorScrollLeft">
        ◀
      </button>

      <input
        type="range"
        id="floorScrollRange"
        min="0"
        max="1000"
        value="0">

      <button
        type="button"
        class="floor-scroll-button"
        id="floorScrollRight">
        ▶
      </button>

    </div>


    <!-- FLOOR PLAN NOTE -->

    <div class="floor-plan-note">

      <span>
        Scroll left or right to explore the entire floor plan.
        <strong>Click a room to see its details.</strong>
      </span>

    </div>

  `;
}

/* ==================================================
   OLD BUILDING - FIFTH FLOOR BLUEPRINT
================================================== */

function renderFifthFloorBlueprint() {

  return `

    <div class="floor-plan-scroll"
         id="floorPlanScroll"
         tabindex="0">

      <div class="blueprint-canvas fifth-floor-canvas">

        <!-- EXTERIOR TERRACE -->

        <div class="fifth-floor-terrace">

          <span>TERRACE</span>

        </div>


        <!-- MAIN GYMNASIUM -->

        <button
          type="button"
          class="fifth-floor-gymnasium"
          data-room="501"
          title="Gymnasium"
        >

          <strong>GYMNASIUM</strong>

        </button>


        <!-- TERRACE ENTRANCE DOOR -->

        <div class="fifth-terrace-door">

          <div class="fifth-door-swing"></div>

        </div>


        <!-- LEFT STAIRS -->

        <div class="fifth-floor-stairs"
             style="
               left: 120px;
               top: 380px;
               width: 180px;
               height: 140px;
             ">

          <div class="fifth-stair-lines"></div>

          <span>STAIRS</span>

        </div>


        <!-- RIGHT STAIRS -->

        <div class="fifth-floor-stairs"
             style="
               left: 1640px;
               top: 380px;
               width: 180px;
               height: 140px;
             ">

          <div class="fifth-stair-lines"></div>

          <span>STAIRS</span>

        </div>


        <!-- BOYS CR -->

        <div class="fifth-floor-utility"
             style="
               left: 1640px;
               top: 40px;
               width: 90px;
               height: 140px;
             ">

          <strong>CR</strong>

          <span>BOYS</span>

        </div>


        <!-- GIRLS CR -->

        <div class="fifth-floor-utility"
             style="
               left: 1730px;
               top: 40px;
               width: 90px;
               height: 140px;
             ">

          <strong>CR</strong>

          <span>GIRLS</span>

        </div>

      </div>

    </div>


    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button
        type="button"
        class="floor-scroll-button"
        id="floorScrollLeft"
      >
        ◀
      </button>

      <input
        type="range"
        id="floorScrollRange"
        min="0"
        max="1000"
        value="0"
      >

      <button
        type="button"
        class="floor-scroll-button"
        id="floorScrollRight"
      >
        ▶
      </button>

    </div>


    <!-- FLOOR PLAN NOTE -->

    <div class="floor-plan-note">

      <span>ⓘ</span>

      <span>
        Scroll left or right to explore the entire floor plan.
        <strong>Click the gymnasium to see its details.</strong>
      </span>

    </div>

  `;

}


/* ==================================================
   NEW BUILDING - ALL FLOOR BLUEPRINTS
================================================== */

function renderNewBuildingBlueprint() {

  const floor = buildings[currentBuilding]
    .floors[currentFloor];

  /* POSITION HELPER */

  function position(x, y, w, h) {
    return `
      left: ${x}px;
      top: ${y}px;
      width: ${w}px;
      height: ${h}px;
    `;
  }

  /* ROOM COMPONENT */

  function room(label, x, y, w, h, door = "", type = "") {

    const plainName = label
      .replace(/<[^>]*>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();

    const normalize = value => String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    const item = floor.rooms.find(r =>
      normalize(r.name) === normalize(plainName) ||
      normalize(r.number) === normalize(plainName) ||
      normalize("Room " + r.number) === normalize(plainName)
    );

    const tag = item ? "button" : "div";

    return `
      <${tag}
        class="nb-room
          ${type}
          ${item ? item.status : ""}
          ${door ? "nb-door-" + door : ""}"
        ${item
          ? `type="button"
             data-room="${escapeHTML(item.number)}"`
          : ""}
        style="${position(x, y, w, h)}"
        title="${escapeHTML(plainName)}"
      >
        <span class="nb-room-label">
          ${label}
        </span>
      </${tag}>
    `;
  }

  /* OPEN AREA COMPONENT */

  function area(label, x, y, w, h, type = "") {
    return `
      <div class="nb-area ${type}"
           style="${position(x, y, w, h)}">
        <span>${label}</span>
      </div>
    `;
  }

  /* COMMON LEFT SIDE */

  function leftSide() {
    return `

      ${room(
        "Elevator",
        20, 20, 180, 120,
        "right-center", "nb-utility"
      )}

      ${room(
        "CR",
        20, 140, 130, 100,
        "right-center", "nb-utility"
      )}

      ${currentFloor === 1 || currentFloor === 2
  ? `
    <div class="nb-solid-wall"
         style="${position(200, 340, 60, 140)}">
    </div>
  `
  : ""
}

      <div class="nb-stairs"
           style="${position(20, 340, 180, 140)}">

        <div class="nb-stair-lines"></div>

        <span>STAIRS</span>

      </div>

    `;
  }

  /* FIRE EXIT */

  function fireExit() {
    return `
      <div class="nb-fire-exit"
           style="${position(1120, 155, 55, 190)}">
        <span>FIRE EXIT</span>
      </div>
    `;
  }

  let layout = "";

  /* ==================================================
     GROUND FLOOR
  ================================================== */

  if (currentFloor === 0) {

    layout = `

      ${leftSide()}

      ${area(
        "PARKING LOT",
        220, 20, 900, 460,
        "nb-parking"
      )}

    `;
  }

  /* ==================================================
     SECOND FLOOR
  ================================================== */

  else if (currentFloor === 1) {

    layout = `

      ${leftSide()}

      ${area(
        "HALLWAY",
        200, 20, 750, 210,
        "nb-hallway"
      )}

      <!-- UPPER RIGHT CR -->

      ${room(
        "CR",
        950, 20, 170, 180,
        "left-center", "nb-utility"
      )}

      <!-- STORAGE ROOM -->

      ${room(
        "Storage<br>Room",
        260, 200, 230, 280,
        "top"
      )}

      <!-- KITCHEN LABORATORY 1 -->

      ${room(
        "Kitchen<br>Laboratory 1",
        490, 200, 290, 280,
        "top-double"
      )}

      <!-- KITCHEN LABORATORY 2 -->

      ${room(
        "Kitchen<br>Laboratory 2",
        780, 200, 340, 280,
        "top-left"
      )}

    `;
  }

  /* ==================================================
     THIRD FLOOR
  ================================================== */

  else if (currentFloor === 2) {

    layout = `

      ${leftSide()}

      ${area(
        "HALLWAY",
        200, 20, 750, 210,
        "nb-hallway"
      )}

      <!-- UPPER RIGHT CR -->

      ${room(
        "CR",
        950, 20, 170, 180,
        "left-center", "nb-utility"
      )}

      <!-- SHARED ADMINISTRATION OFFICE -->

      ${room(
        `Administration &amp;<br>
         Support Service Unit

         <span class="nb-office-divider"></span>

         Property<br>
         Management Unit`,

        260, 200, 320, 280,
        "top", "nb-office"
      )}

      <!-- COMPUTER LABORATORY 4 -->

      ${room(
        "Computer<br>Laboratory 4",
        580, 200, 270, 280,
        "top-double"
      )}

      <!-- COMPUTER LABORATORY 5 -->

      ${room(
        "Computer<br>Laboratory 5",
        850, 200, 270, 280,
        "top-left"
      )}

    `;
  }

  /* ==================================================
     FOURTH FLOOR
  ================================================== */

  else if (currentFloor === 3) {

    layout = `

      ${leftSide()}

      <!-- TOP ROW -->

      ${room(
        "Room 405",
        400, 20, 420, 150,
        "bottom"
      )}

      ${room(
        "Room 404",
        820, 20, 300, 150,
        "bottom-left"
      )}

      <!-- CENTRAL HALLWAY -->

      ${area(
        "HALLWAY",
        200, 170, 920, 170,
        "nb-hallway"
      )}

      <!-- BOTTOM ROW -->

      ${room(
        "Room 401",
        200, 340, 300, 140,
        "top"
      )}

      ${room(
        "Room 402",
        500, 340, 310, 140,
        "top"
      )}

      ${room(
        "Room 403",
        810, 340, 310, 140,
        "top-left"
      )}

      ${fireExit()}

    `;
  }

  /* ==================================================
     FIFTH FLOOR
  ================================================== */

  else if (currentFloor === 4) {

    layout = `

      ${leftSide()}

      <!-- LARGE GYMNASIUM -->

      ${area(
        "GYMNASIUM",
        200, 20, 750, 460,
        "nb-gymnasium"
      )}

      <!-- GIRLS CR -->

      ${room(
        "Girls' CR",
        950, 20, 170, 120,
        "left", "nb-utility"
      )}

      <!-- STOCK ROOM -->

      ${room(
        "Stock Room",
        950, 140, 170, 100,
        "left", "nb-utility"
      )}

      <!-- BOYS CR -->

      ${room(
        "Boys' CR",
        950, 320, 170, 160,
        "left-top", "nb-utility"
      )}

      ${fireExit()}

    `;
  }

  /* ==================================================
     FINAL FLOOR PLAN OUTPUT
  ================================================== */

  return `

    <div class="floor-plan-scroll nb-scroll"
         id="floorPlanScroll"
         tabindex="0">

      <div class="nb-canvas">

        <div class="nb-outline"></div>

        ${layout}

      </div>

    </div>

    <!-- SCROLL CONTROLS -->

    <div class="floor-scroll-controls">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollLeft">
        ◀
      </button>

      <input type="range"
             id="floorScrollRange"
             min="0"
             max="1000"
             value="0">

      <button type="button"
              class="floor-scroll-button"
              id="floorScrollRight">
        ▶
      </button>

    </div>

    <div class="floor-plan-note">

      <span>
        Scroll left or right to explore
        the entire floor plan.
        <strong>
          Click a linked room to see its details.
        </strong>
      </span>

    </div>

  `;
}

function renderCampusGroundsBlueprint() {

  // CLICKABLE ROOMS AND FACILITIES
  const room = (
    id, label, x, y, w, h, color,
    fontSize = 8
  ) => `
    <rect
      data-room="${id}"
      x="${x}"
      y="${y}"
      width="${w}"
      height="${h}"
      fill="${color}"
      stroke="#294b3c"
      stroke-width="1"
      style="cursor:pointer;"
    />

    <text
      x="${x + w / 2}"
      y="${y + h / 2}"
      font-size="${fontSize}"
      dominant-baseline="middle"
      pointer-events="none"
    >
      ${label}
    </text>
  `;

  return `
    <div style="
      width:100%;
      min-width:0;
      overflow-x:auto;
    ">

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 960 370"
        width="100%"
        style="
          display:block;
          min-width:960px;
          height:auto;
          font-family:inherit;
        "
      >

        <!-- BACKGROUND -->

        <rect
          x="4" y="35"
          width="952" height="330"
          rx="8"
          fill="#f7f6ef"
          stroke="#c5d5c8"
        />

        <text
          x="8" y="22"
          font-size="15"
          font-weight="600"
          fill="#103d28"
        >
          Campus Grounds Plan
        </text>


        <!-- CURVED PATHWAY -->

        <path
          d="M175 115 H75 Q28 115 28 162 V290"
          fill="none"
          stroke="#294b3c"
          stroke-width="30"
        />

        <path
          d="M175 115 H75 Q28 115 28 162 V290"
          fill="none"
          stroke="#eeeee8"
          stroke-width="27"
        />

        <path
          d="M175 115 H75 Q28 115 28 162 V290"
          fill="none"
          stroke="#82978b"
          stroke-width="1"
          stroke-dasharray="5 5"
        />


        <g
          font-size="8"
          font-weight="bold"
          fill="#103d28"
          text-anchor="middle"
        >

          <!-- FIRST EXIT -->

          <rect
            x="165" y="90"
            width="20" height="50"
            fill="#e1eedb"
            stroke="#294b3c"
          />

          <text
            transform="translate(175 115) rotate(90)"
            dominant-baseline="middle"
          >
            EXIT
          </text>


          <!-- SECOND EXIT -->

          <rect
            x="14" y="290"
            width="27" height="50"
            fill="#e1eedb"
            stroke="#294b3c"
          />

          <text
            transform="translate(27 315) rotate(90)"
            dominant-baseline="middle"
          >
            EXIT
          </text>


          <!-- FIRST GUARD POST -->

          ${room(
            "CG-G01", "GUARD",
            190, 100, 38, 23,
            "#d5e8ef"
          )}


          <!-- STORAGE ROOMS -->

          ${room(
            "CG-S01", "STORAGE",
            235, 55, 56, 55,
            "#d5e8ef", 7
          )}

          ${room(
            "CG-S02", "STORAGE",
            291, 55, 56, 55,
            "#d5e8ef", 7
          )}


          <!-- OLD CLINIC -->

          ${room(
            "CG-CL", "OLD CLINIC",
            347, 55, 56, 55,
            "#e8dff4", 7
          )}


          <!-- CLASSROOMS 107 TO 101 -->

          ${room(
            "107", "107",
            403, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "106", "106",
            459, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "105", "105",
            515, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "104", "104",
            571, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "103", "103",
            627, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "102", "102",
            683, 55, 56, 55,
            "#d4efda", 12
          )}

          ${room(
            "101", "101",
            739, 55, 56, 55,
            "#d4efda", 12
          )}


          <!-- STORAGE ROOM -->

          ${room(
            "CG-S03", "STORAGE ROOM",
            795, 55, 78, 55,
            "#d5e8ef", 7
          )}


          <!-- GUARD IN FRONT OF STORAGE -->

          ${room(
            "CG-G02", "GUARD",
            808, 120, 53, 20,
            "#d5e8ef"
          )}


          <!-- MAIN ENTRANCE -->

          <rect
            x="915" y="110"
            width="23" height="68"
            fill="#e1eedb"
            stroke="#294b3c"
          />

          <text
            transform="translate(927 144) rotate(90)"
            dominant-baseline="middle"
          >
            ENTRANCE
          </text>


          <!-- HALLWAY LABEL -->

          <text
            x="525" y="155"
            font-size="11"
            letter-spacing="4"
            fill="#718477"
          >
            HALLWAY
          </text>

          <text
            x="110" y="112"
            font-size="7"
            fill="#718477"
          >
            PATHWAY
          </text>


          <!-- PARKING AREA -->

          <rect
            data-room="CG-P01"
            x="53" y="140"
            width="132" height="198"
            rx="3"
            fill="#d5e8ef"
            stroke="#294b3c"
            style="cursor:pointer;"
          />


          <!-- PARKING LINES -->

          ${[170, 195, 220, 245, 270, 295]
            .map(y => `
              <path
                d="M53 ${y} h32 M153 ${y} h32"
                stroke="#82978b"
                fill="none"
                pointer-events="none"
              />
            `).join("")}


          <text
            x="119" y="240"
            font-size="13"
            pointer-events="none"
          >
            PARKING
          </text>


          <!-- OLD BUILDING -->

          <rect
            data-room="CG-OB"
            x="185" y="180"
            width="155" height="158"
            fill="#d5e8ef"
            stroke="#294b3c"
            style="cursor:pointer;"
          />

          <text
            x="262" y="250"
            font-size="12"
            pointer-events="none"
          >
            OLD BUILDING
          </text>

          <text
            x="262" y="266"
            pointer-events="none"
          >
            (CANTEEN / KITCHEN)
          </text>


          <!-- ENTRANCE TO OLD BUILDING -->

          <text
            transform="translate(370 259) rotate(-90)"
            font-size="9"
          >
            ENTRANCE TO OLD BUILDING
          </text>


          <!-- GARDEN -->

          ${room(
            "CG-GD", "GARDEN",
            400, 180, 120, 158,
            "#e1eedb", 13
          )}


          <!-- STAGE -->

          ${room(
            "CG-ST", "STAGE",
            520, 180, 65, 158,
            "#ffead2", 12
          )}


          <!-- COURT -->

          ${room(
            "CG-CT", "COURT",
            585, 180, 353, 158,
            "#e8dff4", 16
          )}

        </g>

      </svg>

    </div>
  `;
}

///SA CAMPUS OVERVIEW

function renderCampusOverview() {

  const panel = $("#buildingDetails");

  const tree = (x, y) => `
    <g transform="translate(${x} ${y})"
       pointer-events="none">

      <path
        d="M-20 5
           Q-28 -5 -20 -14
           Q-24 -24 -12 -25
           Q-7 -35 3 -27
           Q15 -32 20 -20
           Q30 -16 25 -5
           Q30 7 17 13
           Q10 23 0 15
           Q-13 22 -20 5 Z"
        fill="#72bf28"
        stroke="#315d19"
        stroke-width="2"
      />

      <path
        d="M-4 8
           Q-15 0 -8 -12
           Q-12 -22 0 -24
           Q8 -31 17 -23
           Q29 -25 31 -12
           Q39 -4 30 7
           Q27 18 14 15
           Q3 22 -4 8 Z"
        fill="#8edc35"
        stroke="#315d19"
        stroke-width="2"
      />

    </g>
  `;


  const gate = (
    x, y, width, height,
    label, angle = 0
  ) => `

    <g transform="
      translate(${x} ${y})
      rotate(${angle})
    ">

      <rect
        x="${-width / 2}"
        y="${-height / 2}"
        width="${width}"
        height="${height}"
        rx="17"
        fill="#f4d85b"
        stroke="#263c27"
        stroke-width="2.5"
      />

      <rect
        x="${-width / 2 + 7}"
        y="${-height / 2 + 7}"
        width="${width - 14}"
        height="${height - 14}"
        rx="11"
        fill="${label === "Exit"
          ? "#08663b"
          : "#fff7e7"}"
        stroke="#ffffff"
        stroke-width="2"
      />

      <text
        x="0"
        y="1"
        text-anchor="middle"
        dominant-baseline="middle"
        font-size="29"
        font-weight="800"
        fill="${label === "Exit"
          ? "#ffffff"
          : "#10452c"}"
      >
        ${label}
      </text>

    </g>
  `;


  panel.innerHTML = `

    <div class="campus-overview-scroll">

      <div class="campus-overview-layout">

        <svg
          class="co-map"
          viewBox="0 0 1385 1088"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Interactive Campus Overview"
        >

          <!-- BACKGROUND -->

          <rect
            width="1385"
            height="1088"
            fill="#faf5ed"
          />


          <!-- OUTER CAMPUS BOUNDARY -->

          <path
            d="
              M90 78
              H1288
              Q1353 78 1353 145
              V700
              Q1353 866 1240 923
              Q1180 956 1080 974
              L362 1082
              Q327 1089 309 1051
              L28 413
              Q-15 322 13 224
              L53 124
              Q67 78 90 78
              Z
            "
            fill="#faf5ed"
            stroke="#174b30"
            stroke-width="4"
          />


          <!-- MAIN DRIVEWAY -->

          <path
            d="
              M226 220
              H115
              Q43 220 43 294
              Q43 330 65 383
              L337 1036
              Q345 1057 367 1051
              L1080 948
              Q1315 914 1315 720
              V199
            "
            fill="none"
            stroke="#252923"
            stroke-width="44"
            stroke-linecap="round"
            stroke-linejoin="round"
          />

          <path
            d="
              M226 220
              H115
              Q43 220 43 294
              Q43 330 65 383
              L337 1036
              Q345 1057 367 1051
              L1080 948
              Q1315 914 1315 720
              V199
            "
            fill="none"
            stroke="#a3a3a0"
            stroke-width="39"
            stroke-linecap="round"
            stroke-linejoin="round"
          />


          <!-- MAIN CAMPUS WALKWAY -->

          <path
            d="
              M60 293
              H1293
              V710
              Q1293 850 1190 895
              L635 1002
              L355 1028
              L60 365
              Z
            "
            fill="#dedbd6"
            stroke="#282d26"
            stroke-width="2"
          />


          <!-- UPPER ROOMS -->

          <rect
            x="316"
            y="110"
            width="928"
            height="81"
            rx="12"
            fill="#f9efe2"
            stroke="#171c17"
            stroke-width="4"
          />

          <path
            d="M318 124 H1242"
            fill="none"
            stroke="#171c17"
            stroke-width="3"
          />

          ${Array.from(
            { length: 7 },
            (_, i) => `

              <line
                x1="${316 + (i + 1) * 116}"
                y1="124"
                x2="${316 + (i + 1) * 116}"
                y2="190"
                stroke="#171c17"
                stroke-width="4"
              />

            `
          ).join("")}


          <!-- UPPER HALLWAY -->

          <path
            d="
              M245 202
              H316
              V191
              H1243
              V213
              H1293
              V293
              H60
              V278
              Q60 240 115 240
              H221
              Q245 240 245 202
              Z
            "
            fill="#dedbd6"
            stroke="#252923"
            stroke-width="2.5"
          />

          <text
            x="674"
            y="266"
            class="co-map-label"
            style="font-size:42px"
          >
            Hallway
          </text>


          <!-- UPPER LEFT PARKING -->

          <text
            x="152"
            y="287"
            class="co-map-label"
            style="font-size:34px"
          >
            Parking
          </text>


          <!-- HALLWAY DIVIDERS -->

          <path
            d="
              M290 293 H407
              M361 293 V429
              M407 293 V322
            "
            fill="none"
            stroke="#333830"
            stroke-width="2"
          />


          <!-- GREEN STRIP BESIDE COURT -->

          <rect
            x="1246"
            y="326"
            width="32"
            height="195"
            rx="7"
            fill="#9bce58"
            stroke="#34532b"
            stroke-width="2"
          />


          <!-- GREEN STRIP BESIDE NEW BUILDING -->

          <rect
            x="1246"
            y="555"
            width="32"
            height="211"
            rx="7"
            fill="#9bce58"
            stroke="#34532b"
            stroke-width="2"
          />


          <!-- GREEN AREA BETWEEN BUILDINGS -->

          <path
            d="
              M486 555
              H523
              V752
              L474 648
              V568
              Q474 555 486 555
              Z
            "
            fill="#9bce58"
            stroke="#34532b"
            stroke-width="2"
          />


          <!-- LOWER PARKING -->

          <path
            d="
              M535 790
              H1274
              Q1240 867 1160 898
              Q1110 919 1030 932
              L633 1002
              Z
            "
            fill="#dedbd6"
            stroke="#252923"
            stroke-width="2.5"
          />


          <!-- UPPER PARKING LINES -->

          ${Array.from(
            { length: 16 },
            (_, i) => `

              <line
                x1="${617 + i * 40}"
                y1="791"
                x2="${592 + i * 40}"
                y2="843"
                stroke="#292d27"
                stroke-width="2.5"
              />

            `
          ).join("")}


          <!-- LOWER PARKING LINES -->

          ${Array.from(
            { length: 7 },
            (_, i) => `

              <line
                x1="${655 + i * 37}"
                y1="${955 - i * 7}"
                x2="${681 + i * 37}"
                y2="${995 - i * 7}"
                stroke="#292d27"
                stroke-width="2.5"
              />

            `
          ).join("")}


          <text
            x="855"
            y="896"
            class="co-map-label"
            style="font-size:42px"
          >
            Parking
          </text>


          <!-- CAMPUS GROUNDS -->

          <g
            class="co-area co-grounds"
            data-campus-area="2"
            tabindex="0"
            role="button"
            aria-label="Campus Grounds"
          >

            <!-- GARDEN -->

            <path
              class="co-area-shape"
              d="
                M418 322
                H579
                Q591 322 591 335
                V524
                Q591 537 578 537
                H440
                Q430 537 423 524
                L407 500
                V335
                Q407 322 418 322
                Z
              "
              fill="#9bce58"
              stroke="#34532b"
              stroke-width="2"
            />


            <!-- STAGE: RECTANGULAR -->

            <rect
              class="co-area-shape"
              x="592"
              y="322"
              width="157"
              height="200"
              fill="#f9efe2"
              stroke="#171c17"
              stroke-width="5"
            />


            <!-- COURT: CONNECTED TO STAGE -->

            <rect
              class="co-area-shape"
              x="749"
              y="322"
              width="499"
              height="200"
              fill="#f9efe2"
              stroke="#171c17"
              stroke-width="5"
            />


            <text
              x="498"
              y="433"
              class="co-map-label"
              style="font-size:36px"
            >
              Garden
            </text>

            <text
              x="671"
              y="433"
              class="co-map-label"
              style="font-size:39px"
            >
              Stage
            </text>

            <text
              x="999"
              y="433"
              class="co-map-label"
              style="font-size:52px"
            >
              Court
            </text>


            <!-- ONLY TWO TREES -->

            ${tree(545, 357)}
            ${tree(545, 504)}

          </g>


          <!-- OLD BUILDING -->

          <g
            class="co-area co-old"
            data-campus-area="0"
            tabindex="0"
            role="button"
            aria-label="Old Building"
          >

            <polygon
              class="co-area-shape"
              points="
                65,370
                301,305
                625,974
                354,1028
              "
              fill="#f9efe2"
              stroke="#171c17"
              stroke-width="5"
              stroke-linejoin="miter"
            />

            <text
              x="331"
              y="621"
              class="co-map-label"
              style="font-size:56px"
            >
              <tspan x="331">Old</tspan>
              <tspan x="331" dy="58">
                Building
              </tspan>
            </text>

          </g>


          <!-- NEW BUILDING: PERFECT RECTANGLE -->

          <g
            class="co-area co-new"
            data-campus-area="1"
            tabindex="0"
            role="button"
            aria-label="New Building"
          >

            <rect
              class="co-area-shape"
              x="524"
              y="554"
              width="724"
              height="213"
              rx="0"
              fill="#f9efe2"
              stroke="#171c17"
              stroke-width="5"
              stroke-linejoin="miter"
            />

            <text
              x="886"
              y="678"
              class="co-map-label"
              style="font-size:54px"
            >
              New Building
            </text>

          </g>


          <!-- ENTRANCE AND EXITS -->

          ${gate(1309, 200, 180, 70, "Entrance", 90)}

          ${gate(47, 369, 105, 54, "Exit", 90)}

          ${gate(497, 964, 176, 48, "Entrance", -12)}

          ${gate(978, 945, 124, 57, "Exit", -5)}


        </svg>

      </div>

    </div>

  `;


  /* INTERACTIVE HOVER AND NAVIGATION */

  const areas = panel.querySelectorAll(
    "[data-campus-area]"
  );

  areas.forEach(area => {

    const index = area.dataset.campusArea;

    const highlight = () => {

      areas.forEach(item => {

        item.classList.toggle(
          "co-highlight",
          item.dataset.campusArea === index
        );

      });

    };

    const clearHighlight = () => {

      areas.forEach(item => {

        item.classList.remove("co-highlight");

      });

    };

    const openArea = () => {

      currentBuilding = Number(index);

      currentFloor = 0;

      saveMapSelection();

      renderMap();

    };

    area.addEventListener(
      "mouseenter", highlight
    );

    area.addEventListener(
      "mouseleave", clearHighlight
    );

    area.addEventListener(
      "focus", highlight
    );

    area.addEventListener(
      "blur", clearHighlight
    );

    area.addEventListener(
      "click", openArea
    );

    area.addEventListener(
      "keydown", event => {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {

          event.preventDefault();

          openArea();

        }

      }
    );

  });

}

/* ==================================================
   REGISTRAR PORTAL
================================================== */

async function renderRegistrar() {

  if (currentUser?.role !== "Registrar") return;

  try {
    const res = await fetch("/api/registrations");
    registrarAccounts = res.ok? await res.json(): [];
  } catch {
    registrarAccounts = []
  }

  const accounts = registrarAccounts;

  const pending = accounts.filter(
    user => user.status === "Pending"
  ).length;

  const approved = accounts.filter(
    user => user.status === "Approved"
  ).length;

  const declined = accounts.filter(
    user => user.status === "Declined"
  ).length;

  const filtered = accounts.filter(
    user => user.status === registrarTab
  );

  content.innerHTML = `

    <div class="page-heading">
      <div>
        <h1>Registrar Portal</h1>
        <p>Review and manage campus user accounts.</p>
      </div>
    </div>

    <div class="registrar-stats">

      <div class="stat-card">
        <small>Pending Accounts</small>
        <strong>${pending}</strong>
      </div>

      <div class="stat-card">
        <small>Approved Accounts</small>
        <strong>${approved}</strong>
      </div>

      <div class="stat-card">
        <small>Declined Accounts</small>
        <strong>${declined}</strong>
      </div>

    </div>

    <div class="card">

      <h2>Account Management</h2>

      <div class="portal-tabs">

        ${["Pending", "Approved", "Declined"]
          .map(status => `

          <button
            class="portal-tab
            ${registrarTab === status ? "active" : ""}"
            data-registrar-tab="${status}">

            ${status}

          </button>

        `).join("")}

      </div>

      <div class="table-wrap">

        <table class="data-table">

          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email Address</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            ${filtered.length === 0 ? `

              <tr>
                <td colspan="5" class="empty-state">
                  No ${registrarTab.toLowerCase()} accounts.
                </td>
              </tr>

            ` : filtered.map(user => `

              <tr>

                <td>${escapeHTML(user.name)}</td>

                <td>${escapeHTML(user.email)}</td>

                <td>${escapeHTML(user.role || "Unassigned")}</td>

                <td>
                  <span class="status-pill status-${
                    user.status === "Declined"
                      ? "rejected"
                      : user.status.toLowerCase()
                  }">
                    ${user.status}
                  </span>
                </td>

                <td>

                  <button
                    class="small-btn"
                    data-review="${escapeHTML(user.id)}">

                    ${user.status === "Pending"
                      ? "Review"
                      : "View Details"}

                  </button>

                </td>

              </tr>

            `).join("")}

          </tbody>

        </table>

      </div>

    </div>

  `;

  content.querySelectorAll("[data-registrar-tab]")
    .forEach(button => {

      button.addEventListener("click", () => {

        registrarTab = button.dataset.registrarTab;
        renderRegistrar();

      });

    });

  content.querySelectorAll("[data-review]")
    .forEach(button => {

      button.addEventListener("click", () => {

        reviewRegisteredAccount(
          button.dataset.review
        );

      });

    });

}

function reviewRegisteredAccount(id) {

  if (currentUser?.role !== "Registrar") return;

  const user = registrarAccounts.find(
    account => account.id === Number(id)
  );

  if (!user) return;

  if (user.status !== "Pending") {

    modalBody.innerHTML = `

      <h2 id="modalTitle">Account Details</h2>

      ${[
        ["Name", user.name],
        ["Email", user.email],
        ["Status", user.status],
        ["Role", user.role],
        ["Program", user.program],
        ["Year Level", user.yearLevel],
        ["Section", user.section],
        ["Department", user.department]
      ].map(([label, value]) => `

        <div class="detail-line">
          <strong>${label}:</strong>
          ${escapeHTML(value || "—")}
        </div>

      `).join("")}

    `;

    openModal();
    return;

  }

  modalBody.innerHTML = `

    <h2 id="modalTitle">Verify Account</h2>

    <p class="muted">
      Verify the user's campus records before approval.
    </p>

    <div class="detail-line">
      <strong>Name:</strong>
      ${escapeHTML(user.name)}
    </div>

    <div class="detail-line">
      <strong>Email:</strong>
      ${escapeHTML(user.email)}
    </div>

    <form id="registrarReviewForm"
      class="registrar-form">

      <div class="form-group">

        <label>Assign User Role</label>

        <select id="assignedRole" required>
          <option value="">Select role</option>
          <option value="Student">Student</option>
          <option value="Professor">Professor</option>
        </select>

      </div>

      <div id="assignedDetails"></div>

      <label class="checkbox">

        <input type="checkbox"
          id="identityVerified" required>

        <span>
          I have verified this user's campus records.
        </span>

      </label>

      <div class="registrar-actions">

        <button type="button"
          class="btn decline-btn"
          id="declineAccount">
          Decline
        </button>

        <button type="submit"
          class="btn primary">
          Accept Account
        </button>

      </div>

    </form>

  `;

  openModal();

  $("#assignedRole").addEventListener("change", () => {

    const role = $("#assignedRole").value;

    $("#assignedDetails").innerHTML =

      role === "Student" ? `

        <div class="form-group">
          <label>Program / Course</label>
          <input id="assignedProgram"
            placeholder="e.g. BS Computer Science"
            required>
        </div>

        <div class="form-grid">

          <div class="form-group">

            <label>Year Level</label>

            <select id="assignedYear" required>
              <option value="">Select year</option>
              <option value="1">First Year</option>
              <option value="2">Second Year</option>
              <option value="3">Third Year</option>
              <option value="4">Fourth Year</option>
            </select>

          </div>

          <div class="form-group">

            <label>Section</label>

            <input id="assignedSection"
              placeholder="e.g. 1" required>

          </div>

        </div>

      ` : role === "Professor" ? `

        <div class="form-group">

          <label>Department</label>

          <input id="assignedDepartment"
            placeholder="e.g. Computer Studies"
            required>

        </div>

      ` : "";

  });

  $("#registrarReviewForm")
    .addEventListener("submit", async event => {

      event.preventDefault();

      const payload = {
        role: $("#assignedRole").value,
        program: $("#assignedProgram")?.value.trim() || "",
        year_level: $("#assignedYear")?.value || "",
        section: $("#assignedSection")?.value.trim() || "",
        department: $("#assignedDepartment")?.value.trim() || ""
      }

      const res = await fetch(`/api/registrations/${user.id}/approve`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to approve accounts.");
        return;
      }

      closeModal();
      renderRegistrar();

    });

  $("#declineAccount").addEventListener("click", async () => {

    if (!confirm("Decline this account registration?")) return;
    
    const res = await fetch(`/api/registrations/${user.id}/decline`, {
      method: "POST"
    });

    if (!res.ok) {
      alert("Could not decline this account.")
      return;
    }

    closeModal();
    renderRegistrar();

  });

}

$("#signupLink")?.addEventListener("click", () => {

  modalBody.innerHTML = `

    <h2 id="modalTitle">Create an Account</h2>

    <p class="muted">
      Your registration will be reviewed by the
      campus registrar before you can access the system.
    </p>

    <form id="signupForm" class="registrar-form">

      <div class="form-group">
        <label>First Name</label>
        <input id="signupFirstName"
          placeholder="Enter your first name"
          required>
      </div>

      <div class="form-group">
        <label>Last Name</label>
        <input id="signupLastName"
          placeholder="Enter your last name"
          required>
      </div>

      <div class="form-group">
        <label>Email Address</label>
        <input id="signupEmail"
          type="email"
          placeholder="name@cvsu.edu"
          required>
      </div>

      <div class="form-group">
        <label>Password</label>
        <input id="signupPassword"
          type="Password"
          placeholder="Enter your password"
          required>
      </div>

      <label class="checkbox">
        <input type="checkbox" required>
        <span>
          I agree to submit my information
          for account verification.
        </span>
      </label>

      <p id="signupError" class="error"></p>
      <button type="submit"
        class="btn primary full"> Submit Registration
      </button>

    </form>

  `;

  openModal();

  $("#signupForm").addEventListener("submit", async event => {

    event.preventDefault();

    const first_name = $("#signupFirstName").value.trim();
    const last_name = $("#signupLastName").value.trim();
    const email = $("#signupEmail").value.trim().toLowerCase();
    const password = $("#signupPassword").value;
    if (!/^[^@\s]+@cvsu\.edu$/.test(email)) {
  $("#signupError").textContent =
    "Please use your official CvSU email (@cvsu.edu).";
  return;
}

    if (!first_name || !last_name) {
      $("#signupError").textContent =
        "Please enter both your first and last name.";
      return;
    }

    let res, data;

    try {
      res = await fetch("/api/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ first_name, last_name, email, password})
      });

      data = await res.json().catch(() => ({}));
    } catch {
      $("#signupError").textContent =
      "Could not reach the server. Please try again.";
      return;
    }

    if (!res.ok) {
      $("#signupError").textContent =
      data.error || "Could not submit registration.";
      return;
    }

    modalBody.innerHTML = `

      <h2 id="modalTitle">Registration Submitted!</h2>

      <div class="notice">

        Your registration is pending verification
        by the campus registrar.

      </div>

      <button class="btn primary full"
        id="registrationDone">
        Back to Sign In
      </button>

    `;

    $("#registrationDone")
      .addEventListener("click", closeModal);

  });

});