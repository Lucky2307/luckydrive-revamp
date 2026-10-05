import { Database } from "bun:sqlite";

const DB_PATH = process.env.DB_PATH;

if (!DB_PATH)
	throw new Error(
		"DB_PATH is not set"
	);

export class User {
	id!: number;
	username!: string;
	password!: string;
	size_limit!: number;
};

export class Session {
	user_id!: number;
	access_token!: string;
	expires_at!: string;
};

export const db = new Database(DB_PATH, { create: true });

db.run(`
	CREATE TABLE IF NOT EXISTS users (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		username TEXT NOT NULL,
		password TEXT NOT NULL,
		size_limit INTEGER NOT NULL
	);`);

db.run(`
	CREATE TABLE IF NOT EXISTS sessions (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		user_id INTEGER,
		access_token TEXT,
		expires_at TEXT,
		FOREIGN KEY(user_id) REFERENCES users(id)
	);`);

db.run(`
	INSERT OR REPLACE INTO users (id, username, password, size_limit)
	VALUES (
		1,
		'admin',
		'$argon2id$v=19$m=65536,t=2,p=1$ddbcyBcbAcagei7wSkZFiouX6TqnUQHmTyS5mxGCzeM$+3OIaFatZ3n6LtMhUlfWbgJyNp7h8/oIsLK+LzZO+WI',
		1024
	);`)