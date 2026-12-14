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