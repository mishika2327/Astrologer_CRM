'use strict';

const express = require('express');
const router  = express.Router();

const dashCtrl  = require('../controllers/dashboardController');
const custCtrl  = require('../controllers/customerController');
const consCtrl  = require('../controllers/consultationController');
const apptCtrl  = require('../controllers/appointmentController');
const gemCtrl   = require('../controllers/gemstoneController');

const { isAuthenticated, isAdmin } = require('../middlewares/auth');
const {
  validateCustomer,
  validateConsultation,
  validateAppointment,
  validateGemstone
} = require('../middlewares/validation');

// All routes in this file require login
router.use(isAuthenticated);

// ── Dashboard ─────────────────────────────────────────────────────────────────
router.get('/dashboard', dashCtrl.getDashboard);
router.get('/',          (req, res) => res.redirect('/dashboard'));

// ── Customers ─────────────────────────────────────────────────────────────────
router.get('/customers',          custCtrl.index);
router.get('/customers/new',      custCtrl.create);
router.post('/customers',         validateCustomer, custCtrl.store);
router.get('/customers/:id',      custCtrl.show);
router.get('/customers/:id/edit', custCtrl.edit);
router.put('/customers/:id',      validateCustomer, custCtrl.update);
router.delete('/customers/:id',   custCtrl.destroy);

// ── Consultations ─────────────────────────────────────────────────────────────
router.get('/consultations',          consCtrl.index);
router.get('/consultations/new',      consCtrl.create);
router.post('/consultations',         validateConsultation, consCtrl.store);
router.get('/consultations/:id',      consCtrl.show);
router.get('/consultations/:id/edit', consCtrl.edit);
router.put('/consultations/:id',      validateConsultation, consCtrl.update);
router.delete('/consultations/:id',   consCtrl.destroy);

// ── Appointments ──────────────────────────────────────────────────────────────
router.get('/appointments',          apptCtrl.index);
router.get('/appointments/new',      apptCtrl.create);
router.post('/appointments',         validateAppointment, apptCtrl.store);
router.get('/appointments/:id',      apptCtrl.show);
router.get('/appointments/:id/edit', apptCtrl.edit);
router.put('/appointments/:id',      validateAppointment, apptCtrl.update);
router.delete('/appointments/:id',   apptCtrl.destroy);

// ── Gemstones (admin only) ────────────────────────────────────────────────────
router.get('/gemstones',          gemCtrl.index);
router.get('/gemstones/new',      isAdmin, gemCtrl.create);
router.post('/gemstones',         isAdmin, validateGemstone, gemCtrl.store);
router.get('/gemstones/:id',      gemCtrl.show);
router.get('/gemstones/:id/edit', isAdmin, gemCtrl.edit);
router.put('/gemstones/:id',      isAdmin, validateGemstone, gemCtrl.update);
router.delete('/gemstones/:id',   isAdmin, gemCtrl.destroy);

module.exports = router;
