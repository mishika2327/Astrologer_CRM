'use strict';

const { Appointment, Customer } = require('../models');
const { Op } = require('sequelize');

const STATUSES = ['pending','confirmed','completed','cancelled','rescheduled'];

// ── GET /appointments ─────────────────────────────────────────────────────────
exports.index = async (req, res, next) => {
  try {
    const page   = Math.max(1, parseInt(req.query.page) || 1);
    const limit  = 10;
    const offset = (page - 1) * limit;
    const status = req.query.status || '';

    const where = status ? { status } : {};

    const { count, rows: appointments } = await Appointment.findAndCountAll({
      where,
      include: [{ association: 'customer', attributes: ['fullName', 'phone'] }],
      order:   [['appointmentDate', 'ASC'], ['appointmentTime', 'ASC']],
      limit,
      offset
    });

    res.render('appointments/index', {
      title:        'Appointments',
      appointments,
      filterStatus: status,
      STATUSES,
      pagination:   { page, totalPages: Math.ceil(count / limit), count }
    });
  } catch (err) { next(err); }
};

// ── GET /appointments/new ─────────────────────────────────────────────────────
exports.create = async (req, res, next) => {
  try {
    const customers = await Customer.findAll({ attributes: ['id', 'fullName'], order: [['fullName', 'ASC']] });
    res.render('appointments/form', { title: 'Book Appointment', appointment: null, customers, STATUSES });
  } catch (err) { next(err); }
};

// ── POST /appointments ────────────────────────────────────────────────────────
exports.store = async (req, res, next) => {
  try {
    const { customerId, appointmentDate, appointmentTime, purpose, status } = req.body;
    await Appointment.create({ customerId, appointmentDate, appointmentTime, purpose, status });
    req.flash('success', 'Appointment booked successfully.');
    return res.redirect('/appointments');
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect('/appointments/new');
    }
    next(err);
  }
};

// ── GET /appointments/:id ─────────────────────────────────────────────────────
exports.show = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id, {
      include: [{ association: 'customer' }]
    });
    if (!appointment) { req.flash('error', 'Appointment not found.'); return res.redirect('/appointments'); }
    res.render('appointments/show', { title: 'Appointment Details', appointment });
  } catch (err) { next(err); }
};

// ── GET /appointments/:id/edit ────────────────────────────────────────────────
exports.edit = async (req, res, next) => {
  try {
    const [appointment, customers] = await Promise.all([
      Appointment.findByPk(req.params.id),
      Customer.findAll({ attributes: ['id', 'fullName'], order: [['fullName', 'ASC']] })
    ]);
    if (!appointment) { req.flash('error', 'Appointment not found.'); return res.redirect('/appointments'); }
    res.render('appointments/form', { title: 'Edit Appointment', appointment, customers, STATUSES });
  } catch (err) { next(err); }
};

// ── PUT /appointments/:id ─────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) { req.flash('error', 'Appointment not found.'); return res.redirect('/appointments'); }

    const { customerId, appointmentDate, appointmentTime, purpose, status } = req.body;
    await appointment.update({ customerId, appointmentDate, appointmentTime, purpose, status });

    req.flash('success', 'Appointment updated.');
    return res.redirect(`/appointments/${appointment.id}`);
  } catch (err) { next(err); }
};

// ── DELETE /appointments/:id ──────────────────────────────────────────────────
exports.destroy = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment) { req.flash('error', 'Appointment not found.'); return res.redirect('/appointments'); }
    await appointment.destroy();
    req.flash('success', 'Appointment deleted.');
    return res.redirect('/appointments');
  } catch (err) { next(err); }
};
