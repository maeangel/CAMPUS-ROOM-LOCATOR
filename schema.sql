CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    role VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS buildings (
    building_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_name VARCHAR(100),
    building_code VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS floors (
    floor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_id INTEGER,
    floor_number INTEGER,
    FOREIGN KEY (building_id)
        REFERENCES buildings(building_id)
);

CREATE TABLE IF NOT EXISTS rooms (
    rooms_ID INTEGER PRIMARY KEY AUTOINCREMENT,
    floor_id INTEGER,
    room_number VARCHAR(100),
    room_type VARCHAR(100),
    status VARCHAR(100),
    FOREIGN KEY (floor_id)
        REFERENCES floors(floor_id)
);