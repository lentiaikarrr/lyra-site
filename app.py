import sqlite3
import os
from flask import Flask, render_template, request, redirect, url_for, g, flash

app = Flask(__name__)
app.secret_key = 'lyra-secret-key-change-me'

DB_PATH = os.path.join(os.path.dirname(__file__), 'lyra.db')


def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop('db', None)
    if db is not None:
        db.close()


def init_db():
    conn = sqlite3.connect(DB_PATH)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            comment TEXT,
            status TEXT DEFAULT 'новая',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    c.execute('''
        CREATE TABLE IF NOT EXISTS subscribers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/submit-request', methods=['POST'])
def submit_request():
    name = request.form.get('name', '').strip()
    phone = request.form.get('phone', '').strip()
    comment = request.form.get('comment', '').strip()

    if not name or not phone:
        return redirect(url_for('index') + '?error=1#contacts')

    db = get_db()
    db.execute(
        'INSERT INTO requests (name, phone, comment) VALUES (?, ?, ?)',
        (name, phone, comment)
    )
    db.commit()

    return redirect(url_for('index') + '?success=1#contacts')


@app.route('/subscribe', methods=['POST'])
def subscribe():
    email = request.form.get('email', '').strip()

    if not email or '@' not in email:
        return redirect(url_for('index') + '?suberror=1')

    db = get_db()
    try:
        db.execute('INSERT INTO subscribers (email) VALUES (?)', (email,))
        db.commit()
    except sqlite3.IntegrityError:
        pass

    return redirect(url_for('index') + '?subsuccess=1')


@app.route('/admin')
def admin():
    db = get_db()
    requests_list = db.execute(
        'SELECT * FROM requests ORDER BY created_at DESC'
    ).fetchall()
    subscribers_list = db.execute(
        'SELECT * FROM subscribers ORDER BY created_at DESC'
    ).fetchall()
    return render_template(
        'admin.html',
        requests=requests_list,
        subscribers=subscribers_list
    )


init_db()

if __name__ == '__main__':
    app.run(debug=True)