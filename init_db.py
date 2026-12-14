import os
import sqlite3
from werkzeug.security import generate_password_hash

# Always use the files that sit next to this script
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Creation of database
connection = sqlite3.connect(os.path.join(BASE_DIR, "campus.db"))

# Enable foreign keys
connection.execute("PRAGMA foreign_keys = ON")

# Schema.sql connection
with open(os.path.join(BASE_DIR, "schema.sql"), "r") as file:
    connection.executescript(file.read())
# Insert Values (first_name, last_name, email, passwords, roles)
users = users = [
    ("John Carlo", "Rodenas", "carlo.rodenas@cvsu.edu",
     generate_password_hash("Carlo123"), "Student"),

    ("Neil Brian", "Buesas", "neil.buesas@cvsu.edu",
     generate_password_hash("Neil123"), "Student"),

    ("Precious Anne", "Tablatin", "precious.tablatin@cvsu.edu",
     generate_password_hash("Precious123"), "Professor"),

    ("Angel Mae", "Purgatorio", "angelmae.purgatorio@cvsu.edu",
     generate_password_hash("Angel123"), "Professor"),

    ("Almarie", "Crisologo", "almarie.crisologo@cvsu.edu",
     generate_password_hash("Almarie123"), "Professor"),

    ("Venice", "Gammad", "venice.gammad@cvsu.edu",
     generate_password_hash("Venice123"), "Registrar")
]
# Remove old pre-registered demo accounts
connection.execute("""
    DELETE FROM users
    WHERE email IN (
        'ethan.marcelo.student@gmail.com',
        'sofia.ramirez.student@gmail.com',
        'adrian.villanueva.prof@gmail.com',
        'camille.reyes.prof@gmail.com',
        'nathaniel.cruz.prof@gmail.com',
        'mariel.torres.registrar@gmail.com',
        'paulasmith.student@gmail.com'
    )
""")

connection.execute("""
    DELETE FROM registrations
    WHERE email IN (
        'paulasmith.student@gmail.com'
    )
""")

connection.execute("""
    DROP TABLE IF EXISTS old_building_rooms
""")

connection.executemany(
    "INSERT OR IGNORE INTO users (first_name, last_name, email, passwords, roles) VALUES (?, ?, ?, ?, ?)", users
)

# Saves changes
connection.commit()

# Close the connection
connection.close()

print("Database ready: campus.db")