#!/usr/bin/env node

import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create test database
const dbPath = path.join(__dirname, 'test_db', 'database.sqlite');
const db = new Database(dbPath);

// Create tables with Bear's schema
db.exec(`
  CREATE TABLE ZSFNOTE (
    Z_PK INTEGER PRIMARY KEY,
    ZUNIQUEIDENTIFIER TEXT UNIQUE,
    ZTITLE TEXT,
    ZTEXT TEXT,
    ZTRASHED INTEGER DEFAULT 0,
    ZCREATIONDATE REAL,
    ZMODIFICATIONDATE REAL
  );

  CREATE TABLE ZSFNOTETAG (
    Z_PK INTEGER PRIMARY KEY,
    ZTITLE TEXT
  );

  CREATE TABLE Z_5TAGS (
    Z_5NOTES INTEGER,
    Z_13TAGS INTEGER
  );
`);

// Insert test data
const currentTime = Date.now() / 1000; // Bear uses Unix timestamp

// Insert test notes
const insertNote = db.prepare(`
  INSERT INTO ZSFNOTE (Z_PK, ZUNIQUEIDENTIFIER, ZTITLE, ZTEXT, ZTRASHED, ZCREATIONDATE, ZMODIFICATIONDATE)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

insertNote.run(1, 'test-note-1', 'Test Note 1', 'This is a test note for MCP testing.', 0, currentTime, currentTime);
insertNote.run(2, 'test-note-2', 'Meeting Notes', 'Meeting with team about project planning.', 0, currentTime, currentTime);

// Insert test tags
const insertTag = db.prepare(`
  INSERT INTO ZSFNOTETAG (Z_PK, ZTITLE)
  VALUES (?, ?)
`);

insertTag.run(1, 'work');
insertTag.run(2, 'meeting');

// Link notes to tags
const insertNoteTag = db.prepare(`
  INSERT INTO Z_5TAGS (Z_5NOTES, Z_13TAGS)
  VALUES (?, ?)
`);

insertNoteTag.run(1, 1); // Note 1 -> work tag
insertNoteTag.run(2, 2); // Note 2 -> meeting tag

console.log('Test database created successfully at:', dbPath);
db.close();