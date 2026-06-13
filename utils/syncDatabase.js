'use strict';

require('dotenv').config();
const { sequelize, testConnection } = require('../config/database');
require('../models'); // loads all models + associations

const syncDatabase = async () => {
  await testConnection();

  // alter: true updates existing tables without dropping data
  // Use force: true ONLY in development to wipe and rebuild
  const opts = process.argv.includes('--force')
    ? { force: true }
    : { alter: true };

  await sequelize.sync(opts);
  console.log(`✅  Database synced (${JSON.stringify(opts)}).`);
  process.exit(0);
};

syncDatabase().catch(err => {
  console.error('❌  Sync failed:', err);
  process.exit(1);
});
