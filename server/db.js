const path = require('path');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

// Opens (or creates) server/data/students.db
let db;
async function getDb() {
  if (!db) {
    db = await open({
      filename: path.join(__dirname, 'data', 'students.db'),
      driver: sqlite3.Database,
    });

    // Create users table if it doesn't exist
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }
  return db;
}

module.exports = { getDb };
