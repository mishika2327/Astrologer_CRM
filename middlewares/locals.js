'use strict';

/**
 * middlewares/locals.js
 * ─────────────────────
 * Injects commonly-needed data into res.locals so every EJS view
 * can access it without explicit passing from controllers.
 */

const globalLocals = (req, res, next) => {
  // Flash messages
  res.locals.success  = req.flash('success');
  res.locals.error    = req.flash('error');
  res.locals.info     = req.flash('info');
  res.locals.warning  = req.flash('warning');

  // Recovered form data (after validation failure)
  const raw = req.flash('formData')[0];
  res.locals.formData = raw ? JSON.parse(raw) : {};

  // Logged-in user snapshot
  res.locals.currentUser = req.session.userId
    ? {
        id:    req.session.userId,
        name:  req.session.userName,
        email: req.session.userEmail,
        role:  req.session.userRole
      }
    : null;

  // App meta
  res.locals.appName    = process.env.APP_NAME || 'Astrologer CRM';
  res.locals.currentUrl = req.originalUrl;

  next();
};

module.exports = globalLocals;
