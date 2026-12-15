// Loads .env into process.env and exports a typed config object.
// Other modules should `require("./config/env")` instead of touching process.env directly.

require("dotenv").config();

// Warn (don't crash) if the JWT secret is missing — lets Phase 3 servers boot
// before auth is wired up. Phase 4 will make this a hard requirement.
const required = ["JWT_SECRET"];
const missing = required.filter((key) => !process.env[key]);
if (missing.length > 0) {
  console.warn(`⚠️  Missing env vars: ${missing.join(", ")}`);
}

module.exports = {
  PORT: Number(process.env.PORT) || 4000,
  NODE_ENV: process.env.NODE_ENV || "development",
  SERVICE_NAME: process.env.SERVICE_NAME || "service",
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  JWT_SECRET: process.env.JWT_SECRET || "",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  MONGO_URI: process.env.MONGO_URI || "",
  AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL || "http://localhost:4001",
  USER_SERVICE_URL: process.env.USER_SERVICE_URL || "http://localhost:4002",
  CHAT_SERVICE_URL: process.env.CHAT_SERVICE_URL || "http://localhost:4003",
};