import sqlite3
from pathlib import Path
from datetime import datetime

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "campus.db"
SCHEMA_PATH = BASE_DIR / "schema.sql"

if not DB_PATH.exists():
    raise FileNotFoundError("campus.db not found.")

backup_path = BASE_DIR / (
    "campus_backup_"
    + datetime.now().strftime("%Y%m%d_%H%M%S")
    + ".db.bak"
)

connection = sqlite3.connect(DB_PATH)

try:
    connection.execute("PRAGMA foreign_keys = ON")

    # Backup existing database
    with sqlite3.connect(backup_path) as backup:
        connection.backup(backup)

    # Apply updated schema
    schema = SCHEMA_PATH.read_text(encoding="utf-8")
    connection.executescript(schema)
    connection.commit()

    # Verify new tables
    tables = connection.execute(
        "SELECT name FROM sqlite_master WHERE type='table'"
    ).fetchall()

    print("Database migration successful!")
    print("Backup created:", backup_path.name)

    print("\nExisting tables:")
    for table in tables:
        print("-", table[0])

finally:
    connection.close()