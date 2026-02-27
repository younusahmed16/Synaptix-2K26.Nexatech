import Database from 'better-sqlite3';

const db = new Database('skillbridge.db');

db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student',
    skills TEXT DEFAULT '[]',
    company TEXT DEFAULT '',
    contactPreferences TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS opportunities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    recruiterId INTEGER,
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    description TEXT,
    requiredSkills TEXT NOT NULL DEFAULT '[]',
    FOREIGN KEY(recruiterId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    opportunityId INTEGER,
    score INTEGER,
    skillMatch INTEGER,
    explanation TEXT,
    missingSkills TEXT,
    FOREIGN KEY(userId) REFERENCES users(id),
    FOREIGN KEY(opportunityId) REFERENCES opportunities(id)
  );
`);

// Safely add columns to existing databases
try {
  db.exec('ALTER TABLE users ADD COLUMN company TEXT DEFAULT ""');
} catch (e) {
  // Column likely already exists
}

try {
  db.exec('ALTER TABLE users ADD COLUMN contactPreferences TEXT DEFAULT ""');
} catch (e) {
  // Column likely already exists
}

export default db;
