import os
import sqlite3
from datetime import datetime, timezone, timedelta
from functools import wraps
from datetime import datetime, date
from flask import Flask, render_template, request, flash, redirect, url_for, session, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = 'cvsu_bacoor2026'

# Always use the campus.db that sits next to app.py
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "campus.db")

def db_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection

# Philippine Standard Time
def get_philippine_time():
    return datetime.now(
        timezone(timedelta(hours=8))
    )
def get_reserved_rooms(cn):

    now = get_philippine_time()

    day = (now.weekday() + 1) % 7
    current_time = now.strftime("%H:%M")
    current_date = now.strftime("%Y-%m-%d")

    rows = cn.execute("""
        SELECT
            cs.schedule_id,
            cs.professor_email,
            cs.subject,
            cs.building,
            cs.floor,
            cs.room_number,
            cs.start_time,
            cs.end_time,
            COALESCE(sess.status, 'reserved') AS status
        FROM class_schedules cs

        LEFT JOIN class_sessions sess
            ON sess.schedule_id = cs.schedule_id
            AND sess.session_date = ?

        WHERE cs.day_of_week = ?
            AND cs.start_time <= ?
            AND cs.end_time > ?
            AND (
                sess.status IS NULL
                OR sess.status IN ('reserved', 'occupied')
            )
    """, (
        current_date,
        day,
        current_time,
        current_time
    )).fetchall()

    return [dict(row) for row in rows]

    return [dict(row) for row in rows]
def role_required(role):
    """Only a logged-in user with this role can open the page."""
    def decorator(view):
        @wraps(view)
        def wrapper(*args, **kwargs):
            user = session.get("user")
            if not user:
                return redirect(url_for("home"))
            if user["role"] != role:
                return redirect(url_for("dashboard"))  # send them to THEIR own page
            return view(*args, **kwargs)
        return wrapper
    return decorator

