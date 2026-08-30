const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db;

async function initDB() {
  db = await open({
    filename: './database.db',
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS tareas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      completada BOOLEAN DEFAULT 0
    )
  `);

  return db;
}

function getDB() {
  if (!db) throw new Error('La base de datos no ha sido inicializada todavía');
  return db;
}

module.exports = { initDB, getDB };