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
users = [
    ("Ethan", "Marcelo", "ethan.marcelo.student@gmail.com", generate_password_hash("Marcelo1234"), "Student"),
    ("Sofia", "Ramirez", "sofia.ramirez.student@gmail.com", generate_password_hash("Ramirez1234"), "Student"),
    ("Adrian", "Villanueva", "adrian.villanueva.prof@gmail.com", generate_password_hash("Villanueva1234"), "Professor"),
    ("Camille", "Reyes", "camille.reyes.prof@gmail.com", generate_password_hash("Reyes1234"), "Professor"),
    ("Nathaniel", "Cruz", "nathaniel.cruz.prof@gmail.com", generate_password_hash("Cruz1234"), "Professor"),
    ("Mariel", "Torres", "mariel.torres.registrar@gmail.com", generate_password_hash("Torres1234"), "Registrar")
]


connection.executemany(
    "INSERT OR IGNORE INTO users (first_name, last_name, email, passwords, roles) VALUES (?, ?, ?, ?, ?)", users
)

# Saves changes
connection.commit()

# Close the connection
connection.close()

print("Database ready: campus.db")