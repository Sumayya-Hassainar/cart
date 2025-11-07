// db.js
const Database = require("better-sqlite3");
const db = new Database("./data.db");

// Create tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT,
    price REAL,
    image TEXT
  );

  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER,
    qty INTEGER
  );
`);

// Helpers
const run = (query, params = []) => db.prepare(query).run(params);
const all = (query, params = []) => db.prepare(query).all(params);
const get = (query, params = []) => db.prepare(query).get(params);

module.exports = { db, run, all, get };
