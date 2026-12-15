// Central Express error handler.
// Any route that calls next(err) or throws in async code (Express 5 auto-forwards)
// ends up here and gets a consistent JSON error body.

module.exports = (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;

  console.error(`[${req.method} ${req.originalUrl}] ${status} — ${err.message}`);

  res.status(status).json({
    error: err.message || "Internal server error",
  });
};