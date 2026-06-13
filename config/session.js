'use strict';

require('dotenv').config();

const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'fallback_secret_change_me',

  resave: false,            // don't save session if not modified
  saveUninitialized: false, // don't create session until something is stored

  cookie: {
    secure:   process.env.NODE_ENV === 'production', // HTTPS only in prod
    httpOnly: true,                                  // not accessible via JS
    maxAge:   parseInt(process.env.SESSION_MAX_AGE) || 86400000 // 24 h
  },

  name: 'astro.crm.sid' // custom cookie name (hides default connect.sid)
};

module.exports = sessionConfig;
