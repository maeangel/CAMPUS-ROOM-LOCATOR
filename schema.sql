CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    passwords VARCHAR(255) NOT NULL,
    roles VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS buildings (
    building_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_name VARCHAR(100) NOT NULL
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
    room_number VARCHAR(100),
    room_type VARCHAR(100) NOT NULL,
    room_status VARCHAR(100),
    FOREIGN KEY (floor_id)
        REFERENCES floors(floor_id)
);
