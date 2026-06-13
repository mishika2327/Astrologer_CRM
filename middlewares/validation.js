'use strict';

/**
 * middlewares/validation.js
 * ─────────────────────────
 * Reusable express-validator rule-sets for each resource.
 * Each export is an array: [...rules, runValidation]
 */

const { body, validationResult } = require('express-validator');

// ── Helper: collect errors and redirect back ──────────────────────────────────
const runValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(e => e.msg);
    req.flash('error', messages.join(' | '));
    // Preserve submitted form data so user doesn't retype everything
    req.flash('formData', JSON.stringify(req.body));
    return res.redirect('back');
  }
  next();
};

// ── Auth ──────────────────────────────────────────────────────────────────────
const validateLogin = [
  body('email')
    .trim()
    .isEmail().withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required.'),
  runValidation
];

const validateRegister = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required.')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters.'),
  body('email')
    .trim()
    .isEmail().withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match.'),
  body('role')
    .isIn(['admin', 'astrologer', 'staff']).withMessage('Invalid role selected.'),
  runValidation
];

// ── Customer ──────────────────────────────────────────────────────────────────
const validateCustomer = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is required.')
    .isLength({ min: 2, max: 150 }).withMessage('Full name must be 2–150 characters.'),
  body('email')
    .optional({ checkFalsy: true })
    .isEmail().withMessage('Enter a valid email address.')
    .normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required.')
    .matches(/^[+\d\s\-()]{7,20}$/).withMessage('Invalid phone number format.'),
  body('dateOfBirth')
    .notEmpty().withMessage('Date of birth is required.')
    .isDate().withMessage('Enter a valid date of birth.'),
  body('birthTime')
    .optional({ checkFalsy: true })
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('Birth time must be in HH:MM format.'),
  body('birthPlace')
    .optional({ checkFalsy: true })
    .isLength({ max: 200 }).withMessage('Birth place must not exceed 200 characters.'),
  runValidation
];

// ── Consultation ──────────────────────────────────────────────────────────────
const validateConsultation = [
  body('customerId')
    .notEmpty().withMessage('Customer is required.')
    .isInt({ min: 1 }).withMessage('Invalid customer selected.'),
  body('astrologerName')
    .trim()
    .notEmpty().withMessage('Astrologer name is required.'),
  body('consultationDate')
    .notEmpty().withMessage('Consultation date is required.')
    .isDate().withMessage('Enter a valid consultation date.'),
  body('consultationType')
    .isIn(['natal_chart','transit','compatibility','career','health','relationship','general','remedies'])
    .withMessage('Invalid consultation type.'),
  body('notes')
    .optional({ checkFalsy: true })
    .isLength({ max: 5000 }).withMessage('Notes are too long.'),
  body('status')
    .isIn(['scheduled','completed','cancelled','no_show'])
    .withMessage('Invalid status.'),
  runValidation
];

// ── Appointment ───────────────────────────────────────────────────────────────
const validateAppointment = [
  body('customerId')
    .notEmpty().withMessage('Customer is required.')
    .isInt({ min: 1 }).withMessage('Invalid customer selected.'),
  body('appointmentDate')
    .notEmpty().withMessage('Appointment date is required.')
    .isDate().withMessage('Enter a valid appointment date.'),
  body('appointmentTime')
    .notEmpty().withMessage('Appointment time is required.')
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('Time must be in HH:MM format.'),
  body('purpose')
    .trim()
    .notEmpty().withMessage('Purpose is required.')
    .isLength({ min: 3, max: 255 }).withMessage('Purpose must be 3–255 characters.'),
  body('status')
    .isIn(['pending','confirmed','completed','cancelled','rescheduled'])
    .withMessage('Invalid appointment status.'),
  runValidation
];

// ── Gemstone ──────────────────────────────────────────────────────────────────
const validateGemstone = [
  body('gemstoneName')
    .trim()
    .notEmpty().withMessage('Gemstone name is required.')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters.'),
  body('zodiacSign')
    .isIn(['Aries','Taurus','Gemini','Cancer','Leo','Virgo',
           'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'])
    .withMessage('Invalid zodiac sign.'),
  body('benefits')
    .optional({ checkFalsy: true }),
  body('priceRange')
    .optional({ checkFalsy: true })
    .isLength({ max: 50 }).withMessage('Price range must not exceed 50 characters.'),
  runValidation
];

module.exports = {
  validateLogin,
  validateRegister,
  validateCustomer,
  validateConsultation,
  validateAppointment,
  validateGemstone
};
