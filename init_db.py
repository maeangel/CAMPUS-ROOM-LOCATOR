import sqlite3
from pathlib import Path

connection = sqlite3.connect("campus.db")

connection.execute("PRAGMA foreign_keys = ON")