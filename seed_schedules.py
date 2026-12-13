import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "campus.db"

professor_schedules = {

    "precious.tablatin@cvsu.edu": [
        (1, "09:00", "11:00", "COSC 70 - 2-1", "301"),
        (1, "15:00", "17:00", "DCIT 22 - 1-4", "CL1"),

        (4, "07:00", "09:00", "DCIT 22 - 1-1", "CL3"),
        (4, "13:00", "15:00", "COSC 70 - 2-2", "107"),
        (4, "17:00", "19:00", "DCIT 22 - 1-1", "302"),

        (5, "09:00", "11:00", "COSC 70 - 3-1", "304"),
        (5, "15:00", "17:00", "DCIT 22 - 1-5", "CL4"),

        (6, "07:00", "09:00", "DCIT 22 - 1-2", "CL1"),
        (6, "13:00", "15:00", "DCIT 22 - 1-3", "CL2")
    ],

    "almarie.crisologo@cvsu.edu": [
        (1, "09:00", "11:00", "COSC 75 - 3-1", "204"),
        (1, "15:00", "17:00", "COSC 80 - 3-4", "CL3"),

        (4, "07:00", "09:00", "COSC 80 - 3-1", "203"),
        (4, "13:00", "15:00", "COSC 75 - 3-3", "CL2"),
        (4, "17:00", "19:00", "COSC 75 - 3-4", "203"),

        (5, "09:00", "11:00", "COSC 75 - 3-2", "205"),
        (5, "17:00", "19:00", "COSC 80 - 3-5", "CL4"),

        (6, "09:00", "11:00", "COSC 80 - 3-2", "206"),
        (6, "13:00", "15:00", "COSC 80 - 3-3", "CL1")
    ],

    "angelmae.purgatorio@cvsu.edu": [
        (2, "07:00", "09:00", "ITEC 50 - 1-1", "304"),
        (2, "13:00", "15:00", "DCIT 24 - 2-3", "107"),
        (2, "17:00", "19:00", "ITEC 50 - 1-1", "301"),

        (3, "09:00", "11:00", "DCIT 24 - 2-1", "301"),
        (3, "15:00", "17:00", "ITEC 50 - 1-4", "302"),

        (4, "07:00", "09:00", "ITEC 50 - 1-2", "CL1"),
        (4, "13:00", "15:00", "DCIT 24 - 2-4", "CL4"),
        (4, "17:00", "19:00", "DCIT 24 - 2-1", "304"),

        (5, "09:00", "11:00", "DCIT 24 - 2-2", "CL3"),
        (5, "15:00", "17:00", "ITEC 50 - 1-5", "CL1"),

        (6, "07:00", "09:00", "ITEC 50 - 1-3", "307"),
        (6, "13:00", "15:00", "DCIT 24 - 2-5", "302")
    ]
}


def get_room_location(room):

    special_rooms = {
        "CL1": ("OLD BUILDING", "Third Floor", "ROOM 1"),
        "CL2": ("OLD BUILDING", "Third Floor", "ROOM 2"),
        "CL3": ("OLD BUILDING", "Third Floor", "ROOM 3"),
        "CL4": ("NEW BUILDING", "Third Floor", "CL4"),
        "CL5": ("NEW BUILDING", "Third Floor", "CL5"),
        "107": ("CAMPUS GROUNDS", "Ground Floor", "107")
    }

    if room in special_rooms:
        return special_rooms[room]

    if room.startswith("2"):
        return "OLD BUILDING", "Second Floor", room

    if room.startswith("3"):
        return "OLD BUILDING", "Third Floor", room

    if room.startswith("4"):
        return "OLD BUILDING", "Fourth Floor", room

    raise ValueError(f"Unknown room: {room}")


if not DB_PATH.exists():
    raise FileNotFoundError("campus.db not found.")

connection = sqlite3.connect(DB_PATH)
connection.execute("PRAGMA foreign_keys = ON")

try:
    with connection:

        for email, schedules in professor_schedules.items():

            for day, start, end, subject, room in schedules:

                building, floor, room_number = get_room_location(room)

                connection.execute("""
                    INSERT INTO class_schedules (
                        professor_email,
                        day_of_week,
                        start_time,
                        end_time,
                        subject,
                        building,
                        floor,
                        room_number
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    ON CONFLICT (
                        professor_email,
                        day_of_week,
                        start_time
                    ) DO NOTHING
                """, (
                    email,
                    day,
                    start,
                    end,
                    subject,
                    building,
                    floor,
                    room_number
                ))

    print("Professor schedules imported successfully!")

    rows = connection.execute("""
        SELECT professor_email, COUNT(*)
        FROM class_schedules
        GROUP BY professor_email
    """).fetchall()

    for email, count in rows:
        print(f"{email}: {count} classes")

    total = connection.execute(
        "SELECT COUNT(*) FROM class_schedules"
    ).fetchone()[0]

    print(f"\nTotal scheduled classes: {total}")

finally:
    connection.close()