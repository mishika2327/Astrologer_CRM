'use strict';

/**
 * middlewares/errorHandler.js
 * ───────────────────────────
 * Centralised error handling for the Express application.
 */

// ── 404 Not Found ─────────────────────────────────────────────────────────────
const notFound = (req, res, next) => {
  const err    = new Error(`Page Not Found – ${req.originalUrl}`);
  err.status   = 404;
  next(err);
};

// ── Global Error Handler ──────────────────────────────────────────────────────
// Must have exactly 4 parameters so Express recognises it as an error handler.
const globalErrorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  const status  = err.status || err.statusCode || 500;
  const isDev   = process.env.NODE_ENV === 'development';

  // Log the error
  console.error(`[${new Date().toISOString()}] ${status} – ${err.message}`);
  if (isDev) console.error(err.stack);

  // Sequelize validation errors → 422
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const messages = err.errors.map(e => e.message);
    req.flash('error', messages.join(' '));
    return res.redirect('back');
  }

  // Render a friendly error page
  return res.status(status).render('error', {
    title:   `${status} – ${status === 404 ? 'Not Found' : 'Server Error'}`,
    status,
    message: status === 500 && !isDev ? 'Something went wrong. Please try again later.' : err.message,
    stack:   isDev ? err.stack : null
  });
};

module.exports = { notFound, globalErrorHandler };
