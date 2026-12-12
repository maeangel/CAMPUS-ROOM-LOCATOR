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

CREATE TABLE IF NOT EXISTS old_building_rooms (
    room_id INTEGER PRIMARY KEY AUTOINCREMENT,
    floor INTEGER NOT NULL,
    room_number TEXT,
    room_name TEXT NOT NULL,
    room_status TEXT,
    room_type TEXT NOT NULL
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