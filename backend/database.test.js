const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, test } = require("node:test");
const { DatabaseSync } = require("node:sqlite");

const backendDirectory = __dirname;
const scriptPath = path.join(backendDirectory, "scripts", "database.js");
const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "learning-with-joseph-backup-test-"));

after(() => {
  fs.rmSync(temporaryDirectory, { recursive: true, force: true });
});

function runDatabaseCommand(args, sourcePath) {
  return execFileSync(process.execPath, [scriptPath, ...args], {
    cwd: backendDirectory,
    env: { ...process.env, DATABASE_PATH: sourcePath },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"]
  });
}

test("backup snapshots SQLite data and restore writes a new verified database", () => {
  const sourcePath = path.join(temporaryDirectory, "source.sqlite");
  const backupPath = path.join(temporaryDirectory, "backups", "snapshot.sqlite");
  const restoredPath = path.join(temporaryDirectory, "restored", "app.sqlite");
  const source = new DatabaseSync(sourcePath);
  source.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
    INSERT INTO learners (name) VALUES ('Saved learner');
  `);

  try {
    runDatabaseCommand(["backup", backupPath], sourcePath);
    const backup = new DatabaseSync(backupPath, { readOnly: true });
    assert.equal(backup.prepare("SELECT name FROM learners").get().name, "Saved learner");
    backup.close();
  } finally {
    source.close();
  }

  runDatabaseCommand(["restore", backupPath, restoredPath], sourcePath);
  const restored = new DatabaseSync(restoredPath, { readOnly: true });
  assert.equal(restored.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
  assert.equal(restored.prepare("SELECT name FROM learners").get().name, "Saved learner");
  restored.close();

  assert.throws(
    () => runDatabaseCommand(["restore", backupPath, restoredPath], sourcePath),
    /Destination already exists/
  );
});

test("restore rejects a corrupt backup without creating the destination", () => {
  const corruptBackup = path.join(temporaryDirectory, "corrupt.sqlite");
  const destination = path.join(temporaryDirectory, "should-not-exist.sqlite");
  fs.writeFileSync(corruptBackup, "not a SQLite database");

  assert.throws(
    () => runDatabaseCommand(["restore", corruptBackup, destination], corruptBackup),
    /file is not a database/
  );
  assert.equal(fs.existsSync(destination), false);
});
