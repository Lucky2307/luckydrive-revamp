import { Database } from "bun:sqlite";

const DB_PATH = process.env.DB_PATH;

if (!DB_PATH)
	throw new Error(
		"DB_PATH is not set"
	);

export const db = new Database(DB_PATH, { create: true });

db.run("CREATE TABLE IF NOT EXISTS user (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, token TEXT, code TEXT)");