'use strict';

const { Consultation, Customer } = require('../models');

const TYPES    = ['natal_chart','transit','compatibility','career','health','relationship','general','remedies'];
const STATUSES = ['scheduled','completed','cancelled','no_show'];

// ── GET /consultations ────────────────────────────────────────────────────────
exports.index = async (req, res, next) => {
  try {
    const page   = Math.max(1, parseInt(req.query.page) || 1);
    const limit  = 10;
    const offset = (page - 1) * limit;

    const { count, rows: consultations } = await Consultation.findAndCountAll({
      include: [{ association: 'customer', attributes: ['fullName'] }],
      order:   [['consultationDate', 'DESC']],
      limit,
      offset
    });

    res.render('consultations/index', {
      title:       'Consultations',
      consultations,
      pagination:  { page, totalPages: Math.ceil(count / limit), count }
    });
  } catch (err) {
    next(err);
  }
};

// ── GET /consultations/new ────────────────────────────────────────────────────
exports.create = async (req, res, next) => {
  try {
    const customers = await Customer.findAll({ attributes: ['id', 'fullName'], order: [['fullName', 'ASC']] });
    res.render('consultations/form', { title: 'Add Consultation', consultation: null, customers, TYPES, STATUSES });
  } catch (err) { next(err); }
};

// ── POST /consultations ───────────────────────────────────────────────────────
exports.store = async (req, res, next) => {
  try {
    const { customerId, astrologerName, consultationDate, consultationType, notes, status } = req.body;
    await Consultation.create({ customerId, astrologerName, consultationDate, consultationType, notes, status });
    req.flash('success', 'Consultation recorded successfully.');
    return res.redirect('/consultations');
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      req.flash('error', err.errors.map(e => e.message).join(' | '));
      return res.redirect('/consultations/new');
    }
    next(err);
  }
};

// ── GET /consultations/:id ────────────────────────────────────────────────────
exports.show = async (req, res, next) => {
  try {
    const consultation = await Consultation.findByPk(req.params.id, {
      include: [{ association: 'customer' }]
    });
    if (!consultation) { req.flash('error', 'Consultation not found.'); return res.redirect('/consultations'); }
    res.render('consultations/show', { title: 'Consultation Details', consultation });
  } catch (err) { next(err); }
};

// ── GET /consultations/:id/edit ───────────────────────────────────────────────
exports.edit = async (req, res, next) => {
  try {
    const [consultation, customers] = await Promise.all([
      Consultation.findByPk(req.params.id),
      Customer.findAll({ attributes: ['id', 'fullName'], order: [['fullName', 'ASC']] })
    ]);
    if (!consultation) { req.flash('error', 'Consultation not found.'); return res.redirect('/consultations'); }
    res.render('consultations/form', { title: 'Edit Consultation', consultation, customers, TYPES, STATUSES });
  } catch (err) { next(err); }
};

// ── PUT /consultations/:id ────────────────────────────────────────────────────
exports.update = async (req, res, next) => {
  try {
    const consultation = await Consultation.findByPk(req.params.id);
    if (!consultation) { req.flash('error', 'Consultation not found.'); return res.redirect('/consultations'); }

    const { customerId, astrologerName, consultationDate, consultationType, notes, status } = req.body;
    await consultation.update({ customerId, astrologerName, consultationDate, consultationType, notes, status });

    req.flash('success', 'Consultation updated successfully.');
    return res.redirect(`/consultations/${consultation.id}`);
  } catch (err) { next(err); }
};

// ── DELETE /consultations/:id ─────────────────────────────────────────────────
exports.destroy = async (req, res, next) => {
  try {
    const consultation = await Consultation.findByPk(req.params.id);
    if (!consultation) { req.flash('error', 'Consultation not found.'); return res.redirect('/consultations'); }
    await consultation.destroy();
    req.flash('success', 'Consultation deleted.');
    return res.redirect('/consultations');
  } catch (err) { next(err); }
};
