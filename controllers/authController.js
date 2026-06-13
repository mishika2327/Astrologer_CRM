'use strict';

const { User } = require('../models');

// ── GET /auth/login ───────────────────────────────────────────────────────────
exports.getLogin = (req, res) => {
  res.render('auth/login', { title: 'Login' });
};

// ── POST /auth/login ──────────────────────────────────────────────────────────
exports.postLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user including the hashed password (use withPassword scope)
    const user = await User.scope('withPassword').findOne({ where: { email } });

    if (!user || !(await user.validatePassword(password))) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/auth/login');
    }

    // Persist session
    req.session.userId    = user.id;
    req.session.userName  = user.name;
    req.session.userEmail = user.email;
    req.session.userRole  = user.role;

    req.flash('success', `Welcome back, ${user.name}!`);
    return res.redirect('/dashboard');
  } catch (err) {
    console.error('Login error:', err);
    req.flash('error', 'An error occurred. Please try again.');
    return res.redirect('/auth/login');
  }
};

// ── GET /auth/register ────────────────────────────────────────────────────────
exports.getRegister = (req, res) => {
  res.render('auth/register', { title: 'Register' });
};

// ── POST /auth/register ───────────────────────────────────────────────────────
exports.postRegister = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      req.flash('error', 'This email is already registered.');
      return res.redirect('/auth/register');
    }

    await User.create({ name, email, password, role });

    req.flash('success', 'Account created successfully. Please log in.');
    return res.redirect('/auth/login');
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect('/auth/register');
    }
    console.error('Register error:', err);
    req.flash('error', 'Registration failed. Please try again.');
    return res.redirect('/auth/register');
  }
};

// ── GET /auth/logout ──────────────────────────────────────────────────────────
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('Session destroy error:', err);
    res.clearCookie('astro.crm.sid');
    return res.redirect('/auth/login');
  });
};
