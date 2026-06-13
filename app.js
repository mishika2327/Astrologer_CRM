'use strict';

// ── Environment ───────────────────────────────────────────────────────────────
require('dotenv').config();

// ── Core Imports ──────────────────────────────────────────────────────────────
const express        = require('express');
const path           = require('path');
const morgan         = require('morgan');
const session        = require('express-session');
const flash          = require('connect-flash');
const methodOverride = require('method-override');
const ejsLayouts     = require('express-ejs-layouts');

// ── Local Imports ─────────────────────────────────────────────────────────────
const { testConnection } = require('./config/database');
const sessionConfig      = require('./config/session');
const globalLocals       = require('./middlewares/locals');
const { notFound, globalErrorHandler } = require('./middlewares/errorHandler');

// ── Routes ────────────────────────────────────────────────────────────────────
const authRoutes  = require('./routes/auth');
const appRoutes   = require('./routes/index');

// ── App Instance ──────────────────────────────────────────────────────────────
const app = express();

// ── View Engine ───────────────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(ejsLayouts);
app.set('layout', 'layouts/main');

// ── Static Files ──────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── Request Parsing ───────────────────────────────────────────────────────────
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(express.json({ limit: '2mb' }));

// ── Method Override (PUT/DELETE via hidden _method field) ─────────────────────
app.use(methodOverride('_method'));

// ── HTTP Request Logger ───────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));
}

// ── Sessions ──────────────────────────────────────────────────────────────────
app.use(session(sessionConfig));

// ── Flash Messages ────────────────────────────────────────────────────────────
app.use(flash());

// ── Global Template Locals ────────────────────────────────────────────────────
app.use(globalLocals);

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/auth', authRoutes);
app.use('/',     appRoutes);

// ── 404 & Error Handlers ──────────────────────────────────────────────────────
app.use(notFound);
app.use(globalErrorHandler);

// ── Bootstrap ─────────────────────────────────────────────────────────────────
const PORT = parseInt(process.env.PORT) || 3000;

const start = async () => {
  await testConnection();

  app.listen(PORT, () => {
    console.log('');
    console.log('╔══════════════════════════════════════════╗');
    console.log(`║  🔮  Astrologer CRM                      ║`);
    console.log(`║  🚀  http://localhost:${PORT}                ║`);
    console.log(`║  📦  Environment: ${(process.env.NODE_ENV || 'development').padEnd(23)}║`);
    console.log('╚══════════════════════════════════════════╝');
    console.log('');
  });
};

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

module.exports = app; // for testing