def registrar_api(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        user = session.get("user")
        if not user or user["role"] != "Registrar":
            return jsonify(error="Not an eligible user."), 403
        return view(*args, **kwargs)
    return wrapper

def professor_api(view):
    @wraps(view)
    def wrapper(*args, **kwargs):
        user = session.get("user")
        if not user or user["role"] != "Professor":
            return jsonify(error="Only professors can change room status."), 403
        return view(*args, **kwargs)
    return wrapper

@app.after_request
def no_cache(response):
    # so the Back button can't show a protected page after logout
    response.headers["Cache-Control"] = "no-store"
    return response


@app.route("/")
def home():
    if "user" in session:
        return redirect(url_for("dashboard"))
    return render_template("index.html")


@app.route("/login", methods=['POST'])
def login():
    email = request.form.get("email", '').strip().lower()
    password = request.form.get("password", '')
    if email.count("@") != 1 or not email.endswith("@cvsu.edu") or not email.split("@")[0]:
        flash("Please use your official CvSU email.")
        return redirect(url_for("home"))


    connection = db_connection()
    user = connection.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    connection.close()

    if user is None or not check_password_hash(user["passwords"], password):
        flash("Incorrect email or password.")
        return redirect(url_for("home"))

    session.clear()
    session["user"] = {
        "email": user["email"],
        "name": f'{user["first_name"]} {user["last_name"]}',
        "role": user["roles"],
    }
    return redirect(url_for("dashboard"))


@app.route("/dashboard")
def dashboard():
    user = session.get("user")
    if not user:
        return redirect(url_for("home"))
    if user["role"] == "Professor":
        return redirect(url_for("professor_page"))
    elif user["role"] == "Registrar":
        return redirect(url_for("registrar_page"))
    return redirect(url_for("student_page"))


@app.route("/student")
@role_required("Student")
def student_page():
    return render_template("student.html", user=session["user"])


@app.route("/professor")
@role_required("Professor")
def professor_page():
    return render_template("professor.html", user=session["user"])

@app.route("/registrar")
@role_required("Registrar")
def registrar_page():
    return render_template("registrar.html", user=session["user"])

@app.route("/api/signup", methods=["POST"])
def api_signup():
    data  = request.get_json(silent=True) or {}
    first_name = (data.get("first_name") or "").strip()
    last_name = (data.get("last_name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not first_name or not last_name or not email or not password:
        return jsonify(error="All fields are required."), 400

    if email.count("@") != 1 or not email.endswith("@cvsu.edu") or not email.split("@")[0]:
        return jsonify(error="Please use your official CvSU email (@cvsu.edu)."), 400

    with db_connection() as cn:
        exists = cn.execute("SELECT 1 FROM users WHERE email = ?", (email,)).fetchone() or \
        cn.execute("SELECT 1 FROM registrations WHERE email = ?", (email,)).fetchone()

        if exists:
            return jsonify(error="This account has already been registered."), 409
        
        cn.execute("INSERT INTO registrations (first_name, last_name, email, passwords) VALUES (?, ?, ?, ?)",
                   (first_name, last_name, email, generate_password_hash(password)),
                   )
    return jsonify(ok=True)

@app.route("/api/registrations", methods=["GET"])
@registrar_api
def api_registrations():
    with db_connection() as cn:
        rows = cn.execute("SELECT * FROM registrations").fetchall()
    return jsonify([{
        "id": row["registration_id"],
        "name": f'{row["first_name"]} {row["last_name"]}'.strip(),
        "email": row["email"],
        "role": row["roles"],
        "status": row["status_"]
    }for row in rows])

@app.route("/api/registrations/<int:registration_id>/approve", methods=["POST"])
@registrar_api
def account_approved(registration_id):
    data = request.get_json(silent=True) or {}
    role = (data.get("role") or "").strip()
    program = (data.get("program") or "").strip()
    year_level = (data.get("year_level") or "").strip()
    section = (data.get("section") or "").strip()
    department = (data.get("department") or "").strip()
    if role not in ("Student", "Professor"):
        return jsonify(error="Invalid role."), 400

    with db_connection() as cn:
        reg = cn.execute("SELECT * FROM registrations WHERE registration_id = ? AND status_ = ?", (registration_id, "Pending")).fetchone()
        if not reg:
            return jsonify(error="Registration not found."), 404
        
        try:
            if role == "Student":
                cn.execute(
                    "INSERT INTO users (first_name, last_name, email, passwords, roles, program, year_level, section) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                    (reg["first_name"], reg["last_name"], reg["email"], reg["passwords"], "Student", program, year_level, section)
                )
            elif role == "Professor":
                cn.execute(
                    "INSERT INTO users (first_name, last_name, email, passwords, roles, department) VALUES (?, ?, ?, ?, ?, ?)",
                    (reg["first_name"], reg["last_name"], reg["email"], reg["passwords"], "Professor", department)
                )
        except sqlite3.IntegrityError as e:
            return jsonify(error=f"Could not create user: {e}"), 409

        if role  == "Student":
            cn.execute(
                "UPDATE registrations SET roles = ?, status_ = ? WHERE registration_id = ? AND status_ = ?",
                ("Student", "Approved", registration_id, "Pending")
                )
        elif role == "Professor":
            cn.execute(
                "UPDATE registrations SET roles = ?, status_ = ? WHERE registration_id = ? AND status_ = ?",
                ("Professor", "Approved", registration_id, "Pending")
                )

    return jsonify(ok=True)

@app.route("/api/registrations/<int:registration_id>/decline", methods=["POST"])
@registrar_api
def account_declined(registration_id):
    with db_connection() as cn:
        cn.execute("UPDATE registrations SET status_ = ? WHERE registration_id = ? AND status_ = ?", ("Declined", registration_id, "Pending"))
    return jsonify(ok=True)

@app.route("/api/room-status", methods=["GET"])
def api_room_status():

    if not session.get("user"):
        return jsonify(error="Not logged in."), 401

    with db_connection() as cn:
        scheduled_rooms = get_reserved_rooms(cn)

        occupied_rooms = cn.execute("""
            SELECT building, floor, room_number,
                   updated_by
            FROM room_availability
            WHERE is_occupied = 1
        """).fetchall()

    room_statuses = {}

    for room in scheduled_rooms:

        key = (
            room["building"],
            room["floor"],
            room["room_number"]
        )

        room_statuses[key] = dict(room)

    for room in occupied_rooms:

        key = (
            room["building"],
            room["floor"],
            room["room_number"]
        )

        if key not in room_statuses:

            room_statuses[key] = {
                "building": room["building"],
                "floor": room["floor"],
                "room_number": room["room_number"],
                "status": "occupied",
                "professor_email": room["updated_by"]
            }

    return jsonify(list(room_statuses.values()))

@app.route("/api/room-status", methods=["POST"])
@professor_api
def api_set_room_status():
    data = request.get_json(silent=True) or {}
    building = (data.get("building") or "").strip()
    floor = (data.get("floor") or "").strip()
    room_number = (data.get("room_number") or "").strip()
    occupied = data.get("occupied")

    if not building or not floor or not room_number or not isinstance(occupied, bool):
        return jsonify(error="Invalid room data."), 400

    with db_connection() as cn:
        cn.execute(
            """INSERT INTO room_availability
                   (building, floor, room_number, is_occupied, updated_by)
               VALUES (?, ?, ?, ?, ?)
               ON CONFLICT(building, floor, room_number) DO UPDATE SET
                   is_occupied = excluded.is_occupied,
                   updated_by = excluded.updated_by,
                   updated_at = CURRENT_TIMESTAMP""",
            (building, floor, room_number,
             1 if occupied else 0, session["user"]["email"])
        )

    return jsonify(ok=True)
        
@app.route("/api/professors", methods=["GET"])
@professor_api
def api_professors():
    me = session["user"]

    with db_connection() as cn:
        rows = cn.execute("""
            SELECT user_id, first_name, last_name FROM users
            WHERE roles = 'Professor' AND email != ?
            ORDER BY last_name, first_name""",
            (me["email"],)
        ).fetchall()

    return jsonify([
        {"id": r["user_id"], "name": f'{r["first_name"]} {r["last_name"]}'}
        for r in rows
    ])

@app.route("/api/room-requests", methods=["POST"])
@professor_api
def api_create_room_request():
    me = session["user"]
    data = request.get_json(silent=True) or {}
    to_id = data.get("to_professor_id")
    building = (data.get("building") or "").strip()
    floor = (data.get("floor") or "").strip()
    room_number = (data.get("room_number") or "").strip()
    room_name = (data.get("room_name") or "").strip()
    request_date = (data.get("request_date") or "").strip()
    start_time = (data.get("start_time") or "").strip()
    end_time = (data.get("end_time") or "").strip()
    reason = (data.get("reason") or "").strip()

    if not isinstance(to_id, int) or not all(
        [building, floor, room_number, room_name,
         request_date, start_time, end_time, reason]
    ):
        return jsonify(error="Please complete every field."), 400

    try:
        day = datetime.strptime(request_date, "%Y-%m-%d").date()
        start = datetime.strptime(start_time, "%H:%M")
        end = datetime.strptime(end_time, "%H:%M")
    except ValueError:
        return jsonify(error="Invalid date or time."), 400

    if end <= start:
        return jsonify(error="End time must be after the start time."), 400
    if day < date.today():
        return jsonify(error="The date cannot be in the past."), 400

    with db_connection() as cn:
        prof = cn.execute("""
            SELECT first_name, last_name, email FROM users
            WHERE user_id = ? AND roles = 'Professor'""",
            (to_id,)
        ).fetchone()

        if not prof or prof["email"] == me["email"]:
            return jsonify(error="Please choose another professor."), 400

        cn.execute(
            """INSERT INTO room_requests
                   (requester_email, requester_name, to_email, to_name,
                    building, floor, room_number, room_name,
                    request_date, start_time, end_time, reason)
               VALUES (?,?,?,?,?,?,?,?,?,?,?,?)""",
            (me["email"], me["name"],
             prof["email"], f'{prof["first_name"]} {prof["last_name"]}',
             building, floor, room_number, room_name,
             request_date, start_time, end_time, reason)
        )

    return jsonify(ok=True)

@app.route("/api/room-requests", methods=["GET"])
@professor_api
def api_room_requests():
    me = session["user"]

    with db_connection() as cn:
        rows = cn.execute(
            "SELECT * FROM room_requests "
            "WHERE requester_email = ? OR to_email = ? "
            "ORDER BY request_id DESC",
            (me["email"], me["email"])
        ).fetchall()

    return jsonify([
        {
            "id": r["request_id"],
            "direction": "outgoing" if r["requester_email"] == me["email"] else "incoming",
            "requester_name": r["requester_name"],
            "to_name": r["to_name"],
            "building": r["building"],
            "floor": r["floor"],
            "room_number": r["room_number"],
            "room_name": r["room_name"],
            "request_date": r["request_date"],
            "start_time": r["start_time"],
            "end_time": r["end_time"],
            "reason": r["reason"],
            "status": r["status_"],
            "created_at": r["created_at"],
            "decided_at": r["decided_at"],
        }
        for r in rows
    ])

def decide_room_request(request_id, new_status):
    me = session["user"]

    with db_connection() as cn:
        cur = cn.execute(
            "UPDATE room_requests "
            "SET status_ = ?, decided_at = CURRENT_TIMESTAMP "
            "WHERE request_id = ? AND to_email = ? AND status_ = 'Pending'",
            (new_status, request_id, me["email"])
        )
        if cur.rowcount == 0:
            return jsonify(error="Request not found or already answered."), 404

    return jsonify(ok=True)

@app.route("/api/room-requests/<int:request_id>/approve", methods=["POST"])
@professor_api
def api_approve_room_request(request_id):
    return decide_room_request(request_id, "Approved")


@app.route("/api/room-requests/<int:request_id>/decline", methods=["POST"])
@professor_api
def api_decline_room_request(request_id):
    return decide_room_request(request_id, "Declined")
@app.route("/api/class-session", methods=["POST"])
@professor_api
def api_class_session():

    data = request.get_json(silent=True) or {}

    schedule_id = data.get("schedule_id")
    action = data.get("action")

    if action not in ("start", "end", "cancel"):
        return jsonify(error="Invalid action."), 400

    now = get_philippine_time()

    today = now.strftime("%Y-%m-%d")
    current_time = now.strftime("%H:%M")
    day = (now.weekday() + 1) % 7

    professor_email = session["user"]["email"]

    with db_connection() as cn:

        schedule = cn.execute("""
            SELECT *
            FROM class_schedules
            WHERE schedule_id = ?
            AND professor_email = ?
            AND day_of_week = ?
        """, (
            schedule_id,
            professor_email,
            day
        )).fetchone()

        if not schedule:
            return jsonify(
                error="This class is not assigned to you."
            ), 403

        if not (
            schedule["start_time"]
            <= current_time
            < schedule["end_time"]
        ):
            return jsonify(
                error="Outside the scheduled class time."
            ), 400

        existing = cn.execute("""
            SELECT status
            FROM class_sessions
            WHERE schedule_id = ?
            AND session_date = ?
        """, (schedule_id, today)).fetchone()

        old_status = (
            existing["status"]
            if existing else "reserved"
        )

        if action == "start" and old_status != "reserved":
            return jsonify(error="Cannot start this class."), 409

        if action == "end" and old_status != "occupied":
            return jsonify(error="Class has not started."), 409

        if action == "cancel" and old_status != "reserved":
            return jsonify(error="Cannot cancel this class."), 409

        new_status = {
            "start": "occupied",
            "end": "completed",
            "cancel": "cancelled"
        }[action]

        cn.execute("""
            INSERT INTO class_sessions (
                schedule_id,
                session_date,
                status,
                started_at,
                ended_at
            )
            VALUES (?, ?, ?, ?, ?)

            ON CONFLICT(schedule_id, session_date)
            DO UPDATE SET
                status = excluded.status,
                started_at = COALESCE(
                    excluded.started_at,
                    class_sessions.started_at
                ),
                ended_at = excluded.ended_at
        """, (
            schedule_id,
            today,
            new_status,
            now.isoformat() if action == "start" else None,
            now.isoformat() if action != "start" else None
        ))

    return jsonify(ok=True, status=new_status)
# ==========================================
# PROFESSOR ASSIGNED CLASSES
# ==========================================

@app.route("/api/professor/classes", methods=["GET"])
@professor_api
def api_professor_classes():

    professor_email = session["user"]["email"]

    with db_connection() as cn:

        rows = cn.execute("""
            SELECT
                schedule_id,
                subject,
                day_of_week,
                start_time,
                end_time,
                building,
                floor,
                room_number
            FROM class_schedules
            WHERE professor_email = ?
            ORDER BY day_of_week, start_time
        """, (professor_email,)).fetchall()

    return jsonify([dict(row) for row in rows])

@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))

if __name__ == "__main__":
    app.run(debug=True)