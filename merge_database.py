import sqlite3

db = sqlite3.connect("campus.db")
db.execute("PRAGMA foreign_keys = ON")

tables = [
    "old_building_rooms",
    "class_schedules",
    "class_sessions",
    "room_changes"
]

try:
    db.execute(
        "ATTACH DATABASE ? AS backup",
        ("../campus_before_merge.db",)
    )

    with db:
        for table in tables:
            schema = db.execute(
                "SELECT sql FROM backup.sqlite_master WHERE name = ?",
                (table,)
            ).fetchone()

            db.execute(schema[0])

            db.execute(
                f"INSERT INTO main.{table} "
                f"SELECT * FROM backup.{table}"
            )

            print(f"Successfully copied: {table}")

    print("Database merge successful!")

except Exception as e:
    print("Database merge failed:", e)

finally:
    db.close()