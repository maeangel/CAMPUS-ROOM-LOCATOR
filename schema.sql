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

CREATE TABLE IF NOT EXISTS buildings (
    building_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS floors (
    floor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_id INTEGER NOT NULL,
    floor_number INTEGER NOT NULL,
    FOREIGN KEY (building_id)
        REFERENCES buildings(building_id)
);

CREATE TABLE IF NOT EXISTS rooms (
    rooms_ID INTEGER PRIMARY KEY AUTOINCREMENT,
    floor_id INTEGER NOT NULL,
    room_number TEXT,
    room_type TEXT NOT NULL,
    room_status TEXT,
    FOREIGN KEY (floor_id)
        REFERENCES floors(floor_id)
);

CREATE TABLE IF NOT EXISTS registrations (
    registration_id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    passwords TEXT NOT NULL,
    roles TEXT NOT NULL DEFAULT "To be assigned",
    status_ TEXT NOT NULL DEFAULT "Pending"
)