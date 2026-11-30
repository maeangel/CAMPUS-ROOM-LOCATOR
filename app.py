import sqlite3
from flask import Flask, render_template, request, flash
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.secret_key = 'cvsu_bacoor2026'

# def db_connection():
#    connection = sqlite3.connect("campus.db")
#    connection.row_factory = sqlite3.Row
#    connection.execute("PRAGMA foreign_keys = ON")
#    return connection

# @app.route("/")
# def home():
#    return render_template("index.html")

# @app.route("/login", methods=['POST'])
# def login():

#    email = request.form.get["email", ''].strip()
#    password = request.form.get["password", '']

#    connection = db_connection()

#    users = connection.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()


@app.route('/preview-student')
def preview_student():
    return render_template('student.html')

if __name__ == "__main__":
    app.run(debug=True)