import os
import sqlite3
from functools import wraps
from flask import Flask, render_template, request, flash, redirect, url_for, session
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.secret_key = os.environ.get('cvsu_bacoor2026', "dev-only-key-change-me")

# Always use the campus.db that sits next to app.py
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "campus.db")


def db_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def role_required(role):
    """Only a logged-in user with this role can open the page."""
    def decorator(view):
        @wraps(view)
        def wrapper(*args, **kwargs):
            user = session.get("user")
            if not user:
                return redirect(url_for("home"))
            if user["role"] != role:
                return redirect(url_for("dashboard"))  # send them to THEIR own page
            return view(*args, **kwargs)
        return wrapper
    return decorator


@app.after_request
def no_cache(response):
    # so the Back button can't show a protected page after logout
    response.headers["Cache-Control"] = "no-store"
    return response


@app.route("/")
def home():
    if "user" in session:
        return redirect(url_for("dashboard"))
    return render_template("index.html")


@app.route("/login", methods=['POST'])
def login():
    email = request.form.get("email", '').strip().lower()
    password = request.form.get("password", '')

    connection = db_connection()
    user = connection.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
    connection.close()

    if user is None or not check_password_hash(user["passwords"], password):
        flash("Incorrect email or password.")
        return redirect(url_for("home"))

    session.clear()
    session["user"] = {
        "email": user["email"],
        "name": f'{user["first_name"]} {user["last_name"]}',
        "role": user["roles"],
    }
    return redirect(url_for("dashboard"))


@app.route("/dashboard")
def dashboard():
    user = session.get("user")
    if not user:
        return redirect(url_for("home"))
    if user["role"] == "Professor":
        return redirect(url_for("professor_page"))
    return redirect(url_for("student_page"))


@app.route("/student")
@role_required("Student")
def student_page():
    return render_template("student.html", user=session["user"])


@app.route("/professor")
@role_required("Professor")
def professor_page():
    return render_template("professor.html", user=session["user"])


@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=False)