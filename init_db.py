import sqlite3
from werkzeug.security import generate_password_hash
from pathlib import Path

# Creation of database
connection = sqlite3.connect("campus.db")

# Enable foreign keys
connection.execute("PRAGMA foreign_keys = ON")

# Schema.sql connection
with open("schema.sql", "r") as file:
    connection.executescript(file.read())

# Insert Values
students = [
    ("Ethan", "Marcelo", "ethan.marcelo.student@gmail.com", generate_password_hash("Marcelo1234")),
    ("Sofia", "Ramirez", "sofia.ramirez.student@gmail.com", generate_password_hash("Ramirez1234"))
]

professors = [
    ("Adrian", "Villanueva", "adrian.villanueva.prof@gmail.com", generate_password_hash("Villanueva1234")),
    ("Camille", "Reyes", "camille.reyes.prof@gmail.com", generate_password_hash("Reyes1234")),
    ("Nathaniel", "Cruz", "nathaniel.cruz.prof@gmail.com", generate_password_hash("Cruz1234"))
]

connection.executemany(
    "INSERT OR IGNORE INTO students (first_name, last_name, email, passwords) VALUES (?, ?, ?, ?)", students
)

connection.executemany(
    "INSERT OR IGNORE INTO professors (first_name, last_name, email, passwords) VALUES (?, ?, ?, ?)", professors
)

# Saves changes
connection.commit()

# Close the connection
connection.close()
