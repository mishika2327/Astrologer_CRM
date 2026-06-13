'use strict';

/**
 * models/index.js
 * ───────────────
 * Centralises all model imports and defines every Sequelize
 * association in one place so models themselves stay clean.
 */

const User         = require('./User');
const Customer     = require('./Customer');
const Consultation = require('./Consultation');
const Appointment  = require('./Appointment');
const Gemstone     = require('./Gemstone');

// ── Associations ─────────────────────────────────────────────────────────────

// Customer ↔ Consultation  (1 : M)
Customer.hasMany(Consultation, {
  foreignKey: 'customerId',
  as:         'consultations',
  onDelete:   'CASCADE'
});
Consultation.belongsTo(Customer, {
  foreignKey: 'customerId',
  as:         'customer'
});

// Customer ↔ Appointment  (1 : M)
Customer.hasMany(Appointment, {
  foreignKey: 'customerId',
  as:         'appointments',
  onDelete:   'CASCADE'
});
Appointment.belongsTo(Customer, {
  foreignKey: 'customerId',
  as:         'customer'
});

// ── Exports ──────────────────────────────────────────────────────────────────
module.exports = {
  User,
  Customer,
  Consultation,
  Appointment,
  Gemstone
};
