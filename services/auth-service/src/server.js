const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const env = require("./config/env");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// --- Security & parsing middleware (order matters) ---
app.use(helmet());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(morgan("dev"));

// Basic rate limiting: 300 requests per 15 minutes per IP.
// Enough for development; tighten per-route later.
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// --- Health check ---
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: env.SERVICE_NAME,
    timestamp: new Date().toISOString(),
  });
});

// --- 404 fallback (must come after all routes, before errorHandler) ---
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// --- Central error handler (must be the LAST app.use) ---
app.use(errorHandler);

// --- Start listening ---
const server = app.listen(env.PORT, () => {
  console.log(`✅ ${env.SERVICE_NAME} listening on http://localhost:${env.PORT}`);
});

// --- Graceful shutdown (lets Docker / Ctrl+C stop cleanly) ---
process.on("SIGTERM", () => {
  console.log(`🛑 ${env.SERVICE_NAME} shutting down...`);
  server.close(() => process.exit(0));
});
process.on("SIGINT", () => {
  console.log(`🛑 ${env.SERVICE_NAME} shutting down...`);
  server.close(() => process.exit(0));
});