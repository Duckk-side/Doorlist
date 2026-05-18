import { v4 as uuidv4 } from "uuid";
import { EventData } from "./types";

const usePostgres = !!process.env.DATABASE_URL;

async function getPool() {
  const { neon } = await import("@neondatabase/serverless");
  return neon(process.env.DATABASE_URL!);
}

function getSqlite() {
  const Database = require("better-sqlite3");
  const path = require("path");
  const dbPath = path.join(process.cwd(), "doorlist.db");
  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      hosts TEXT NOT NULL DEFAULT '[]',
      start_time TEXT NOT NULL,
      end_time TEXT,
      location TEXT,
      description TEXT,
      cover_image_url TEXT NOT NULL DEFAULT 'https://picsum.photos/seed/default/800/600',
      emoji TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
  return db;
}

export async function initPostgres() {
  const sql = await getPool();
  await sql`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      hosts TEXT NOT NULL DEFAULT '[]',
      start_time TEXT NOT NULL,
      end_time TEXT,
      location TEXT,
      description TEXT,
      cover_image_url TEXT NOT NULL DEFAULT 'https://picsum.photos/seed/default/800/600',
      emoji TEXT,
      created_at TEXT NOT NULL DEFAULT (now()::text)
    )
  `;
}

export async function createEvent(
  data: Omit<EventData, "id" | "created_at">,
): Promise<EventData> {
  const id = uuidv4();
  const created_at = new Date().toISOString();

  if (usePostgres) {
    const sql = await getPool();
    await initPostgres();
    await sql`
      INSERT INTO events (id, title, hosts, start_time, end_time, location, description, cover_image_url, emoji, created_at)
      VALUES (${id}, ${data.title}, ${JSON.stringify(data.hosts)}, ${data.start_time}, ${data.end_time ?? null}, ${data.location ?? null}, ${data.description ?? null}, ${data.cover_image_url}, ${data.emoji ?? null}, ${created_at})
    `;
  } else {
    const db = getSqlite();
    db.prepare(`
      INSERT INTO events (id, title, hosts, start_time, end_time, location, description, cover_image_url, emoji, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id, data.title, JSON.stringify(data.hosts), data.start_time,
      data.end_time ?? null, data.location ?? null, data.description ?? null,
      data.cover_image_url, data.emoji ?? null, created_at,
    );
    db.close();
  }

  return { ...data, id, created_at };
}

export async function getEvent(id: string): Promise<EventData | null> {
  if (usePostgres) {
    const sql = await getPool();
    await initPostgres();
    const rows = await sql`SELECT * FROM events WHERE id = ${id}`;
    if (!rows.length) return null;
    const row = rows[0];
    return {
      id: row.id,
      title: row.title,
      hosts: typeof row.hosts === "string" ? JSON.parse(row.hosts) : row.hosts,
      start_time: row.start_time,
      end_time: row.end_time ?? null,
      location: row.location ?? null,
      description: row.description ?? null,
      cover_image_url: row.cover_image_url,
      emoji: row.emoji ?? null,
      created_at: row.created_at,
    };
  }

  const db = getSqlite();
  const row = db.prepare("SELECT * FROM events WHERE id = ?").get(id) as
    | Record<string, string>
    | undefined;
  db.close();
  if (!row) return null;

  return {
    id: row.id,
    title: row.title,
    hosts: JSON.parse(row.hosts),
    start_time: row.start_time,
    end_time: row.end_time ?? null,
    location: row.location ?? null,
    description: row.description ?? null,
    cover_image_url: row.cover_image_url,
    emoji: row.emoji ?? null,
    created_at: row.created_at,
  };
}
