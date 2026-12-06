"""
Run this ONCE from the CAMPUS-ROOM-LOCATOR folder:

    python patch_script.py

It edits static/script.js so login is handled by Flask (student -> /student,
professor -> /professor) and keeps all your new map/blueprint code unchanged.
A backup is saved as static/script.js.bak first.
"""
import os
import re
import shutil
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(BASE, "static", "script.js")

if not os.path.exists(PATH):
    sys.exit("Could not find static/script.js - run this from the project folder.")

raw = open(PATH, newline="", encoding="utf-8").read()
crlf = "\r\n" in raw
js = raw.replace("\r\n", "\n")

if "window.CURRENT_USER" in js:
    sys.exit("script.js already looks patched (found window.CURRENT_USER). Nothing changed.")

problems = []


def replace_exact(old, new, label):
    """Replace text that must appear exactly once."""
    global js
    count = js.count(old)
    if count != 1:
        problems.append(f"{label}: expected 1 match, found {count}")
        return
    js = js.replace(old, new)


def replace_block(start_pattern, end_pattern, new_text, label):
    """Replace from start_pattern up to (not including) end_pattern."""
    global js
    pattern = re.compile("(" + start_pattern + r".*?)(?=" + end_pattern + ")", re.S)
    matches = pattern.findall(js)
    if len(matches) != 1:
        problems.append(f"{label}: expected 1 block, found {len(matches)}")
        return
    js = pattern.sub(lambda m: new_text, js, count=1)


# 1) Elements that only exist on some pages -> optional chaining
for old, new in [
    ('$("#closeModal").addEventListener(', '$("#closeModal")?.addEventListener('),
    ('modal.addEventListener("click"', 'modal?.addEventListener("click"'),
    ('$("#termsLink").addEventListener(', '$("#termsLink")?.addEventListener('),
    ('$("#consent").addEventListener("change"', '$("#consent")?.addEventListener("change"'),
    ('$("#togglePassword").addEventListener(', '$("#togglePassword")?.addEventListener('),
    ('$("#forgotLink").addEventListener(', '$("#forgotLink")?.addEventListener('),
    ('$("#profileBtn").addEventListener(', '$("#profileBtn")?.addEventListener('),
    ("menuBtn.addEventListener(", "menuBtn?.addEventListener("),
    ("scrim.addEventListener(", "scrim?.addEventListener("),
    ('auth.classList.add("hidden");', 'auth?.classList.add("hidden");'),
    ('$("#professorNav").classList.toggle(', '$("#professorNav")?.classList.toggle('),
]:
    replace_exact(old, new, old)

# 2) Login form: only check the terms, then let Flask log the user in
replace_block(
    r'\$\("#loginForm"\)\.addEventListener\("submit"',
    r"/\* =+\s*\n\s*SHOW APPLICATION",
    '''$("#loginForm")?.addEventListener("submit", (event) => {

  // Only the terms are checked here.
  // The real login (and the student/professor redirect) is done by Flask at /login.

  if (!termsAccepted) {

    event.preventDefault();

    $("#loginError").textContent =
      "Please accept all Terms & Conditions first.";

    showTerms();

  }

});


''',
    "login submit handler",
)

# 3) Logout: clear saved page info, then let Flask end the session
replace_block(
    r'\$\("#logoutBtn"\)\.addEventListener\("click"',
    r"/\* =+\s*\n\s*GET ALL ROOMS",
    '''$("#logoutBtn")?.addEventListener("click", () => {

  sessionStorage.clear();

  if (clockInterval) {

    clearInterval(clockInterval);

    clockInterval = null;

  }

  window.location.href = "/logout";

});


''',
    "logout handler",
)

# 4) Start-up: login page vs student/professor pages (user comes from Flask)
replace_block(
    r"function restoreSession\(\) \{",
    r"/\* =+\s*\n\s*INITIALIZE SYSTEM",
    '''function restoreSession() {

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

    sessionStorage.getItem("currentPage") ||

    (currentUser.role === "Professor"

      ? "professor"

      : "home"

    );

  renderPage(savedPage);

}


''',
    "restoreSession",
)

# 5) Small text bug in the second-floor note (stray code shown on screen)
js = js.replace("explore the entire floor plan.const hasBlueprint =", "explore the entire floor plan.")

if problems:
    print("NOTHING WAS CHANGED. These parts of script.js did not match:")
    for p in problems:
        print("  -", p)
    sys.exit(1)

shutil.copyfile(PATH, PATH + ".bak")
open(PATH, "w", newline="", encoding="utf-8").write(js.replace("\n", "\r\n") if crlf else js)
print("Done. static/script.js is patched (backup: static/script.js.bak).")