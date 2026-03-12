const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const initDb = () => {
    db.serialize(() => {
        // Users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('worker', 'business', 'admin')),
            location TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Worker Profiles table
        db.run(`CREATE TABLE IF NOT EXISTS worker_profiles (
            user_id INTEGER PRIMARY KEY,
            bio TEXT,
            skills TEXT, -- Comma-separated or JSON string
            experience TEXT,
            photo_urls TEXT, -- JSON string
            verified_status TEXT DEFAULT 'pending' CHECK(verified_status IN ('pending', 'verified', 'rejected')),
            reputation_score REAL DEFAULT 0,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )`);

        // Jobs table
        db.run(`CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            business_id INTEGER,
            title TEXT NOT NULL,
            description TEXT,
            location TEXT,
            required_skills TEXT,
            budget TEXT,
            status TEXT DEFAULT 'open' CHECK(status IN ('open', 'in-progress', 'completed', 'cancelled')),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (business_id) REFERENCES users(id) ON DELETE CASCADE
        )`);

        // Applications table
        db.run(`CREATE TABLE IF NOT EXISTS applications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            job_id INTEGER,
            worker_id INTEGER,
            status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'accepted', 'rejected')),
            applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
            FOREIGN KEY (worker_id) REFERENCES users(id) ON DELETE CASCADE
        )`);

        // Ratings table
        db.run(`CREATE TABLE IF NOT EXISTS ratings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            job_id INTEGER,
            worker_id INTEGER,
            business_id INTEGER,
            rating_score INTEGER CHECK(rating_score BETWEEN 1 AND 5),
            comment TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
            FOREIGN KEY (worker_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (business_id) REFERENCES users(id) ON DELETE CASCADE
        )`);

        console.log('Database initialized successfully.');
    });
};

module.exports = { db, initDb };
