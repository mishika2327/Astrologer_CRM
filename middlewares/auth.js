'use strict';

/**
 * middlewares/auth.js
 * ───────────────────
 * Guards routes so only authenticated (and correctly-roled) users
 * can access them.
 */

// ── isAuthenticated ───────────────────────────────────────────────────────────
// Ensures the user is logged in before proceeding.
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();
  }

  req.flash('error', 'Please log in to access this page.');
  return res.redirect('/auth/login');
};

// ── isGuest ───────────────────────────────────────────────────────────────────
// Prevents already-logged-in users from revisiting login/register pages.
const isGuest = (req, res, next) => {
  if (req.session && req.session.userId) {
    return res.redirect('/dashboard');
  }
  return next();
};

// ── hasRole ───────────────────────────────────────────────────────────────────
// Factory: creates middleware that allows only the specified role(s).
// Usage: router.get('/admin', hasRole('admin'), handler)
//        router.get('/manage', hasRole(['admin', 'astrologer']), handler)
const hasRole = (roles) => {
  const allowed = Array.isArray(roles) ? roles : [roles];

  return (req, res, next) => {
    if (!req.session || !req.session.userId) {
      req.flash('error', 'Please log in first.');
      return res.redirect('/auth/login');
    }

    if (!allowed.includes(req.session.userRole)) {
      req.flash('error', 'You do not have permission to access this page.');
      return res.redirect('/dashboard');
    }

    return next();
  };
};

// ── isAdmin ───────────────────────────────────────────────────────────────────
const isAdmin = hasRole('admin');

// ── isAdminOrAstrologer ───────────────────────────────────────────────────────
const isAdminOrAstrologer = hasRole(['admin', 'astrologer']);

module.exports = {
  isAuthenticated,
  isGuest,
  hasRole,
  isAdmin,
  isAdminOrAstrologer
};
