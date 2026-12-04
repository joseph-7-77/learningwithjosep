const path = require("node:path");

for (const envPath of [
  path.join(__dirname, ".env"),
  path.join(__dirname, "backend", ".env")
]) {
  try {
    process.loadEnvFile(envPath);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

const { createApp } = require("./backend/server");

if (require.main === module) {
  try {
    const { app } = createApp();
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => {
      console.log(`Website is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { createApp };
