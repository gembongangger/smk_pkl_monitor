import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdirSync, readFileSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, '../../sqlite.db');
const migrationsFolder = join(__dirname, '../../drizzle');

const sqlite = new Database(dbPath);
sqlite.pragma('journal_mode = WAL');

// Get all migration files
const migrationFiles = readdirSync(migrationsFolder)
  .filter(f => f.endsWith('.sql'))
  .sort();

console.log('Running migrations...');

for (const file of migrationFiles) {
  console.log(`Applying ${file}...`);
  const sql = readFileSync(join(migrationsFolder, file), 'utf-8');
  
  // Split by semicolon and execute each statement
  const statements = sql.split(';').filter(s => s.trim() && !s.trim().startsWith('--'));
  
  for (const statement of statements) {
    try {
      sqlite.exec(statement);
    } catch (error: any) {
      if (!error.message.includes('empty statement')) {
        console.error(`Error in ${file}:`, error.message);
      }
    }
  }
}

console.log('✅ Migration completed successfully!');
sqlite.close();
