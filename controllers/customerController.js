'use strict';

const { Customer, Consultation, Appointment } = require('../models');
const { Op } = require('sequelize');

// ── GET /customers ────────────────────────────────────────────────────────────
exports.index = async (req, res, next) => {
  try {
    const page     = Math.max(1, parseInt(req.query.page) || 1);
    const limit    = 10;
    const offset   = (page - 1) * limit;
    const search   = req.query.search?.trim() || '';

    const where = search
      ? {
          [Op.or]: [
            { fullName: { [Op.like]: `%${search}%` } },
            { email:    { [Op.like]: `%${search}%` } },
            { phone:    { [Op.like]: `%${search}%` } }
          ]
        }
      : {};

    const { count, rows: customers } = await Customer.findAndCountAll({
      where,
      order:  [['createdAt', 'DESC']],
      limit,
      offset
    });

    const totalPages = Math.ceil(count / limit);

    res.render('customers/index', {
      title: 'Customers',
      customers,
      search,
      pagination: { page, totalPages, count }
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /customers/new ────────────────────────────────────────────────────────
exports.create = (req, res) => {
  res.render('customers/form', { title: 'Add Customer', customer: null });
};

// ── POST /customers ───────────────────────────────────────────────────────────
exports.store = async (req, res, next) => {
  try {
    const { fullName, email, phone, dateOfBirth, birthTime, birthPlace } = req.body;
    await Customer.create({ fullName, email, phone, dateOfBirth, birthTime, birthPlace });
    req.flash('success', `Customer "${fullName}" added successfully.`);
    return res.redirect('/customers');
  } catch (err) {
    if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect('/customers/new');
    }
    next(err);
  }
};

// ── GET /customers/:id ────────────────────────────────────────────────────────
exports.show = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: [
        { association: 'consultations', order: [['consultationDate', 'DESC']], limit: 5 },
        { association: 'appointments',  order: [['appointmentDate',  'DESC']], limit: 5 }
      ]
    });
    if (!customer) { req.flash('error', 'Customer not found.'); return res.redirect('/customers'); }
    res.render('customers/show', { title: customer.fullName, customer });
  } catch (err) {
    next(err);
  }
};

// ── GET /customers/:id/edit ───────────────────────────────────────────────────
exports.edit = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) { req.flash('error', 'Customer not found.'); return res.redirect('/customers'); }
    res.render('customers/form', { title: 'Edit Customer', customer });
  } catch (err) {
    next(err);
  }
};

// ── PUT /customers/:id ────────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) { req.flash('error', 'Customer not found.'); return res.redirect('/customers'); }

    const { fullName, email, phone, dateOfBirth, birthTime, birthPlace } = req.body;
    await customer.update({ fullName, email, phone, dateOfBirth, birthTime, birthPlace });

    req.flash('success', 'Customer updated successfully.');
    return res.redirect(`/customers/${customer.id}`);
  } catch (err) {
    if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect(`/customers/${req.params.id}/edit`);
    }
    next(err);
  }
};

// ── DELETE /customers/:id ─────────────────────────────────────────────────────
exports.destroy = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) { req.flash('error', 'Customer not found.'); return res.redirect('/customers'); }

    const name = customer.fullName;
    await customer.destroy();

    req.flash('success', `Customer "${name}" deleted.`);
    return res.redirect('/customers');
  } catch (err) {
    next(err);
  }
};
