const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const defaultDatabasePath = path.join(__dirname, "..", "data", "app.sqlite");

function getDatabasePath() {
  const configuredPath = process.env.DATABASE_PATH || defaultDatabasePath;
  if (configuredPath === ":memory:") {
    throw new Error("Database backup and restore require a file-based SQLite database.");
  }
  return path.resolve(configuredPath);
}

function databaseIntegrity(database) {
  const result = database.prepare("PRAGMA integrity_check").get();
  if (!result || result.integrity_check !== "ok") {
    throw new Error("SQLite integrity check failed.");
  }
}

function copyDatabase(sourcePath, destinationPath) {
  const source = path.resolve(sourcePath);
  const destination = path.resolve(destinationPath);
  if (source.toLowerCase() === destination.toLowerCase()) {
    throw new Error("Source and destination database paths must be different.");
  }
  if (!fs.existsSync(source)) {
    throw new Error(`Source database was not found: ${source}`);
  }
  if (fs.existsSync(destination)) {
    throw new Error(`Destination already exists; refusing to overwrite it: ${destination}`);
  }

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  let sourceDatabase;
  let createdDestination = false;
  try {
    sourceDatabase = new DatabaseSync(source, { readOnly: true });
    databaseIntegrity(sourceDatabase);
    createdDestination = true;
    sourceDatabase.prepare("VACUUM INTO ?").run(destination);
    fs.chmodSync(destination, 0o600);

    const copiedDatabase = new DatabaseSync(destination, { readOnly: true });
    try {
      databaseIntegrity(copiedDatabase);
    } finally {
      copiedDatabase.close();
    }
  } catch (error) {
    if (createdDestination) fs.rmSync(destination, { force: true });
    throw error;
  } finally {
    if (sourceDatabase) sourceDatabase.close();
  }
}

function timestampForFileName() {
  return new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function run(args) {
  const [command, ...parameters] = args;

  if (command === "backup") {
    if (parameters.length > 1) throw new Error("Usage: node scripts/database.js backup [output-file]");
    const source = getDatabasePath();
    const destination = parameters[0]
      ? path.resolve(parameters[0])
      : path.join(__dirname, "..", "backups", `app-${timestampForFileName()}.sqlite`);
    copyDatabase(source, destination);
    console.log(`Database backup created: ${destination}`);
    return;
  }

  if (command === "restore") {
    if (parameters.length !== 2) {
      throw new Error("Usage: node scripts/database.js restore <backup-file> <new-database-file>");
    }
    const [backupPath, newDatabasePath] = parameters.map(value => path.resolve(value));
    copyDatabase(backupPath, newDatabasePath);
    console.log(`Database restored to new file: ${path.resolve(newDatabasePath)}`);
    return;
  }

  throw new Error(
    "Usage: node scripts/database.js backup [output-file] | restore <backup-file> <new-database-file>"
  );
}

if (require.main === module) {
  try {
    run(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { copyDatabase };
