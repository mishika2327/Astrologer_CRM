'use strict';

require('dotenv').config();
const { Sequelize } = require('sequelize');

// ─── Sequelize Instance ───────────────────────────────────────────────────────
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host:    process.env.DB_HOST || 'localhost',
    port:    parseInt(process.env.DB_PORT) || 3306,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,

    pool: {
      max:     10,   // max connections in pool
      min:     0,    // min connections in pool
      acquire: 30000, // max ms to acquire a connection before throwing error
      idle:    10000  // ms a connection can be idle before being released
    },

    define: {
      timestamps:  true,           // adds createdAt / updatedAt automatically
      underscored: true,           // snake_case column names
      freezeTableName: false       // pluralise table names (default behaviour)
    },

    dialectOptions: {
      dateStrings: true,
      typeCast: true
    },

    timezone: '+05:30' // IST (change as needed)
  }
);

// ─── Test Connection ──────────────────────────────────────────────────────────
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅  MySQL connected successfully via Sequelize.');
  } catch (error) {
    console.error('❌  Unable to connect to MySQL:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, testConnection };
