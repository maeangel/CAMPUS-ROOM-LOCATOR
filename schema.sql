CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    passwords TEXT NOT NULL,
    roles TEXT NOT NULL,
    program TEXT DEFAULT "-",
    year_level TEXT DEFAULT "-",
    section TEXT DEFAULT "-",
    department TEXT DEFAULT "-"
);

CREATE TABLE IF NOT EXISTS registrations (
    registration_id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    passwords TEXT NOT NULL,
    roles TEXT NOT NULL DEFAULT "To be assigned",
    status_ TEXT NOT NULL DEFAULT "Pending"
);

CREATE TABLE IF NOT EXISTS room_availability (
    building TEXT NOT NULL,
    floor TEXT NOT NULL,
    room_number TEXT NOT NULL,
    is_occupied INTEGER NOT NULL DEFAULT 0,
    updated_by TEXT,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (building, floor, room_number)
);

CREATE TABLE IF NOT EXISTS room_requests (
    request_id INTEGER PRIMARY KEY AUTOINCREMENT,
    requester_email TEXT NOT NULL,
    requester_name TEXT NOT NULL,
    to_email TEXT NOT NULL,
    to_name TEXT NOT NULL,
    building TEXT NOT NULL,
    floor TEXT NOT NULL,
    room_number TEXT NOT NULL,
    room_name TEXT NOT NULL,
    request_date TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    reason TEXT NOT NULL,
    status_ TEXT NOT NULL DEFAULT 'Pending',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    decided_at TEXT
);
CREATE TABLE IF NOT EXISTS class_schedules (
    schedule_id INTEGER PRIMARY KEY AUTOINCREMENT,
    professor_email TEXT NOT NULL,
    day_of_week INTEGER NOT NULL
        CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    subject TEXT NOT NULL,
    building TEXT NOT NULL,
    floor TEXT NOT NULL,
    room_number TEXT NOT NULL,
    FOREIGN KEY (professor_email) REFERENCES users(email),
    CHECK (start_time < end_time),
    UNIQUE (professor_email, day_of_week, start_time)
);

CREATE TABLE IF NOT EXISTS class_sessions (
    session_id INTEGER PRIMARY KEY AUTOINCREMENT,
    schedule_id INTEGER NOT NULL,
    session_date TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'reserved'
        CHECK (status IN (
            'reserved',
            'occupied',
            'completed',
            'cancelled'
        )),
    started_at TEXT,
    ended_at TEXT,
    FOREIGN KEY (schedule_id)
        REFERENCES class_schedules(schedule_id),
    UNIQUE (schedule_id, session_date)
);
CREATE TABLE IF NOT EXISTS room_changes (
    change_id INTEGER PRIMARY KEY AUTOINCREMENT,

    schedule_id INTEGER NOT NULL,

    professor_email TEXT NOT NULL,

    class_date TEXT NOT NULL,

    original_building TEXT NOT NULL,
    original_floor TEXT NOT NULL,
    original_room TEXT NOT NULL,

    new_building TEXT NOT NULL,
    new_floor TEXT NOT NULL,
    new_room TEXT NOT NULL,

    reason TEXT NOT NULL,

    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (schedule_id)
        REFERENCES class_schedules(schedule_id),

    FOREIGN KEY (professor_email)
        REFERENCES users(email),

    UNIQUE (schedule_id, class_date)
);  